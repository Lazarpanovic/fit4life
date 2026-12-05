import { HubPage, HubPageMeta } from "../components/hub/page-ui";
import { HubLink } from "../components/hub/hub-ui";
import { useTranslation } from "../i18n/use-translation";
export default function ServerErrorPage() {
  const { t } = useTranslation();
  return (
    <>
      <HubPageMeta
        title="500 | Fit4Life Hub"
        description={t.ui.unavailable}
        path="/500"
        noindex
      />
      <HubPage>
        <div className="px-2 pt-2 sm:px-3 sm:pt-3">
          <div className="relative isolate flex min-h-[80svh] flex-col items-center justify-center overflow-hidden rounded-panel bg-forest px-6 pb-16 pt-36 text-center text-paper">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_100%,rgb(116_221_39/0.3),transparent_70%)]"
            />
            <p className="text-brand animate-pop text-[clamp(96px,18vw,240px)] font-semibold leading-[0.8] tracking-[-0.08em]">
              500
            </p>
            <h1 className="display mt-8 max-w-[18ch] animate-fade text-[clamp(24px,2.8vw,36px)] [animation-delay:120ms]">
              {t.ui.unavailable}
            </h1>
            <div className="mt-10 animate-fade [animation-delay:220ms]">
              <HubLink href="/" variant="brand">
                {t.ui.backHome}
              </HubLink>
            </div>
          </div>
        </div>
      </HubPage>
    </>
  );
}
