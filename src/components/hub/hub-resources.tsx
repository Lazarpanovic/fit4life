import Image from "next/image";
import Link from "next/link";
import { resources, ResourceCategoryKey } from "../../data/data";
import { useTranslation } from "../../i18n/use-translation";

/**
 * Articles as an index. Each row's photo opens like a curtain and settles
 * from a slight zoom as it scrolls into view (CSS view timeline); on hover
 * the row fills, the photo leans in and offers to be read.
 */
export const HubResourceList = () => {
  const { t } = useTranslation();
  return (
    <ul className="border-b border-ink/12">
      {resources.map((resource, index) => {
        const copy = t.resourcesPage.resources[resource.key];
        const tags = resource.categories.map(
          (category) =>
            t.resourcesPage.categories[category.key as ResourceCategoryKey],
        );
        return (
          <li key={resource.id} className="border-t border-ink/12">
            <Link
              href={`/resources/${resource.id}`}
              className="group relative isolate grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_260px] sm:items-center sm:gap-8 sm:py-6 lg:grid-cols-[64px_minmax(0,1fr)_minmax(0,0.8fr)_340px] lg:py-7"
            >
              <span
                aria-hidden="true"
                className="absolute -inset-x-3 inset-y-1.5 -z-10 origin-bottom scale-y-0 rounded-3xl bg-paper transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100 sm:-inset-x-4"
              />
              <span
                className="hidden text-[13px] font-medium tabular-nums text-ink-soft lg:block"
                data-scroll="rise"
              >
                0{index + 1}
              </span>

              <span className="min-w-0" data-scroll="rise">
                <span className="text-[12px] font-medium text-leaf">
                  {tags.join(" · ")}
                </span>
                <span className="mt-1.5 block text-[19px] font-semibold leading-snug tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5 sm:text-[clamp(20px,2vw,27px)]">
                  {copy.title}
                </span>
                <span className="mt-2 block text-[14px] leading-relaxed text-ink-soft lg:hidden">
                  {copy.description}
                </span>
              </span>

              <span
                className="hidden text-[14px] leading-relaxed text-ink-soft lg:block"
                data-scroll="rise"
              >
                {copy.description}
              </span>

              {/* The photo: unveiled by the scroll, opened by the hover. */}
              <span
                className="relative -order-1 block aspect-[16/9] overflow-hidden rounded-3xl sm:order-none sm:aspect-[16/11]"
                data-scroll="unveil"
              >
                <Image
                  src={resource.image}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, 340px"
                  className="object-cover transition-[scale] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.08]"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="flex translate-y-3 scale-90 items-center gap-2 rounded-full bg-paper py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-ink opacity-0 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.5)] transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
                    {t.resourcesSection.readArticle}
                    <span className="grid size-7 place-items-center rounded-full bg-ink text-lime">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="-rotate-45"
                      >
                        <path
                          d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
