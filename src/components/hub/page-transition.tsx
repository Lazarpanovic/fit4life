import { useRouter } from "next/router";
import { useEffect } from "react";

const pathOf = (url: string) => url.split(/[?#]/)[0];

/**
 * One continuous emergence between pages: the current page settles out in
 * 160ms and the next one rises in. Opacity and transform only, no overlay, so
 * navigation never waits on the animation. Filters, hash jumps and
 * reduced-motion users are left alone. Styles live in hub-tokens.css.
 */
export const PageTransition = () => {
  const router = useRouter();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = pathOf(window.location.pathname);
    let running = false;
    let timer = 0;

    const start = (url: string, { shallow }: { shallow: boolean }) => {
      if (shallow || reduced.matches || pathOf(url) === current) return;
      running = true;
      window.clearTimeout(timer);
      root.dataset.route = "leave";
    };
    const done = (url: string) => {
      current = pathOf(url);
      if (!running) return;
      running = false;
      root.dataset.route = "enter";
      timer = window.setTimeout(() => {
        delete root.dataset.route;
      }, 700);
    };
    router.events.on("routeChangeStart", start);
    router.events.on("routeChangeComplete", done);
    router.events.on("routeChangeError", done);
    return () => {
      window.clearTimeout(timer);
      delete root.dataset.route;
      router.events.off("routeChangeStart", start);
      router.events.off("routeChangeComplete", done);
      router.events.off("routeChangeError", done);
    };
  }, [router.events]);

  return null;
};
