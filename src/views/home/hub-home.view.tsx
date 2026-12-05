import { CSSProperties, Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HERO_SECTION_IMAGE from "../../../public/hero-section.jpg";
import YOUNG_ATHLETE_IMAGE from "../../../public/young-athlete.jpg";
import { newPrograms, newTrainers, testimonials } from "../../data/data";
import { useTranslation } from "../../i18n/use-translation";
import { useScrollProgress } from "../../hooks/use-scroll-progress";
import { useCountUp } from "../../hooks/use-count-up";
import {
  Accent,
  Chip,
  HubLink,
  HubSectionHeading,
} from "../../components/hub/hub-ui";
import { HubProgramCard } from "../../components/hub/home-cards";
import { HubTestimonials } from "../../components/hub/hub-testimonials";
import { HubTools } from "../../components/hub/hub-tools";
import { HubTeam } from "../../components/hub/hub-team";
import { HubResourceList } from "../../components/hub/hub-resources";
import { PillarTicker, TeamStack } from "../../components/hub/hero-widgets";
import { HubContactView } from "./hub-contact.view";

// The five pillars of the Longevity–Performance concept, in the order of the climb.
const pillars = [
  { icon: "health", name: "Health", message: "Better Today" },
  { icon: "performance", name: "Performance", message: "Higher Tomorrow" },
  { icon: "longevity", name: "Longevity", message: "More Years" },
  { icon: "balance", name: "Balance", message: "Fuller Life" },
  { icon: "testing", name: "Testing", message: "Clearer Answers" },
];
const pillarLook = [
  { card: "bg-paper text-ink", icon: "text-leaf", soft: "text-ink/50" },
  { card: "bg-mint text-ink", icon: "text-moss", soft: "text-ink/50" },
  { card: "bg-moss text-paper", icon: "text-lime", soft: "text-paper/55" },
  { card: "bg-sand-2 text-ink", icon: "text-moss", soft: "text-ink/50" },
  { card: "bg-mint-2 text-ink", icon: "text-forest", soft: "text-ink/50" },
];

// The original Services catalog and its icons.
const services = [
  { key: "fitness", image: "/fitness.png" },
  { key: "gym", image: "/gym.png" },
  { key: "wellnessSpa", image: "/spa.png" },
  { key: "pilates", image: "/pilates.png" },
  { key: "sauna", image: "/sauna.png" },
  { key: "massage", image: "/massage.png" },
] as const;

const section = "py-[clamp(64px,9vw,128px)]";

const iconStyle = (src: string) =>
  ({ "--icon": `url(${src})` }) as CSSProperties;

/* ---------- Count-up figure ---------- */
const Stat = ({
  value,
  label,
  icon,
}: {
  value: number;
  label: string;
  icon: string;
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const shown = useCountUp(ref, value);
  return (
    <div
      className="group flex flex-col justify-between gap-6 rounded-3xl bg-paper p-4 transition-[background-color,translate] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:bg-mint sm:p-5"
      data-scroll="rise"
    >
      <span
        aria-hidden="true"
        className="icon-mask block size-7 text-leaf transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
        style={iconStyle(icon)}
      />
      <div>
        <p
          ref={ref}
          className="display text-[clamp(36px,4vw,52px)] tabular-nums leading-none"
          aria-label={`${value} ${label}`}
        >
          <span aria-hidden="true">{shown}</span>
        </p>
        <p
          className="mt-1.5 text-[13px] leading-snug text-ink-soft"
          aria-hidden="true"
        >
          {label}
        </p>
      </div>
    </div>
  );
};

/* ---------- A stack of programme photos that fans out on scroll ---------- */
const fanLayout = [
  { x: "-150%", y: "8%", r0: "-4deg", r: "-9deg" },
  { x: "-50%", y: "-4%", r0: "3deg", r: "-3deg" },
  { x: "50%", y: "3%", r0: "-2deg", r: "3deg" },
  { x: "150%", y: "-7%", r0: "5deg", r: "9deg" },
];

const ProgramFan = () => {
  const { t } = useTranslation();
  const scene = useRef<HTMLDivElement>(null);
  useScrollProgress(scene, "through");
  return (
    <div
      ref={scene}
      className="fan-scene relative mx-auto h-[min(240px,52vw)] w-full max-w-[960px] sm:h-[300px] lg:h-[360px]"
    >
      {newPrograms.map((program, index) => {
        const look = fanLayout[index];
        return (
          <Link
            key={program.id}
            href={`/programs/${program.id}`}
            className="fan-card group absolute left-1/2 top-1/2 z-[var(--z)] block w-[24%] max-w-[220px] hover:z-10"
            style={
              {
                "--x": look.x,
                "--y": look.y,
                "--r0": look.r0,
                "--r": look.r,
                "--z": index === 1 || index === 2 ? 2 : 1,
              } as CSSProperties
            }
          >
            <span className="relative block aspect-[3/4] overflow-hidden rounded-3xl border-4 border-paper bg-paper shadow-[0_24px_50px_-24px_rgb(12_26_18/0.55)] transition-[translate,scale] duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-3 group-hover:scale-[1.05]">
              <Image
                src={program.imageSrc}
                alt=""
                fill
                sizes="230px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-x-1.5 bottom-1.5 rounded-full bg-paper/90 px-2 py-1.5 text-center text-[10.5px] font-semibold leading-tight tracking-[-0.01em] text-ink backdrop-blur-sm sm:inset-x-2 sm:bottom-2 sm:text-[12.5px]">
                {t.programsPage.programs[program.key].shortTitle}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
};

/* ---------- Programs: pinned horizontal scroll on large screens ---------- */
const ProgramsRail = () => {
  const { t } = useTranslation();
  const copy = t.hubHome;
  const scene = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [shift, setShift] = useState(0);
  useScrollProgress(scene, "pin", pinned);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-height: 560px) and (prefers-reduced-motion: no-preference)",
    );
    const measure = () => {
      setPinned(query.matches);
      if (track.current && viewport.current)
        setShift(
          Math.max(0, track.current.scrollWidth - viewport.current.clientWidth),
        );
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    query.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", measure);
    };
  }, []);

  const heading = (
    <div className="flex w-[min(78vw,360px)] shrink-0 flex-col justify-between gap-6 pr-2 lg:pr-8">
      <div>
        <Chip>{t.programsSection.eyebrow}</Chip>
        <h2
          id="hub-programs-title"
          className="display mt-4 max-w-[18ch] text-[clamp(28px,3.4vw,46px)]"
        >
          <Accent text={t.programsSection.title} />
        </h2>
        <p className="mt-4 max-w-[40ch] text-[15.5px] leading-relaxed text-ink-soft">
          {t.programsSection.description}
        </p>
      </div>
      <HubLink href="/programs" variant="outline" className="self-start">
        {t.programsSection.cta}
      </HubLink>
    </div>
  );

  const cards = newPrograms.map((program) => (
    <HubProgramCard
      key={program.id}
      program={program}
      home
      className="h-[min(520px,62svh)] min-h-[400px] w-[min(370px,76vw)] shrink-0 snap-start"
    />
  ));

  return (
    <section
      ref={scene}
      id="programs"
      aria-labelledby="hub-programs-title"
      className={`rail-scene relative ${pinned ? "" : section}`}
      style={
        pinned
          ? ({
              height: `calc(100svh + ${shift}px)`,
              "--rail-shift": `${shift}px`,
            } as CSSProperties)
          : undefined
      }
    >
      <div
        ref={viewport}
        className={
          pinned
            ? "sticky top-0 flex h-svh items-center overflow-hidden"
            : "overflow-hidden"
        }
      >
        {!pinned && <div className="wrap mb-8 [&>div]:w-auto">{heading}</div>}
        <div
          className={
            pinned
              ? "w-full"
              : "snap-x snap-mandatory overflow-x-auto scroll-px-[clamp(16px,4vw,40px)] [scrollbar-width:none]"
          }
        >
          <div
            ref={track}
            className="rail-track flex w-max items-center gap-3 px-[clamp(16px,4vw,40px)] pb-2 lg:pl-[max(clamp(16px,4vw,40px),calc((100vw-1360px)/2+40px))]"
          >
            {pinned && heading}
            {cards}
            {pinned && (
              <Link
                href="/programs"
                className="group grid h-[min(520px,62svh)] min-h-[400px] w-[min(260px,60vw)] shrink-0 place-items-center rounded-panel border border-ink/12 text-center transition-colors hover:bg-ink hover:text-paper"
              >
                <span>
                  <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:-rotate-45 group-hover:bg-lime group-hover:text-ink">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[18px] font-medium tracking-[-0.02em]">
                    {t.programsSection.cta}
                  </span>
                </span>
              </Link>
            )}
          </div>
        </div>
        <span className="sr-only">{copy.programsLabel}</span>
      </div>
    </section>
  );
};

export const HubHomeView = () => {
  const { t } = useTranslation();
  const copy = t.hubHome;
  const hero = useRef<HTMLElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const statement = useRef<HTMLParagraphElement>(null);
  useScrollProgress(hero, "exit");
  useScrollProgress(statement, "read");

  const words = copy.conceptIntro.split(" ");
  const pillAfter = [
    Math.floor(words.length * 0.14),
    Math.floor(words.length * 0.45),
    Math.floor(words.length * 0.78),
  ];
  const pills = [
    "/professional-sport.jpg",
    "/healthy-in-business.jpg",
    "/life-with-nature.jpg",
  ];

  const lean = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !tilt.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    /* The pillars lean the other way, so the photo seems to sit behind. */
    event.currentTarget.style.setProperty(
      "--px",
      String(((event.clientX - box.left) / box.width - 0.5) * 2),
    );
    event.currentTarget.style.setProperty(
      "--py",
      String(((event.clientY - box.top) / box.height - 0.5) * 2),
    );
    tilt.current.style.setProperty(
      "--mx",
      String(((event.clientX - box.left) / box.width - 0.5) * 2),
    );
    tilt.current.style.setProperty(
      "--my",
      String(((event.clientY - box.top) / box.height - 0.5) * 2),
    );
  };

  return (
    <main id="page-content" tabIndex={-1} className="outline-none">
      {/* ---------- Hero ---------- */}
      <section
        ref={hero}
        className="hero-scene px-2 pt-2 sm:px-3 sm:pt-3"
        aria-labelledby="hub-hero-title"
        onPointerMove={lean}
      >
        <div className="relative isolate flex h-[calc(100svh-16px)] max-h-[960px] min-h-[600px] flex-col justify-end overflow-hidden rounded-panel bg-forest text-paper sm:h-[calc(100svh-24px)]">
          <div className="hero-photo absolute inset-0 -z-20">
            <div ref={tilt} className="hero-tilt absolute inset-0">
              <Image
                src={HERO_SECTION_IMAGE}
                alt={copy.groupTrainingAlt}
                fill
                priority
                placeholder="blur"
                sizes="100vw"
                className="animate-[settle_1.8s_var(--ease-out-expo)_both] object-cover object-[center_35%]"
              />
            </div>
          </div>
          {/* A soft, even veil over the whole photo, then depth at the edges. */}
          <div className="absolute inset-0 -z-10 bg-forest/30" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_20_13/0.55)_0%,rgb(8_20_13/0.05)_30%,rgb(8_20_13/0.25)_55%,rgb(8_20_13/0.9)_100%)]" />

          {/* The five pillars, cycling */}
          <PillarTicker
            pillars={pillars}
            label={copy.heroPillarsLabel}
            className="hero-copy hero-pillars absolute inset-x-4 top-[84px] sm:inset-x-auto sm:w-[360px] sm:right-[clamp(20px,3vw,40px)] sm:top-24 lg:top-28"
          />

          <div className="hero-copy wrap pb-[clamp(20px,3vw,40px)]">
            <Chip tone="dark" className="animate-fade [animation-delay:200ms]">
              Longevity – Performance Concept
            </Chip>
            <h1
              id="hub-hero-title"
              className="display mt-5 text-[clamp(36px,5.4vw,78px)] leading-[1.02]"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="block animate-rise [animation-delay:150ms]">
                  {copy.heroTitle}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span className="block animate-rise [animation-delay:280ms]">
                  <Accent text={copy.heroEmphasis} />
                </span>
              </span>
            </h1>
            <div className="mt-6 grid animate-fade gap-5 border-t border-white/15 pt-5 [animation-delay:500ms] sm:mt-8 sm:pt-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10 lg:justify-start">
                <p className="max-w-[46ch] text-[14.5px] leading-relaxed text-paper/85 sm:text-[15.5px]">
                  {copy.heroIntro}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <HubLink href="/contact" variant="brand">
                    {copy.primaryCta}
                  </HubLink>
                  <HubLink href="/programs" variant="textLight">
                    {t.programsSection.cta}
                  </HubLink>
                </div>
              </div>
              <TeamStack label={copy.heroTeam} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Statement: the concept, read word by word ---------- */}
      <section
        className={`wrap ${section}`}
        aria-labelledby="hub-concept-title"
      >
        <h2 id="hub-concept-title" className="sr-only">
          {copy.conceptTitle}
        </h2>
        <div className="flex flex-col items-center text-center">
          <Chip>{copy.conceptLabel}</Chip>
          <p
            ref={statement}
            className="mt-6 max-w-[980px] text-[clamp(22px,2.9vw,40px)] font-normal leading-[1.32] tracking-[-0.025em]"
            style={{ "--n": words.length } as CSSProperties}
          >
            {words.map((word, index) => (
              <Fragment key={index}>
                <span
                  className="word"
                  style={{ "--w": index } as CSSProperties}
                >
                  {word}
                </span>{" "}
                {pillAfter.includes(index) && (
                  <span
                    aria-hidden="true"
                    className="pill relative mx-[0.06em] inline-block h-[0.82em] w-[1.9em] overflow-hidden rounded-full align-[-0.08em]"
                    style={{ "--w": index } as CSSProperties}
                  >
                    <Image
                      src={pills[pillAfter.indexOf(index)]}
                      alt=""
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </span>
                )}
                {pillAfter.includes(index) && " "}
              </Fragment>
            ))}
          </p>
        </div>
        <div className="mt-[clamp(40px,6vw,80px)]">
          <ProgramFan />
        </div>
        <div className="mt-[clamp(40px,6vw,80px)] grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
          <Stat
            value={pillars.length}
            label={copy.heroStatPillars}
            icon="/assets/fit4life/longevity.svg"
          />
          <Stat
            value={services.length}
            label={copy.heroStatServices}
            icon="/spa.png"
          />
          <Stat
            value={newPrograms.length}
            label={copy.aboutStatPrograms}
            icon="/assets/fit4life/performance.svg"
          />
          <Stat
            value={newTrainers.length}
            label={copy.aboutStatTrainers}
            icon="/gym.png"
          />
        </div>
      </section>

      {/* ---------- About: a bento of the hub ---------- */}
      <section
        className="wrap pb-[clamp(64px,9vw,128px)]"
        aria-labelledby="hub-about-title"
      >
        <div className="grid gap-2.5 sm:gap-3 md:grid-cols-2 lg:grid-cols-12">
          <div
            className="relative isolate flex flex-col justify-end overflow-hidden rounded-panel bg-forest text-paper md:col-span-2 md:min-h-[440px] md:p-8 lg:col-span-7 lg:row-span-2 lg:min-h-[560px] lg:p-10"
            data-scroll="zoom"
          >
            {/* Phone: the photo sits above the copy. From md: copy over photo. */}
            <div className="relative aspect-[4/3] overflow-hidden md:absolute md:inset-0 md:-z-20 md:aspect-auto">
              <Image
                src={YOUNG_ATHLETE_IMAGE}
                alt={copy.trainingAlt}
                fill
                placeholder="blur"
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(180deg,rgb(8_20_13/0)_25%,rgb(8_20_13/0.85)_100%)] md:block" />
            <div className="p-6 pt-5 md:p-0">
              <Chip tone="dark">{t.about.eyebrow}</Chip>
              <h2
                id="hub-about-title"
                className="display mt-4 max-w-[18ch] text-[clamp(26px,2.8vw,40px)]"
              >
                <Accent text={t.about.title} />
              </h2>
              <p className="mt-4 max-w-[56ch] text-[14.5px] leading-relaxed text-paper/75 sm:text-[15px]">
                {t.about.description}
              </p>
              <div className="mt-6">
                <HubLink href="/programs" variant="brand">
                  {t.about.cta}
                </HubLink>
              </div>
            </div>
          </div>

          <div
            className="rounded-panel bg-paper p-5 sm:p-7 lg:col-span-5"
            data-scroll="rise"
          >
            <h3 className="text-[13.5px] font-medium text-ink-soft">
              {copy.servicesLabel}
            </h3>
            <ul className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-2">
              {services.map((service) => (
                <li
                  key={service.key}
                  className="group flex aspect-square flex-col justify-between rounded-2xl bg-sand p-3 transition-[background-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:bg-mint sm:aspect-[5/4] sm:p-4"
                >
                  <span
                    aria-hidden="true"
                    className="icon-mask block size-7 text-ink transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:size-9"
                    style={iconStyle(service.image)}
                  />
                  <span className="text-[12.5px] font-medium leading-tight tracking-[-0.01em] sm:text-[14px]">
                    {t.services[service.key]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-panel bg-mint p-5 text-ink sm:p-7 lg:col-span-5"
            data-scroll="rise"
          >
            <ol>
              {t.about.cards.map((card) => (
                <li
                  key={card.value}
                  className="grid grid-cols-[36px_1fr] gap-x-2 border-t border-ink/10 py-4 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <span className="pt-0.5 text-[13px] font-medium opacity-50">
                    {card.value}
                  </span>
                  <span>
                    <span className="block text-[16.5px] font-semibold tracking-[-0.02em]">
                      {card.title}
                    </span>
                    <span className="mt-1 block text-[14px] leading-snug opacity-70">
                      {card.description}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Pillars: cards that stack as you scroll ---------- */}
      <section
        id="concept"
        className="px-2 sm:px-3"
        aria-labelledby="hub-pillars-title"
      >
        <div className="relative isolate overflow-clip rounded-panel bg-forest text-paper">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_0%_0%,rgb(22_170_51/0.22),transparent_70%),radial-gradient(50%_40%_at_100%_100%,rgb(202_239_69/0.12),transparent_70%)]"
          />
          <div
            className={`wrap grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 ${section}`}
          >
            <div
              className="lg:sticky lg:top-32 lg:self-start"
              data-reveal
              data-stagger
            >
              <Chip tone="dark">{copy.conceptLabel}</Chip>
              <h2
                id="hub-pillars-title"
                className="display mt-4 max-w-[16ch] text-[clamp(28px,3.4vw,46px)]"
              >
                <Accent text={copy.conceptNote} />
              </h2>
              <p className="mt-4 max-w-[40ch] text-[15.5px] leading-relaxed text-paper/70">
                {copy.pillarsIntro}
              </p>
              <ol
                className="mt-8 hidden gap-1.5 lg:flex lg:flex-wrap"
                aria-hidden="true"
              >
                {pillars.map((pillar, index) => (
                  <li
                    key={pillar.name}
                    className="rounded-full border border-white/15 px-3 py-1 text-[12.5px] text-paper/65"
                  >
                    0{index + 1} {pillar.name}
                  </li>
                ))}
              </ol>
            </div>
            <ol
              aria-label={copy.routeLabel}
              className="flex flex-col gap-3 sm:gap-4"
            >
              {pillars.map((pillar, index) => {
                const look = pillarLook[index];
                return (
                  <li
                    key={pillar.name}
                    className={`group sticky top-[calc(84px+var(--i)*12px)] flex min-h-[200px] flex-col justify-between rounded-panel p-5 shadow-[0_-18px_40px_-24px_rgb(0_0_0/0.55)] sm:min-h-[230px] sm:p-7 lg:top-[calc(104px+var(--i)*16px)] lg:min-h-[280px] lg:p-8 ${look.card}`}
                    style={{ "--i": index } as CSSProperties}
                  >
                    <div className="flex items-start justify-between">
                      <span className={`text-[13px] font-medium ${look.soft}`}>
                        0{index + 1} / 05
                      </span>
                      <span
                        aria-hidden="true"
                        className={`icon-mask block size-9 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-12 group-hover:scale-125 sm:size-11 ${look.icon}`}
                        style={iconStyle(`/assets/fit4life/${pillar.icon}.svg`)}
                      />
                    </div>
                    <div>
                      <h3 className="display text-[clamp(28px,3.6vw,46px)] leading-none">
                        {pillar.name}
                      </h3>
                      <p
                        className={`mt-2 text-[15px] sm:text-[17px] ${look.soft}`}
                      >
                        {pillar.message}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Programs ---------- */}
      <ProgramsRail />

      {/* ---------- Free tools ---------- */}
      <section
        id="tools"
        className="px-2 sm:px-3"
        aria-labelledby="hub-tools-title"
      >
        <div className={`rounded-panel bg-sand-2/70 ${section}`}>
          <div className="wrap">
            <HubSectionHeading
              id="hub-tools-title"
              label={copy.toolsLabel}
              title={t.tools.title}
            >
              {t.tools.description}
            </HubSectionHeading>
            <HubTools />
          </div>
        </div>
      </section>

      {/* ---------- Team ---------- */}
      <section
        id="trainers"
        className={section}
        aria-labelledby="hub-team-title"
      >
        <div className="wrap">
          <HubSectionHeading
            id="hub-team-title"
            label={t.trainersSection.eyebrow}
            title={t.trainersSection.title}
            href="/trainers"
            linkText={t.trainersSection.cta}
          >
            {t.trainersSection.description}
          </HubSectionHeading>
          <HubTeam />
        </div>
      </section>

      {/* ---------- Members ---------- */}
      <section
        id="testimonials"
        className="pb-[clamp(64px,9vw,128px)]"
        aria-labelledby="hub-testimonials-title"
      >
        <div className="wrap">
          <HubSectionHeading
            id="hub-testimonials-title"
            label={t.testimonialsSection.eyebrow}
            title={t.testimonialsSection.title}
          >
            {t.testimonialsSection.description}
          </HubSectionHeading>
          <HubTestimonials items={testimonials} />
        </div>
      </section>

      {/* ---------- Resources ---------- */}
      <section
        id="resources"
        className="pb-[clamp(64px,9vw,128px)]"
        aria-labelledby="hub-resources-title"
      >
        <div className="wrap">
          <HubSectionHeading
            id="hub-resources-title"
            label={t.resourcesSection.eyebrow}
            title={t.resourcesSection.title}
            href="/resources"
            linkText={t.resourcesSection.cta}
          >
            {t.resourcesSection.description}
          </HubSectionHeading>
          <HubResourceList />
        </div>
      </section>

      <HubContactView />
    </main>
  );
};
