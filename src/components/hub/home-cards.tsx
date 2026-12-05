import Image from "next/image";
import Link from "next/link";
import {
  newPrograms,
  newTrainers,
  resources,
  ProgramCategoryKey,
  ProgramKey,
  ResourceCategoryKey,
} from "../../data/data";
import { useTranslation } from "../../i18n/use-translation";
import { trainerTone, useTrainerDialog } from "./trainer-dialog";
import { HubArrow } from "./hub-ui";

/* Each program is carried by the person it is built for: the project's own
   cut-out photographs, set on the program's colour. */
export const programPersona: Record<ProgramKey, string> = {
  professionalSport: "/athlete.png",
  athletesDevelopment: "/young-athlete.png",
  healthyInBusiness: "/business-person.png",
  lifeWithNature: "/hiking-person.png",
};
const programTone: Record<ProgramKey, { card: string; dark: boolean }> = {
  professionalSport: { card: "bg-forest text-paper", dark: true },
  athletesDevelopment: { card: "bg-mint text-ink", dark: false },
  healthyInBusiness: { card: "bg-sand-2 text-ink", dark: false },
  lifeWithNature: { card: "bg-moss text-paper", dark: true },
};

const Tag = ({ children, dark }: { children: string; dark: boolean }) => (
  <span
    className={`rounded-full px-3 py-1 text-[12.5px] font-medium ${dark ? "bg-white/12 text-paper" : "bg-ink/8 text-ink"}`}
  >
    {children}
  </span>
);

