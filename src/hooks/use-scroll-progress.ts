import { RefObject, useEffect } from "react";

export type ScrollMode =
  /** 0 when the element's top meets the viewport top, 1 when it has scrolled away. */
  | "exit"
  /** 0 when the element enters at the bottom, 1 when it leaves at the top. */
  | "through"
  /** For a tall section with a sticky child: 0 at pin start, 1 at pin end. */
  | "pin"
  /** 0 when the element's top is at 85% of the viewport, 1 when its bottom reaches 45%. */
  | "read"
  /** 0 when the element starts entering, 1 when it is fully in view. */
  | "enter";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const progressOf = (rect: DOMRect, vh: number, mode: ScrollMode) => {
  switch (mode) {
    case "exit":
      return clamp(-rect.top / rect.height);
    case "through":
      return clamp((vh - rect.top) / (rect.height + vh));
    case "pin":
      return clamp(-rect.top / Math.max(1, rect.height - vh));
    case "read":
      return clamp((vh * 0.85 - rect.top) / (rect.height + vh * 0.4));
    case "enter":
      return clamp((vh - rect.top) / rect.height);
  }
};

/**
 * Writes the element's scroll progress to its --p custom property. One passive
 * listener, throttled to animation frames, and idle while the element is
 * off screen. CSS turns --p into transform and opacity only.
 */
export const useScrollProgress = (
  ref: RefObject<HTMLElement | null>,
  mode: ScrollMode,
  enabled = true,
) => {
  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let visible = false;
    let last = -1;
    const update = () => {
      frame = 0;
      const p = progressOf(
        node.getBoundingClientRect(),
        window.innerHeight,
        mode,
      );
      const rounded = Math.round(p * 1000) / 1000;
      if (rounded !== last) {
        last = rounded;
        node.style.setProperty("--p", String(rounded));
      }
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
      },
      { rootMargin: "20% 0px 20% 0px" },
    );
    observer.observe(node);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      node.style.removeProperty("--p");
    };
  }, [ref, mode, enabled]);
};
