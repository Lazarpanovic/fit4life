import { HubButton } from "../hub/hub-ui";
import { useRouter } from "next/router";
import { PricingPlanKey, ProgramKey } from "../../data/data";
import { useTranslation } from "../../i18n/use-translation";
import { pricingPlanQuery } from "../../utils/catalog.utils";
export const PricingPlanCard = ({
  plan,
  programKey,
  programId,
}: {
  plan: { id: number; key: PricingPlanKey; price: string };
  programKey: ProgramKey;
  programId: number;
}) => {
  const router = useRouter();
  const { t } = useTranslation();
  const copy = t.programDetailsPage.plans[plan.key];
  const choose = async () => {
    const query = pricingPlanQuery(router.query, plan.key);
    await router.push(
      {
        pathname: `/programs/${programId}`,
        query,
        hash: "form",
      },
      undefined,
      { shallow: true, scroll: false },
    );
    document.getElementById("form")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    document
      .getElementById("field-pricingPlan")
      ?.focus({ preventScroll: true });
  };
  const featured = plan.id === 1;
  return (
    <article
      className={`relative flex flex-col rounded-panel p-7 sm:p-9 ${featured ? "bg-forest text-paper lg:-my-4 lg:py-12" : "bg-paper text-ink"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[22px] font-semibold tracking-[-0.03em]">
          {copy.type}
        </h3>
        {featured && (
          <p className="rounded-full bg-brand px-3.5 py-1.5 text-[13px] font-semibold text-ink">
            {t.programDetailsPage.mostPopular}
          </p>
        )}
      </div>
      <p
        className={`mt-1 text-sm ${featured ? "text-paper/60" : "text-ink-soft"}`}
      >
        {t.programsPage.programs[programKey].shortTitle}
      </p>
      <p className="mt-8 flex items-end gap-1">
        <strong className="display text-[clamp(40px,3.6vw,52px)] leading-[0.85]">
          ${plan.price}
        </strong>
        <span
          className={`pb-1.5 ${featured ? "text-paper/60" : "text-ink-soft"}`}
        >
          /{t.programDetailsPage.perMonth}
        </span>
      </p>
      <ul
        className={`mt-8 flex flex-col gap-3 border-t pt-8 ${featured ? "border-white/12" : "border-ink/10"}`}
      >
        {copy.items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-snug">
            <span
              aria-hidden="true"
              className={`mt-px grid size-5 shrink-0 place-items-center rounded-full ${featured ? "bg-lime text-ink" : "bg-ink text-paper"}`}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <path
                  d="m5 12.5 4.5 4.5L19 7.5"
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {item}
          </li>
        ))}
      </ul>
      <HubButton
        variant={featured ? "brand" : "outline"}
        className="mt-10 w-full justify-between"
        onClick={choose}
      >
        {t.programDetailsPage.choosePlan}
      </HubButton>
    </article>
  );
};
