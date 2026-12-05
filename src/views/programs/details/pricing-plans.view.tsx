import { newPrograms, pricingPlans as allPlans } from "../../../data/data";
import { useTranslation } from "../../../i18n/use-translation";
import { HubSectionHeading } from "../../../components/hub/hub-ui";
import { PricingPlanCard } from "../../../components/programs/pricing-plan-card";
export const PricingPlanView = ({
  program,
  pricingPlans,
}: {
  program: (typeof newPrograms)[number];
  pricingPlans: typeof allPlans;
}) => {
  const { t } = useTranslation();
  return (
    <section className="py-[clamp(80px,10vw,150px)]">
      <div className="wrap">
        <HubSectionHeading
          label={t.programDetailsPage.pricingEyebrow}
          title={t.programDetailsPage.pricingTitle}
        >
          {t.programDetailsPage.pricingDescription}
        </HubSectionHeading>
        <div
          className="grid gap-3 lg:grid-cols-3 lg:items-center"
          data-reveal
          data-stagger
        >
          {pricingPlans.map((plan) => (
            <PricingPlanCard
              key={plan.id}
              plan={plan}
              programKey={program.key}
              programId={program.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
