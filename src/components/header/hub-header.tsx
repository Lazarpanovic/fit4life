import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "../../i18n/use-translation";
import { nextHeaderCompact } from "../../utils/header-state";
import { BrandWordmark, HubLink } from "../hub/hub-ui";

export const hubNavItems = [
  { href: "/", key: "home" },
  { href: "/programs", key: "programs" },
  { href: "/trainers", key: "trainers" },
  { href: "/resources", key: "resources" },
  { href: "/contact", key: "contact" },
] as const;

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

/**
 * A floating pill. It steps aside while the visitor reads down the page and
 * comes back the moment they scroll up. Transform only.
 */
export const HubHeader = () => {
  const { t, locale } = useTranslation();
  const router = useRouter();
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    const dialog = menu.current;
    if (dialog?.open) dialog.close();
  }, []);

  useEffect(() => {
    closeMenu();
  }, [router.asPath, locale, closeMenu]);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let compactNow = false;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const next = nextHeaderCompact(y, compactNow);
      if (next !== compactNow) {
        compactNow = next;
        setCompact(next);
      }
      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 480);
        lastY = y;
      }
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

  const languages = (large = false) => (
    <div
      className={`flex items-center rounded-full ${large ? "bg-white/8 p-1" : "bg-white/8 p-0.5"}`}
      aria-label={t.ui.language}
    >
      {(["sr", "en"] as const).map((lang) => (
        <Link
          key={lang}
          href={router.asPath}
          locale={lang}
          scroll={false}
          aria-current={locale === lang ? "true" : undefined}
          aria-label={lang === "sr" ? "Srpski" : "English"}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000`;
            closeMenu();
          }}
          className={`grid place-items-center rounded-full font-semibold transition-colors ${large ? "h-11 px-5 text-sm" : "h-8 px-3 text-xs"} ${locale === lang ? "bg-paper text-ink" : "text-paper/60 hover:text-paper"}`}
        >
          {lang.toUpperCase()}
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <a
        href="#page-content"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink focus:translate-y-0"
      >
        {t.ui.skipContent}
      </a>
      <header
        className={`fixed inset-x-0 top-3 z-50 transition-transform duration-500 ease-[var(--ease-out-expo)] sm:top-4 ${hidden && !open ? "-translate-y-[130%]" : ""}`}
        data-compact={compact}
      >
        <div className="wrap">
          <div
            className={`flex h-14 items-center justify-between gap-4 rounded-full border border-white/10 bg-ink/55 pl-4 pr-1.5 text-paper backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow] duration-500 sm:pl-5 ${compact ? "bg-ink/70 shadow-[0_18px_40px_-18px_rgb(12_26_18/0.45)]" : "shadow-none"}`}
          >
            <BrandWordmark />
            <nav
              className="hidden items-center gap-1 min-[1100px]:flex"
              aria-label={t.ui.mainNavigation}
            >
              {hubNavItems.map((item) => {
                const active = isActive(router.pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${active ? "bg-white/10 text-paper" : "text-paper/65 hover:text-paper"}`}
                  >
                    {t.nav[item.key]}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-2">
              <div className="hidden sm:block">{languages()}</div>
              <div className="hidden sm:block">
                <HubLink href="/contact" variant="brand" compact>
                  {t.nav.cta}
                </HubLink>
              </div>
              <button
                ref={toggle}
                type="button"
                className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/15 min-[1100px]:hidden"
                aria-expanded={open}
                aria-controls="hub-mobile-menu"
                aria-label={t.ui.openMenu}
                onClick={() => menu.current?.showModal()}
              >
                <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
                  <i className="block h-0.5 rounded bg-paper" />
                  <i className="block h-0.5 w-3/5 self-end rounded bg-paper" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        id="hub-mobile-menu"
        aria-label={t.ui.mobileNavigation}
        onToggle={(event) => setOpen(event.currentTarget.open)}
        onClose={() => toggle.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-ink p-0 text-paper opacity-100 transition-[opacity,display,overlay] transition-discrete duration-300 starting:open:opacity-0 [&:not([open])]:opacity-0"
      >
        <div className="wrap flex h-full flex-col pb-8 pt-3 sm:pt-4">
          <div className="flex h-14 items-center justify-between pl-4 pr-1.5 sm:pl-5">
            <BrandWordmark onClick={closeMenu} />
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full bg-white/10"
              aria-label={t.ui.closeMenu}
              onClick={closeMenu}
              autoFocus
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav
            className="mt-[6vh] flex flex-col"
            aria-label={t.ui.mainNavigation}
          >
            {hubNavItems.map((item, index) => {
              const active = isActive(router.pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                  style={{ animationDelay: `${80 + index * 50}ms` }}
                  className={`group flex items-center justify-between border-b border-white/10 py-3.5 text-[clamp(26px,6.4vw,40px)] font-medium tracking-[-0.035em] ${open ? "animate-fade" : ""} ${active ? "text-lime" : ""}`}
                >
                  {t.nav[item.key]}
                  <span className="text-[13px] font-medium tracking-normal text-paper/35">
                    0{index + 1}
                  </span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            {languages(true)}
            <HubLink href="/contact" variant="brand" onClick={closeMenu}>
              {t.nav.cta}
            </HubLink>
          </div>
        </div>
      </dialog>
    </>
  );
};
