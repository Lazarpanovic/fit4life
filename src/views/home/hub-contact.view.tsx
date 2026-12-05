import dynamic from "next/dynamic";
import { useTranslation } from "../../i18n/use-translation";
import { Accent, Chip, HubLink } from "../../components/hub/hub-ui";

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

const HubMap = dynamic(() => import("../../components/contact/map-desktop"), {
  ssr: false,
  loading: MapLoading,
});

export const contactIcons = {
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone:
    "M6.5 3h3l1.5 5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 5 1.5v3a2 2 0 0 1-2 2A17 17 0 0 1 4.5 5a2 2 0 0 1 2-2Z",
};

export const ContactIcon = ({ d }: { d: string }) => (
  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-lime">
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  </span>
);

export const phoneHref = (phone: string) =>
  `tel:${phone.replace(/[^+\d]/g, "").replace(/^0/, "+381")}`;

/** The last stop on Home: where the hub is, and how to reach it. */
export const HubContactView = () => {
  const { t } = useTranslation();
  const contact = t.contactSection;
  const row =
    "flex items-center gap-4 border-t border-white/10 py-4 text-[16px] transition-colors";
  return (
    <section
      id="contact"
      className="px-2 py-2 sm:px-3"
      aria-labelledby="hub-contact-title"
    >
      <div
        className="grid gap-2 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
        data-reveal
        data-stagger
      >
        <div className="flex flex-col rounded-panel bg-forest p-7 text-paper sm:p-12">
          <Chip tone="dark">{t.hubHome.contactLabel}</Chip>
          <h2
            id="hub-contact-title"
            className="display mt-6 max-w-[14ch] text-[clamp(28px,3.4vw,46px)]"
          >
            <Accent text={contact.title} />
          </h2>
          <p className="mt-6 max-w-[46ch] text-[15.5px] leading-relaxed text-paper/70">
            {contact.description}
          </p>
          <address className="mt-10 not-italic">
            <p className={row}>
              <ContactIcon d={contactIcons.pin} />
              {contact.location}
            </p>
            <a
              href={`mailto:${contact.email}`}
              className={`${row} hover:text-lime`}
            >
              <ContactIcon d={contactIcons.mail} />
              {contact.email}
            </a>
            <a
              href={phoneHref(contact.phone)}
              className={`${row} border-b hover:text-lime`}
            >
              <ContactIcon d={contactIcons.phone} />
              {contact.phone}
            </a>
          </address>
          <div className="mt-10">
            <HubLink href="/contact" variant="brand">
              {contact.formTitle}
            </HubLink>
          </div>
        </div>
        <div
          className="relative min-h-[420px] overflow-hidden rounded-panel bg-sand-2"
          role="region"
          aria-label={contact.location}
        >
          <div className="absolute inset-0">
            <HubMap dragging={false} />
          </div>
        </div>
      </div>
    </section>
  );
};
