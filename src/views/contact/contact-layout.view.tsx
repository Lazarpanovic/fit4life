import dynamic from "next/dynamic";
import { ContactFormView } from "./contact-form.view";
import { useTranslation } from "../../i18n/use-translation";
import { Accent, Chip } from "../../components/hub/hub-ui";
import { contactIcons, phoneHref } from "../home/hub-contact.view";

const MapLoading = () => {
  const { t } = useTranslation();
  return (
    <p
      className="grid h-full place-items-center text-sm text-ink-soft"
      role="status"
    >
      {t.ui.mapLoading}
    </p>
  );
};

const ContactMap = dynamic(
  () => import("../../components/contact/map-desktop"),
  { ssr: false, loading: MapLoading },
);

const directionsHref =
  "https://www.google.com/maps/search/?api=1&query=Bulevar%20kralja%20Aleksandra%20200%2C%20Beograd";

const Icon = ({ d }: { d: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

export const ContactLayout = () => {
  const { t } = useTranslation();
  const contact = t.contactSection;
  const actions = [
    {
      icon: contactIcons.phone,
      label: contact.callUs,
      value: contact.phone,
      href: phoneHref(contact.phone),
    },
    {
      icon: contactIcons.mail,
      label: contact.writeUs,
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: contactIcons.pin,
      label: contact.visitUs,
      value: contact.location,
      href: directionsHref,
      external: true,
    },
  ];

  return (
    <div className="px-2 pt-2 sm:px-3 sm:pt-3">
      {/* Heading with the three ways to reach us */}
      <section
        className="relative isolate overflow-hidden rounded-panel bg-forest text-paper"
        aria-labelledby="contact-title"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_100%_100%,rgb(116_221_39/0.24),transparent_60%),radial-gradient(40%_60%_at_0%_0%,rgb(22_170_51/0.16),transparent_70%)]"
        />
        <div className="wrap grid gap-10 pb-[clamp(24px,4vw,48px)] pt-[clamp(120px,14vw,190px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <Chip tone="dark" className="animate-fade">
              {contact.pageEyebrow}
            </Chip>
            <h1
              id="contact-title"
              className="display mt-5 max-w-[14ch] animate-fade text-[clamp(32px,4.6vw,62px)] [animation-delay:80ms]"
            >
              <Accent text={contact.pageTitle} />
            </h1>
            <p className="mt-5 max-w-[48ch] animate-fade text-[15.5px] leading-relaxed text-paper/70 [animation-delay:160ms] sm:text-[16.5px]">
              {contact.pageDescription}
            </p>
          </div>
          <address className="grid gap-2 not-italic sm:grid-cols-3 lg:grid-cols-1">
            {actions.map((action, index) => (
              <a
                key={action.label}
                href={action.href}
                {...(action.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex animate-fade items-center gap-4 rounded-3xl border border-white/10 bg-white/6 p-4 transition-[background-color,color,border-color] duration-500 hover:border-lime hover:bg-lime hover:text-ink sm:flex-col sm:items-start lg:flex-row lg:items-center"
                style={{ animationDelay: `${240 + index * 80}ms` }}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-lime transition-colors duration-500 group-hover:bg-ink">
                  <Icon d={action.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] opacity-60">
                    {action.label}
                  </span>
                  <span className="block text-[15.5px] font-medium leading-snug">
                    {action.value}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 transition-[transform,border-color] duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-45 group-hover:border-ink/30 sm:hidden lg:grid"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            ))}
          </address>
        </div>
      </section>

      {/* Form beside the map */}
      <div className="mt-2 grid gap-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <ContactFormView />
        <div
          className="relative min-h-[380px] overflow-hidden rounded-panel bg-sand-2 lg:min-h-full"
          data-reveal
          role="region"
          aria-label={contact.location}
        >
          <div className="absolute inset-0">
            <ContactMap dragging={false} />
          </div>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group absolute inset-x-3 bottom-3 z-[500] flex items-center justify-between gap-4 rounded-3xl bg-ink/80 p-4 pl-5 text-paper backdrop-blur-xl transition-colors hover:bg-ink sm:inset-x-auto sm:left-4 sm:bottom-4 sm:max-w-[360px]"
          >
            <span>
              <span className="block text-[12.5px] text-paper/60">
                {contact.addressLabel}
              </span>
              <span className="block text-[15px] font-medium leading-snug">
                {contact.location}
              </span>
              <span className="mt-1 block text-[12.5px] text-lime">
                {contact.directions}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-45"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};
