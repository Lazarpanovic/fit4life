import { ChangeEvent, ReactNode } from "react";
import { HubButton } from "./hub-ui";

const control =
  "w-full rounded-[18px] bg-sand px-5 text-[16px] text-ink outline-none transition-shadow placeholder:text-ink-soft/80 focus:shadow-[inset_0_0_0_2px_var(--color-leaf)] read-only:text-ink-soft";

export const HubField = ({
  name,
  label,
  value,
  onChange,
  required = false,
  type = "text",
  readOnly = false,
  inline = false,
  children,
}: {
  name: string;
  label: string;
  value: string;
  onChange?: (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void;
  required?: boolean;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  readOnly?: boolean;
  inline?: boolean;
  children?: ReactNode;
}) => {
  const id = `field-${name}`;
  const cleanLabel = label.replace(/\s*\*$/, "");
  const common = {
    id,
    name,
    value,
    onChange,
    required,
    placeholder: inline ? `${cleanLabel}${required ? " *" : ""}` : undefined,
  };
  return (
    <div
      className={`flex flex-col gap-2 ${type === "textarea" ? "sm:col-span-2" : ""}`}
    >
      <label
        htmlFor={id}
        className={inline ? "sr-only" : "text-sm font-medium text-ink-soft"}
      >
        {cleanLabel}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {type === "textarea" ? (
        <textarea {...common} rows={6} className={`${control} resize-y py-4`} />
      ) : type === "select" ? (
        <div className="relative">
          <select
            {...common}
            className={`${control} h-14 appearance-none pr-12`}
          >
            {children}
          </select>
          <svg
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m5 9 7 7 7-7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ) : (
        <input
          {...common}
          type={type}
          readOnly={readOnly}
          className={`${control} h-14`}
          autoComplete={
            (
              {
                firstName: "given-name",
                lastName: "family-name",
                email: "email",
                phone: "tel",
              } as Record<string, string>
            )[name]
          }
        />
      )}
    </div>
  );
};

export const HubForm = ({
  children,
  title,
  description,
  submit,
  id,
  className = "",
}: {
  children: ReactNode;
  title?: string;
  description?: string;
  submit: string;
  embedded?: boolean;
  id?: string;
  className?: string;
}) => (
  <div
    id={id}
    className={`rounded-panel bg-paper p-6 sm:p-10 lg:p-12 ${className}`}
    data-reveal
  >
    {title && (
      <h2 className="display text-[clamp(26px,2.8vw,38px)]">{title}</h2>
    )}
    {description && (
      <p className="mt-4 max-w-[56ch] text-[15.5px] leading-relaxed text-ink-soft">
        {description}
      </p>
    )}
    <form
      action={`https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`}
      method="POST"
      className="mt-8"
    >
      <div className="grid gap-3 sm:grid-cols-2">{children}</div>
      <HubButton
        type="submit"
        variant="brand"
        className="mt-6 w-full sm:w-auto"
      >
        {submit}
      </HubButton>
    </form>
  </div>
);
