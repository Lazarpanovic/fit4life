import Head from "next/head";
import { ReactNode } from "react";
import { HubHeader } from "../header/hub-header";
import { Footer } from "../footer/footer";
import { useTranslation } from "../../i18n/use-translation";
import {
  SITE_NAME,
  absoluteUrl,
  defaultLocale,
  localizedUrl,
  locales,
  ogImage,
  ogLocales,
} from "../../utils/seo";
import Image from "next/image";
import { Accent, Chip } from "./hub-ui";

export const HubPageMeta = ({
  title,
  description,
  path,
  image = "/hero-section.jpg",
  imageAlt,
  article = false,
  noindex = false,
  jsonLd = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  article?: boolean;
  noindex?: boolean;
  jsonLd?: object[];
}) => {
  const { locale } = useTranslation();
  const url = localizedUrl(locale, path);
  const shareImage = absoluteUrl(ogImage(image));
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? (
        <meta name="robots" content="noindex, follow" />
      ) : (
        <>
          <link rel="canonical" href={url} />
          {locales.map((alternate) => (
            <link
              key={`hreflang-${alternate}`}
              rel="alternate"
              hrefLang={alternate}
              href={localizedUrl(alternate, path)}
            />
          ))}
          <link
            rel="alternate"
            hrefLang="x-default"
            href={localizedUrl(defaultLocale, path)}
          />
        </>
      )}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={article ? "article" : "website"} />
      <meta property="og:locale" content={ogLocales[locale]} />
      {locales
        .filter((alternate) => alternate !== locale)
        .map((alternate) => (
          <meta
            key={`og-locale-${alternate}`}
            property="og:locale:alternate"
            content={ogLocales[alternate]}
          />
        ))}
      <meta property="og:image" content={shareImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt || title} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={shareImage} />
      {jsonLd.map((schema, index) => (
        <script
          key={`jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </Head>
  );
};

export const HubPage = ({
  children,
  footerCta = true,
}: {
  children: ReactNode;
  bleed?: boolean;
  footerCta?: boolean;
}) => (
  <>
    <HubHeader />
    <main id="page-content" tabIndex={-1} className="outline-none">
      {children}
    </main>
    <Footer cta={footerCta} />
  </>
);

/**
 * The opening panel of every inner page: an inset forest field with the title,
 * and, when the page has them, the people it is about standing at its edge.
 */
export const HubPageHeading = ({
  label,
  title,
  children,
  people = [],
}: {
  label: string;
  title: string;
  children?: ReactNode;
  people?: string[];
}) => (
  <div className="px-2 pt-2 sm:px-3 sm:pt-3">
    <div className="relative isolate overflow-hidden rounded-panel bg-forest text-paper">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(70%_90%_at_100%_100%,rgb(116_221_39/0.22),transparent_60%)]"
      />
      {people.length > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[3%] -z-10 hidden h-[84%] max-w-[42%] items-end justify-end lg:flex"
        >
          {people.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={360}
              height={560}
              sizes="220px"
              priority={index < 2}
              className="-ml-[12%] h-full w-auto min-w-0 animate-pop object-contain object-bottom first:ml-0"
              style={{ animationDelay: `${200 + index * 90}ms` }}
            />
          ))}
        </div>
      )}
      <div className="wrap pb-[clamp(36px,5vw,72px)] pt-[clamp(112px,13vw,184px)]">
        <div className={people.length ? "lg:max-w-[54%]" : "max-w-[760px]"}>
          <Chip tone="dark" className="animate-fade">
            {label}
          </Chip>
          <h1 className="display mt-5 max-w-[18ch] animate-fade text-[clamp(32px,4.4vw,60px)] [animation-delay:80ms]">
            <Accent text={title} />
          </h1>
          {children && (
            <p className="mt-5 max-w-[56ch] animate-fade text-[15.5px] leading-relaxed text-paper/70 [animation-delay:160ms] sm:text-[16.5px]">
              {children}
            </p>
          )}
        </div>
      </div>
    </div>
  </div>
);

export const HubFilters = ({
  categories,
  labels,
  active,
  onChange,
  label,
}: {
  categories: { id: number; key: string }[];
  labels: Record<string, string>;
  active: string;
  onChange: (key: string) => void;
  label: string;
}) => (
  <div
    className="-mx-[clamp(16px,4vw,40px)] overflow-x-auto px-[clamp(16px,4vw,40px)] [scrollbar-width:none]"
    role="group"
    aria-label={label}
  >
    <div className="flex w-max gap-1 rounded-full bg-paper p-1">
      {categories.map((category) => {
        const pressed = active === category.key;
        return (
          <button
            type="button"
            key={category.id}
            aria-pressed={pressed}
            aria-controls="catalog-results"
            onClick={() => onChange(category.key)}
            className={`h-10 whitespace-nowrap rounded-full px-4 text-[14px] font-medium transition-colors duration-300 ${pressed ? "bg-ink text-paper" : "text-ink-soft hover:bg-sand hover:text-ink"}`}
          >
            {labels[category.key]}
          </button>
        );
      })}
    </div>
  </div>
);

/** The shared body of the three catalog pages: filters, count, grid, more. */
export const HubCatalog = ({
  label,
  count,
  resultsLabel,
  empty,
  hasMore,
  moreLabel,
  onMore,
  gridClassName,
  filters,
  children,
}: {
  label: string;
  count: number;
  resultsLabel: string;
  empty: string;
  hasMore: boolean;
  moreLabel: string;
  onMore: () => void;
  gridClassName: string;
  filters: ReactNode;
  children: ReactNode[];
}) => (
  <div className="wrap pb-[clamp(72px,9vw,128px)] pt-6 sm:pt-8">
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {filters}
      <p className="text-[13px] font-medium text-ink-soft" role="status">
        {resultsLabel}: {count}
      </p>
    </div>
    <section id="catalog-results" className="mt-6 sm:mt-8" aria-label={label}>
      {children.length ? (
        <div className={gridClassName} data-reveal data-stagger>
          {children}
        </div>
      ) : (
        <p className="rounded-panel bg-paper p-10 text-center text-ink-soft">
          {empty}
        </p>
      )}
      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onMore}
            className="h-12 rounded-full border border-ink/15 px-7 text-[14.5px] font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            {moreLabel}
          </button>
        </div>
      )}
    </section>
  </div>
);

const railFrom = {
  md: {
    scroller: "md:mx-0 md:snap-none md:overflow-visible md:px-0 md:pb-0",
    track: "md:grid",
    item: "md:w-auto",
  },
  lg: {
    scroller: "lg:mx-0 lg:snap-none lg:overflow-visible lg:px-0 lg:pb-0",
    track: "lg:grid",
    item: "lg:w-auto",
  },
};

/**
 * Below the breakpoint: a native swipe strip that peeks the next card.
 * From the breakpoint up: the grid the caller gives.
 */
export const HubRail = ({
  children,
  label,
  desktopClassName,
  itemClassName = "w-[80%] sm:w-[46%]",
  itemSpans = [],
  from = "md",
}: {
  children: ReactNode[];
  label: string;
  desktopClassName: string;
  itemClassName?: string;
  /** Grid placement per item (e.g. "lg:col-span-7"), applied in order. */
  itemSpans?: string[];
  from?: "md" | "lg";
}) => (
  <div
    role="region"
    aria-label={label}
    className={`-mx-[clamp(16px,4vw,40px)] snap-x snap-mandatory overflow-x-auto scroll-px-[clamp(16px,4vw,40px)] px-[clamp(16px,4vw,40px)] pb-2 [scrollbar-width:none] ${railFrom[from].scroller}`}
  >
    <div
      className={`flex gap-2.5 sm:gap-3 ${railFrom[from].track} ${desktopClassName}`}
      data-reveal
      data-stagger
    >
      {children.map((child, index) => (
        <div
          key={index}
          className={`shrink-0 snap-start ${railFrom[from].item} ${itemClassName} ${itemSpans[index] ?? ""}`}
        >
          {child}
        </div>
      ))}
    </div>
  </div>
);
