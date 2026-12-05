import { newPrograms, ProgramCategoryKey } from "../../../data/data";
import { useTranslation } from "../../../i18n/use-translation";
import { HubDetailHero } from "../../../components/hub/detail-hero";
export const ProgramImageView = ({
  program,
}: {
  program: (typeof newPrograms)[number];
}) => {
  const { t } = useTranslation();
  const copy = t.programsPage.programs[program.key];
  return (
    <HubDetailHero
      image={program.imageSrc}
      label={copy.shortTitle}
      title={copy.title}
      description={copy.longDescription}
      tags={program.categories.map(
        (category) =>
          t.programsPage.categories[category.key as ProgramCategoryKey],
      )}
      backHref="/programs"
      backLabel={t.nav.programs}
    >
      <div className="mt-6 grid grid-cols-2 gap-2">
        <p className="rounded-[22px] bg-brand px-5 py-4 text-ink">
          <small className="block text-xs font-medium opacity-70">
            {t.programsPage.labels.from}
          </small>
          <strong className="text-2xl font-semibold tracking-[-0.03em]">
            ${program.price}
          </strong>
          <span className="text-sm opacity-70">
            /{t.programDetailsPage.perMonth}
          </span>
        </p>
        <p className="rounded-[22px] bg-white/10 px-5 py-4">
          <small className="block text-xs font-medium opacity-60">
            {t.programDetailsPage.labels.program}
          </small>
          <strong className="text-lg font-semibold leading-tight tracking-[-0.02em]">
            {copy.shortTitle}
          </strong>
        </p>
      </div>
    </HubDetailHero>
  );
};
