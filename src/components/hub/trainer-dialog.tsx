import Image from "next/image";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/router";
import { newTrainers, ProgramCategoryKey } from "../../data/data";
import { useTranslation } from "../../i18n/use-translation";
import { HubLink } from "./hub-ui";

type Trainer = (typeof newTrainers)[number];
const TrainerDialogContext = createContext<{
  openTrainer: (trainer: Trainer, trigger: HTMLButtonElement) => void;
} | null>(null);

/** Card backgrounds, cycled by trainer id so a person keeps one colour everywhere. */
export const trainerTone = (id: number) =>
  ["bg-forest-2", "bg-mint", "bg-moss", "bg-sand-2"][(id - 1) % 4];

/**
 * One shared dialog for Home and the trainer catalog. The native modal dialog
 * owns focus trapping, Escape and inertness of the page behind it.
 */
export const TrainerDialogProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [selected, setSelected] = useState<Trainer | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const descriptionId = useId();
  const titleId = useId();
  const { t, locale } = useTranslation();
  const router = useRouter();

  useEffect(() => {
    if (dialog.current?.open) dialog.current.close();
  }, [router.asPath, locale]);

  const copy = selected ? t.trainersPage.trainers[selected.key] : null;
  const close = () => dialog.current?.close();

  return (
    <TrainerDialogContext.Provider
      value={{
        openTrainer: (trainer, button) => {
          trigger.current = button;
          setSelected(trainer);
          dialog.current?.showModal();
        },
      }}
    >
      {children}
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClose={() => {
          if (trigger.current?.isConnected)
            trigger.current.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto w-[min(880px,calc(100%-24px))] max-w-none overflow-hidden rounded-panel bg-paper p-0 text-ink opacity-100 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] transition-[opacity,transform,display,overlay] transition-discrete duration-400 ease-[var(--ease-out-expo)] starting:open:translate-y-6 starting:open:opacity-0 [&:not([open])]:translate-y-6 [&:not([open])]:opacity-0"
      >
        {selected && copy && (
          <div className="grid max-h-[calc(100dvh-24px)] overflow-y-auto sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div
              className={`relative min-h-[300px] overflow-hidden ${trainerTone(selected.id)}`}
            >
              <Image
                src={selected.imageSrc}
                alt={copy.name}
                fill
                sizes="(max-width: 639px) 100vw, 400px"
                className="object-contain object-bottom"
              />
            </div>
            <div className="flex flex-col gap-5 p-7 sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="inline-flex rounded-full bg-sand px-3.5 py-1.5 text-[13px] font-medium">
                  {copy.specialty}
                </p>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t.ui.closeTrainerBio}
                  className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform hover:rotate-90"
                  autoFocus
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 5l14 14M19 5L5 19"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <h2 id={titleId} className="display text-[clamp(28px,3vw,38px)]">
                {copy.name}
              </h2>
              <p
                id={descriptionId}
                className="text-[16px] leading-relaxed text-ink-soft"
              >
                {copy.description}
              </p>
              <ul
                className="flex flex-wrap gap-2"
                aria-label={t.ui.trainerAreas}
              >
                {selected.categories.map((category) => (
                  <li
                    key={category.id}
                    className="rounded-full border border-ink/12 px-3.5 py-1.5 text-sm"
                  >
                    {
                      t.programsPage.categories[
                        category.key as ProgramCategoryKey
                      ]
                    }
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <HubLink href="/contact" variant="brand" onClick={close}>
                  {t.nav.cta}
                </HubLink>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </TrainerDialogContext.Provider>
  );
};

export const useTrainerDialog = () => {
  const context = useContext(TrainerDialogContext);
  if (!context) throw new Error("Trainer cards require TrainerDialogProvider");
  return context;
};
