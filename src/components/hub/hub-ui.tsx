import Link from "next/link";
import Image from "next/image";
import { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";

/* ------------------------------------------------------------------------
   Actions: pill buttons whose label rolls and whose arrow turns on hover.
   ------------------------------------------------------------------------ */
export type HubActionVariant =
  | "brand"
  | "dark"
  | "light"
  | "outline"
  | "outlineLight"
  | "text"
  | "textLight";

const surface: Record<HubActionVariant, string> = {
  brand: "bg-brand text-ink",
  dark: "bg-ink text-paper hover:bg-forest-2",
  light: "bg-paper text-ink hover:bg-white",
  outline:
    "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  outlineLight:
    "border border-white/25 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  text: "text-ink",
  textLight: "text-paper",
};
const circle: Record<HubActionVariant, string> = {
  brand: "bg-ink text-lime",
  dark: "bg-lime text-ink",
  light: "bg-ink text-paper",
  outline: "bg-ink text-paper group-hover:bg-lime group-hover:text-ink",
  outlineLight: "bg-paper text-ink group-hover:bg-ink group-hover:text-lime",
  text: "",
  textLight: "",
};

export const hubActionClass = (
  variant: HubActionVariant,
  compact = false,
  className = "",
) => {
  const text = variant === "text" || variant === "textLight";
  return [
    "group relative inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-300 ease-out active:scale-[0.97]",
    text
      ? "gap-2 py-2 text-[14.5px] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[var(--ease-out-expo)] hover:after:origin-left hover:after:scale-x-100"
      : compact
        ? "min-h-10 rounded-full py-1 pl-4 pr-1 text-[13.5px]"
        : "min-h-12 rounded-full py-1 pl-5 pr-1 text-[14.5px]",
    surface[variant],
    className,
  ].join(" ");
};

const ArrowSvg = ({ className = "" }: { className?: string }) => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * The label rolls: on hover the text slides up and an identical copy rises
 * from below. Transform only; the copy is hidden from assistive tech.
 */
export const RollText = ({ children }: { children: ReactNode }) => (
  <span className="relative block overflow-hidden">
    <span className="block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full">
      {children}
    </span>
    <span
      aria-hidden="true"
      className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0"
    >
      {children}
    </span>
  </span>
);

/** Decorative: belongs to the containing action, never its own tab stop. */
export const HubArrow = ({
  variant = "text",
  compact = false,
}: {
  variant?: HubActionVariant;
  compact?: boolean;
}) => {
  if (variant === "text" || variant === "textLight")
    return (
      <ArrowSvg className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-45" />
    );
  return (
    <span
      aria-hidden="true"
      className={`relative grid shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110 ${compact ? "size-8" : "size-10"} ${circle[variant]}`}
    >
      <ArrowSvg className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-45" />
    </span>
  );
};

export const HubLink = ({
  href,
  children,
  variant = "dark",
  compact = false,
  className = "",
  onClick,
}: {
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  href: string;
  children: ReactNode;
  variant?: HubActionVariant;
  compact?: boolean;
  className?: string;
}) => (
  <Link
    href={href}
    onClick={onClick}
    className={hubActionClass(variant, compact, className)}
  >
    <RollText>{children}</RollText>
    <HubArrow variant={variant} compact={compact} />
  </Link>
);

export const HubButton = ({
  children,
  variant = "dark",
  compact = false,
  arrow = true,
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: HubActionVariant;
  compact?: boolean;
  arrow?: boolean;
}) => (
  <button
    {...props}
    type={type}
    className={hubActionClass(
      variant,
      compact,
      `${arrow ? "" : "!px-6"} ${className}`,
    )}
  >
    <RollText>{children}</RollText>
    {arrow && <HubArrow variant={variant} compact={compact} />}
  </button>
);

/* ------------------------------------------------------------------------
   Type helpers
   ------------------------------------------------------------------------ */

/**
 * Two-tone headline: the closing words step back into a softer tone, so long
 * titles read in two calm beats instead of one loud block.
 */
export const Accent = ({ text }: { text: string }) => {
  const words = text.trim().split(/\s+/);
  if (words.length < 3) return <>{text.trim()}</>;
  const tail = Math.max(1, Math.round(words.length / 3));
  return (
    <>
      {words.slice(0, -tail).join(" ")}{" "}
      <span className="opacity-45">{words.slice(-tail).join(" ")}</span>
    </>
  );
};

/** A small pill label with the brand dot. */
export const Chip = ({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) => (
  <span
    className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-[12.5px] font-medium ${tone === "dark" ? "border-white/15 text-paper/80" : "border-ink/12 text-ink/70"} ${className}`}
  >
    <span className="size-1.5 rounded-full bg-leaf" aria-hidden="true" />
    {children}
  </span>
);

/* ------------------------------------------------------------------------
   Brand
   ------------------------------------------------------------------------ */
export const BrandWordmarkContent = ({
  tone = "dark",
}: {
  tone?: "light" | "dark";
}) => (
  <>
    <Image
      src={
        tone === "dark"
          ? "/assets/fit4life/logo-mark-dark.svg"
          : "/assets/fit4life/logo-mark-light.svg"
      }
      alt=""
      width={40}
      height={34}
      className="h-[26px] w-auto"
    />
    <span className="text-[17px] font-semibold tracking-[-0.03em]">
      Fit<span className="text-grass">4</span>Life{" "}
      <span className="font-normal opacity-70">Hub</span>
    </span>
  </>
);

export const BrandWordmark = ({
  className = "",
  tone = "dark",
  onClick,
}: {
  className?: string;
  tone?: "light" | "dark";
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) => (
  <Link
    href="/"
    className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap ${className}`}
    aria-label="Fit4Life Hub"
    onClick={onClick}
  >
    <BrandWordmarkContent tone={tone} />
  </Link>
);

/* ------------------------------------------------------------------------
   Section opener: label and large title on the left, the supporting
   sentence and an optional link on the right.
   ------------------------------------------------------------------------ */
export const HubSectionHeading = ({
  label,
  title,
  children,
  href,
  linkText,
  id,
  tone = "light",
  className = "",
}: {
  label: string;
  title: string;
  children?: ReactNode;
  href?: string;
  linkText?: string;
  id?: string;
  tone?: "light" | "dark";
  className?: string;
}) => (
  <div
    className={`mb-[clamp(32px,4vw,56px)] grid gap-x-12 gap-y-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-end ${className}`}
    data-reveal
    data-stagger
  >
    <div>
      <Chip tone={tone}>{label}</Chip>
      <h2
        id={id}
        className="display mt-4 max-w-[18ch] text-[clamp(28px,3.4vw,46px)]"
      >
        <Accent text={title} />
      </h2>
    </div>
    {(children || href) && (
      <div className="flex flex-col items-start gap-5 md:max-w-[420px] md:justify-self-end md:pb-1">
        {children && (
          <p
            className={`text-[15.5px] leading-relaxed ${tone === "dark" ? "text-paper/70" : "text-ink-soft"}`}
          >
            {children}
          </p>
        )}
        {href && (
          <HubLink
            href={href}
            variant={tone === "dark" ? "outlineLight" : "outline"}
          >
            {linkText}
          </HubLink>
        )}
      </div>
    )}
  </div>
);
