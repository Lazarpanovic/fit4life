import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

/** An inset photograph that fills the first screen, with the story at its foot. */
export const HubDetailHero = ({
  image,
  title,
  description,
  tags,
  children,
  backHref,
  backLabel,
}: {
  image: string;
  label?: string;
  title: string;
  description: string;
  tags?: string[];
  children?: ReactNode;
  backHref?: string;
  backLabel?: string;
}) => (
  <section className="px-2 pt-2 sm:px-3 sm:pt-3">
    <div className="relative isolate flex min-h-[min(92svh,900px)] flex-col justify-end overflow-hidden rounded-panel bg-forest text-paper">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 animate-[settle_1.6s_var(--ease-out-expo)_both] object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_20_13/0.5)_0%,rgb(8_20_13/0.1)_35%,rgb(8_20_13/0.88)_100%)]" />
      <div className="wrap pb-[clamp(28px,4vw,56px)] pt-32">
        {backHref && (
          <Link
            href={backHref}
            className="group mb-8 inline-flex h-11 animate-fade items-center gap-2 rounded-full border border-white/25 pl-3 pr-5 text-sm font-semibold transition-colors hover:bg-paper hover:text-ink"
          >
            <span className="grid size-7 place-items-center rounded-full bg-paper text-ink transition-transform group-hover:-translate-x-0.5">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 12H5M11 5.5 4.5 12l6.5 6.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {backLabel}
          </Link>
        )}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end">
          <div>
            {tags && (
              <div className="flex animate-fade flex-wrap gap-1.5 [animation-delay:60ms]">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-paper px-3.5 py-1.5 text-[13px] font-medium text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <h1 className="display mt-6 max-w-[18ch] animate-fade text-[clamp(30px,4.2vw,58px)] [animation-delay:120ms]">
              {title}
            </h1>
          </div>
          <div className="animate-fade [animation-delay:200ms]">
            <p className="text-[15.5px] leading-relaxed text-paper/80">
              {description}
            </p>
            {children}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/** Long-form reading column for articles. */
export const HubReading = ({
  sections,
}: {
  sections: { title: string; body: string }[];
}) => (
  <article className="mx-auto max-w-[760px] py-[clamp(64px,8vw,120px)]">
    {sections.map((section, index) => (
      <section
        key={section.title}
        className="grid gap-4 border-t border-ink/10 py-10 first:border-t-0 first:pt-0 sm:grid-cols-[64px_1fr]"
        data-reveal
      >
        <span className="text-sm font-semibold text-leaf">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h2 className="text-[clamp(22px,2.2vw,28px)] font-semibold leading-tight tracking-[-0.035em]">
            {section.title}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.75] text-ink/80">
            {section.body}
          </p>
        </div>
      </section>
    ))}
  </article>
);