export const HubProgramCard = ({
  program,
  headingAs = "h3",
  className = "min-h-[460px] sm:min-h-[500px]",
}: {
  program: (typeof newPrograms)[number];
  home?: boolean;
  headingAs?: "h2" | "h3";
  /** Sizing; defaults to a tall grid card. */
  className?: string;
}) => {
  const { t } = useTranslation();
  const copy = t.programsPage.programs[program.key];
  const tone = programTone[program.key];
  const Heading = headingAs;
  return (
    <article
      className={`group relative isolate flex flex-col overflow-hidden rounded-panel p-7 sm:p-8 ${tone.card} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 top-2 -z-10 text-[160px] font-medium leading-none tracking-[-0.08em] ${tone.dark ? "text-white/[0.06]" : "text-ink/[0.06]"}`}
      >
        0{program.id}
      </span>
      <Image
        src={programPersona[program.key]}
        alt=""
        width={520}
        height={900}
        sizes="(max-width: 639px) 70vw, 340px"
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[70%] w-auto max-w-[64%] origin-bottom-right object-contain object-bottom transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
      />
      <div className="flex flex-wrap gap-1.5">
        {program.categories.map((category) => (
          <Tag key={category.id} dark={tone.dark}>
            {t.programsPage.categories[category.key as ProgramCategoryKey]}
          </Tag>
        ))}
      </div>
      <Heading className="display mt-5 max-w-[11ch] text-[clamp(24px,2.2vw,30px)]">
        <Link
          href={`/programs/${program.id}`}
          className="after:absolute after:inset-0 after:z-10 after:rounded-panel focus-visible:outline-none"
        >
          {copy.shortTitle}
        </Link>
      </Heading>
      <p
        className={`mt-2 max-w-[24ch] text-[14px] leading-snug ${tone.dark ? "text-paper/70" : "text-ink/70"}`}
      >
        {copy.title}
      </p>
      <div className="mt-auto flex items-end justify-between gap-4">
        <p
          className={`rounded-2xl px-3.5 py-2.5 ${tone.dark ? "bg-paper text-ink" : "bg-ink text-paper"}`}
        >
          <small className="block text-xs opacity-60">
            {t.programsPage.labels.from}
          </small>
          <strong className="text-xl font-semibold tracking-[-0.03em]">
            ${program.price}
          </strong>
          <span className="text-sm opacity-60">
            /{t.programsPage.labels.month}
          </span>
        </p>
        <span className="sr-only">{t.programsPage.labels.viewProgram}</span>
        <span
          aria-hidden="true"
          className={`grid size-12 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-45 ${tone.dark ? "bg-lime text-ink" : "bg-ink text-lime"}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </article>
  );
};

export const HubTrainerCard = ({
  trainer,
  home = false,
  headingAs = "h3",
  className = "",
}: {
  trainer: (typeof newTrainers)[number];
  home?: boolean;
  headingAs?: "h2" | "h3";
  className?: string;
}) => {
  const { t } = useTranslation();
  const { openTrainer } = useTrainerDialog();
  const copy = t.trainersPage.trainers[trainer.key];
  const Heading = headingAs;
  return (
    <article
      className={`group relative isolate flex aspect-[3/4] min-w-0 sm:min-h-[260px] flex-col justify-end overflow-hidden rounded-panel p-2.5 ${trainerTone(trainer.id)} ${className}`}
    >
      <Image
        src={trainer.imageSrc}
        alt={copy.name}
        fill
        sizes="(max-width: 639px) 85vw, (max-width: 1199px) 45vw, 25vw"
        className="-z-10 origin-bottom object-contain object-bottom transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
      />
      <div className="flex items-end justify-between gap-3 rounded-xl bg-paper p-2 pl-3 text-ink sm:rounded-2xl sm:p-3 sm:pl-4 shadow-[0_12px_30px_-18px_rgb(0_0_0/0.4)]">
        <div className="min-w-0">
          <Heading className="text-[14.5px] font-semibold tracking-[-0.02em] sm:text-[16px]">
            {copy.name}
          </Heading>
          <p className="mt-0.5 truncate text-[12px] text-ink-soft sm:text-[13px]">
            {copy.specialty}
          </p>
          {!home && (
            <p className="mt-2 line-clamp-3 text-[13px] leading-snug text-ink-soft max-lg:hidden">
              {copy.description}
            </p>
          )}
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`${t.ui.moreAboutTrainer}: ${copy.name}`}
          onClick={(event) => openTrainer(trainer, event.currentTarget)}
          className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-paper transition-[transform,background-color,color] sm:size-10 duration-300 after:absolute after:inset-0 after:rounded-panel group-hover:rotate-90 group-hover:bg-lime group-hover:text-ink"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 4v16M4 12h16"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </article>
  );
};

export const HubResourceCard = ({
  resource,
  featured = false,
  headingAs = "h3",
  className = "",
}: {
  resource: (typeof resources)[number];
  featured?: boolean;
  listing?: boolean;
  home?: boolean;
  headingAs?: "h2" | "h3";
  className?: string;
}) => {
  const { t } = useTranslation();
  const copy = t.resourcesPage.resources[resource.key];
  const Heading = headingAs;
  const tags = resource.categories.map(
    (category) =>
      t.resourcesPage.categories[category.key as ResourceCategoryKey],
  );

  if (featured)
    return (
      <article
        className={`group relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-panel p-6 text-paper sm:p-8 ${className}`}
      >
        <Image
          src={resource.image}
          alt=""
          fill
          sizes="(max-width: 1023px) 100vw, 60vw"
          className="-z-20 object-cover transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_20_13/0)_30%,rgb(8_20_13/0.85)_100%)]" />
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Tag key={tag} dark>
              {tag}
            </Tag>
          ))}
        </div>
        <Heading className="display mt-4 max-w-[20ch] text-[clamp(22px,2.2vw,32px)]">
          <Link
            href={`/resources/${resource.id}`}
            className="after:absolute after:inset-0 after:rounded-panel"
          >
            {copy.title}
          </Link>
        </Heading>
        <p className="mt-3 max-w-[52ch] text-[15px] text-paper/75">
          {copy.description}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold">
          {t.resourcesSection.readArticle}
          <HubArrow />
        </span>
      </article>
    );

  return (
    <article
      className={`group relative isolate flex flex-col overflow-hidden rounded-panel bg-paper p-2 ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(var(--radius-panel)-6px)]">
        <Image
          src={resource.image}
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-paper px-3 py-1 text-[12.5px] font-medium text-ink"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 pb-6">
        <Heading className="text-[18px] font-semibold leading-snug tracking-[-0.02em]">
          <Link
            href={`/resources/${resource.id}`}
            className="after:absolute after:inset-0 after:rounded-panel"
          >
            {copy.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-ink-soft">
          {copy.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-semibold">
          {t.resourcesSection.readArticle}
          <HubArrow />
        </span>
      </div>
    </article>
  );
};
