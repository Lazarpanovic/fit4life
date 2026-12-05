import Link from "next/link";
import { CSSProperties, useEffect, useRef, useSyncExternalStore } from "react";
import { useTranslation } from "../../i18n/use-translation";
import { useScrollProgress } from "../../hooks/use-scroll-progress";
import { hubNavItems } from "../header/hub-header";
import { Accent, BrandWordmark, HubLink, RollText } from "../hub/hub-ui";

/* The wordmark's letters, each tinted along the logo's ramp. */
const letters = "Fit4Life".split("");
const ramp = [
  "#16aa33",
  "#2fb92f",
  "#4cc72b",
  "#74dd27",
  "#8fe330",
  "#a6e838",
  "#b9ec3f",
  "#caef45",
];

/* Belgrade's clock, re-read every few seconds; empty on the server. */
const subscribeClock = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15000);
  return () => window.clearInterval(id);
};
const belgradeTime = () =>
  new Intl.DateTimeFormat("sr-RS", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Belgrade",
  }).format(new Date());

const LocalTime = ({ label }: { label: string }) => {
  const time = useSyncExternalStore(subscribeClock, belgradeTime, () => "");
  return (
    <p className="flex items-center gap-2.5 text-[13px] text-paper/60">
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-grass/60 [animation-duration:2.4s]" />
        <span className="relative size-2 rounded-full bg-grass" />
      </span>
      {label}
      <span className="font-medium tabular-nums text-paper">{time}</span>
    </p>
  );
};

/* Back to top, with a ring that fills as the page is read. */
const BackToTop = ({ label }: { label: string }) => {
  const ring = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ring.current?.style.setProperty(
        "--read",
        String(max > 0 ? Math.min(1, window.scrollY / max) : 0),
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <a
      href="#page-content"
      className="group inline-flex items-center gap-3 text-[13px] font-medium"
    >
      <RollText>{label}</RollText>
      <span
        ref={ring}
        className="relative grid size-12 place-items-center rounded-full bg-white/8 transition-colors duration-500 group-hover:bg-lime group-hover:text-ink"
      >
        <svg
          viewBox="0 0 48 48"
          className="absolute inset-0 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="22.5"
            fill="none"
            stroke="var(--color-lime)"
            strokeWidth="2"
            pathLength="1"
            strokeDasharray="1"
            style={{ strokeDashoffset: "calc(1 - var(--read, 0))" }}
          />
        </svg>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5"
        >
          <path
            d="M12 20V5M5.5 11.5 12 5l6.5 6.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
};

const linkClass =
  "group relative w-fit py-1 text-[15px] text-paper/75 transition-colors hover:text-paper";

export const Footer = ({ cta = true }: { cta?: boolean }) => {
  const { t, locale } = useTranslation();
  const scene = useRef<HTMLElement>(null);
  useScrollProgress(scene, "enter");
  const phoneHref = `tel:${t.contactSection.phone.replace(/[^+\d]/g, "").replace(/^0/, "+381")}`;
  return (
    <footer ref={scene} className="footer-scene px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative isolate overflow-hidden rounded-panel bg-ink text-paper">
        <div
          aria-hidden="true"
          className="absolute -left-40 top-0 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(22_170_51/0.16),transparent_65%)]"
        />
        <div className="wrap pt-[clamp(56px,7vw,104px)]">
          {/* Call to action, or a closing line when the page already had one */}
          <div
            className="grid gap-8 border-b border-white/10 pb-[clamp(44px,6vw,80px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end"
            data-reveal
            data-stagger
          >
            <h2 className="display max-w-[16ch] text-[clamp(30px,4.2vw,58px)]">
              <Accent
                text={cta ? t.hubHome.footerCtaTitle : t.hubHome.footerLetsTalk}
              />
            </h2>
            <div className="flex flex-col items-start gap-5 lg:pb-2">
              {cta && (
                <p className="max-w-[40ch] text-[15.5px] leading-relaxed text-paper/65">
                  {t.hubHome.footerCtaText}
                </p>
              )}
              <a
                href={`mailto:${t.contactSection.email}`}
                className="group relative text-[clamp(18px,2vw,24px)] font-medium tracking-[-0.02em] text-paper"
              >
                {t.contactSection.email}
                <span className="absolute inset-x-0 -bottom-1 h-px bg-paper/25" />
                <span className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-lime transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:origin-left group-hover:scale-x-100" />
              </a>
              <HubLink href="/contact" variant="brand">
                {t.nav.cta}
              </HubLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[1.4fr_0.8fr_1.2fr] lg:grid-cols-[1.4fr_0.8fr_1.2fr_auto]">
            <div className="col-span-2 flex flex-col gap-5 md:col-span-1">
              <BrandWordmark />
              <p className="max-w-[30ch] text-[14px] leading-relaxed text-paper/55">
                {t.footer.tagline}
              </p>
              <LocalTime label={t.hubHome.footerLocalTime} />
            </div>
            <nav
              aria-label={
                locale === "sr" ? "Navigacija u podnožju" : "Footer navigation"
              }
              className="flex flex-col items-start"
            >
              <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-paper/40">
                {t.hubHome.footerExplore}
              </p>
              {hubNavItems.map((item) => (
                <Link key={item.href} href={item.href} className={linkClass}>
                  <span className="inline-block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                    {t.nav[item.key]}
                  </span>
                  <span className="absolute left-0 top-1/2 size-1.5 -translate-y-1/2 scale-0 rounded-full bg-lime transition-transform duration-300 group-hover:scale-100" />
                </Link>
              ))}
            </nav>
            <div className="col-span-2 flex min-w-0 flex-col items-start max-md:order-1 md:col-span-1">
              <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-paper/40">
                {t.nav.contact}
              </p>
              <a href={phoneHref} className={linkClass}>
                {t.contactSection.phone}
              </a>
              <a
                href={`mailto:${t.contactSection.email}`}
                className={linkClass}
              >
                {t.contactSection.email}
              </a>
              <p className="py-1 text-[15px] text-paper/55">
                {t.contactSection.location}
              </p>
            </div>
            <div className="self-start justify-self-end md:col-span-3 md:justify-self-start lg:col-span-1 lg:justify-self-end">
              <BackToTop label={t.hubHome.backToTop} />
            </div>
          </div>
        </div>

        <div className="overflow-hidden" aria-hidden="true">
          <p className="footer-mark -mb-[0.14em] select-none text-center text-[clamp(64px,19vw,300px)] font-semibold leading-[0.85] tracking-[-0.07em]">
            {letters.map((letter, index) => (
              <span
                key={index}
                className="footer-letter inline-block"
                style={{ "--i": index, color: ramp[index] } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </p>
        </div>

        <div className="wrap flex flex-col gap-1.5 border-t border-white/10 py-5 text-[12.5px] text-paper/45 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Fit4Life Hub. {t.footer.rights}.
          </p>
          <p>Health · Performance · Longevity · Balance · Testing</p>
        </div>
      </div>
    </footer>
  );
};
