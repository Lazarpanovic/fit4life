import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { testimonials as testimonialRecords } from "../../data/data";
import { useTranslation } from "../../i18n/use-translation";
import { useReducedMotion } from "../../hooks/use-reduced-motion";

const testimonialKeys = ["jessica", "michael", "emily", "john"] as const;
const DWELL = 7000;

/**
 * A shared-element name: the same name in two states makes the browser morph
 * between them. It is only switched on while a swap runs (globals.css), so
 * the named pieces cost nothing the rest of the time.
 */
const vt = (name: string): CSSProperties =>
  ({ "--vtn": name }) as CSSProperties;

const Chevron = ({ flip = false }: { flip?: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={flip ? "rotate-180" : ""}
  >
    <path
      d="M14.5 6 8.5 12l6 6"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * One story at a time, set large, with the members listed beside it. The
 * stories take turns on their own while the section is on screen; hovering,
 * focusing or choosing a member hands control to the visitor.
 */
export const HubTestimonials = ({
  items,
}: {
  items: typeof testimonialRecords;
}) => {
  const { t } = useTranslation();
  const copy = t.hubHome;
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const stories = items.map((item, index) => ({
    ...item,
    ...t.testimonialsSection.testimonials[testimonialKeys[index]],
  }));
  const story = stories[active];
  const running = visible && !held && !reduced;

  /*
   * The swap: the chosen member's small card, face, name and role fly into
   * the large card while the story that was showing folds back into its row.
   * Only the named pieces animate (the page itself is not snapshotted), and
   * browsers without view transitions simply switch.
   */
  const show = (next: number) => {
    if (next === active) return;
    const doc = document as Document & {
      startViewTransition?: (update: () => void) => { finished: Promise<void> };
    };
    if (!doc.startViewTransition || reduced) {
      setActive(next);
      return;
    }
    const html = document.documentElement;
    html.dataset.vt = "testimonials";
    const transition = doc.startViewTransition(() =>
      flushSync(() => setActive(next)),
    );
    transition.finished.finally(() => delete html.dataset.vt);
  };
  const go = (step: number) =>
    show((active + step + stories.length) % stories.length);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={root}
      className="grid gap-2.5 sm:gap-3 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      data-reveal
    >
      <figure className="relative isolate flex min-h-[400px] flex-col justify-between p-6 text-paper sm:min-h-[440px] sm:p-10">
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-20 rounded-panel bg-forest"
          style={vt(`tm-card-${story.id}`)}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-panel"
          style={vt("tm-glow")}
        >
          <div className="absolute -right-24 -top-24 size-[420px] rounded-full bg-[radial-gradient(circle,rgb(116_221_39/0.22),transparent_65%)]" />
        </div>
        <svg
          width="40"
          height="32"
          viewBox="0 0 28 22"
          aria-hidden="true"
          className="text-lime"
          style={vt("tm-mark")}
        >
          <path
            fill="currentColor"
            d="M0 22V13.6C0 5.9 4.2 1.4 11.2 0l1.3 3.2C8.6 4.4 6.6 7 6.4 10.4H12V22H0Zm16 0V13.6C16 5.9 20.2 1.4 27.2 0l1.3 3.2c-3.9 1.2-5.9 3.8-6.1 7.2H28V22H16Z"
          />
        </svg>
        <blockquote
          key={active}
          className="my-8 text-[clamp(20px,2.3vw,30px)] leading-[1.35] tracking-[-0.02em]"
          aria-live="polite"
          style={vt("tm-quote")}
        >
          {story.description.split(" ").map((word, index) => (
            <span
              key={index}
              className="inline-block animate-fade"
              style={{ animationDelay: `${280 + index * 20}ms` }}
            >
              {word}&nbsp;
            </span>
          ))}
        </blockquote>
        <div className="flex items-end justify-between gap-4">
          <figcaption className="flex items-center gap-3">
            <Image
              style={vt(`tm-face-${story.id}`)}
              src={story.imageSrc}
              alt=""
              width={52}
              height={52}
              sizes="52px"
              className="size-13 rounded-full object-cover ring-2 ring-lime/60"
            />
            <span>
              <strong
                className="block w-fit text-[16px] font-semibold tracking-[-0.01em]"
                style={vt(`tm-name-${story.id}`)}
              >
                {story.fullName}
              </strong>
              <small
                className="block w-fit text-[13px] text-paper/60"
                style={vt(`tm-role-${story.id}`)}
              >
                {story.title}
              </small>
            </span>
          </figcaption>
          <div className="flex gap-1.5" style={vt("tm-controls")}>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={copy.testimonialsPrev}
              className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-lime hover:text-ink"
            >
              <Chevron />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={copy.testimonialsNext}
              className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-lime hover:text-ink"
            >
              <Chevron flip />
            </button>
          </div>
        </div>
        <span
          className="absolute inset-x-6 bottom-0 h-1 overflow-hidden rounded-full bg-white/8 sm:inset-x-10"
          style={vt("tm-progress")}
        >
          <span
            key={`bar-${active}`}
            className="block h-full origin-left bg-brand"
            style={{
              animation: reduced ? undefined : `grow ${DWELL}ms linear both`,
              animationPlayState: running ? "running" : "paused",
              transform: reduced ? "scaleX(0)" : undefined,
            }}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) go(1);
            }}
          />
        </span>
      </figure>

      <div
        className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-1"
        role="group"
        aria-label={copy.testimonialsPick}
      >
        {stories.map((item, index) => {
          const on = index === active;
          /* The row of the story on show stays behind as a quiet placeholder;
             every other row carries the names it will fly with. */
          const name = (part: string) =>
            on ? undefined : vt(`tm-${part}-${item.id}`);
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => show(index)}
              className={`group relative isolate flex items-center gap-3 p-3 text-left transition-transform duration-500 ease-[var(--ease-out-expo)] sm:p-4 ${on ? "" : "hover:-translate-y-0.5"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 -z-10 rounded-[calc(var(--radius-panel)-6px)] transition-colors duration-500 ${on ? "border-2 border-dashed border-ink/15 bg-transparent" : "bg-paper group-hover:bg-white"}`}
                style={name("card")}
              />
              <Image
                style={name("face")}
                src={item.imageSrc}
                alt=""
                width={44}
                height={44}
                sizes="44px"
                className={`size-10 shrink-0 rounded-full object-cover transition-[filter,opacity] duration-500 sm:size-11 ${on ? "opacity-30" : "grayscale"}`}
              />
              <span
                className={`min-w-0 transition-opacity duration-500 ${on ? "opacity-35" : ""}`}
              >
                <strong
                  className="block w-fit max-w-full truncate text-[14px] font-semibold tracking-[-0.01em] sm:text-[15px]"
                  style={name("name")}
                >
                  {item.fullName}
                </strong>
                <small
                  className="block w-fit max-w-full truncate text-[12px] text-ink-soft sm:text-[13px]"
                  style={name("role")}
                >
                  {item.title}
                </small>
                <span className="mt-1.5 hidden text-[13px] leading-snug text-ink-soft lg:line-clamp-2">
                  {item.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
