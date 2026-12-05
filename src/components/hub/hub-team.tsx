import Image from "next/image";
import { useId, useState } from "react";
import { newTrainers, ProgramCategoryKey } from "../../data/data";
import { useTranslation } from "../../i18n/use-translation";
import { HubButton } from "./hub-ui";
import { trainerTone, useTrainerDialog } from "./trainer-dialog";

/**
 * The team as panels that open. On wide screens the hovered or chosen panel
 * widens and tells its story while the others narrow to a portrait; on phones
 * the panels stack and the chosen one unfolds. Every portrait sits in the
 * same box, so every trainer is drawn at the same scale.
 */
export const HubTeam = () => {
  const { t } = useTranslation();
  const { openTrainer } = useTrainerDialog();
  const [active, setActive] = useState(0);
  const baseId = useId();

  return (
    <ul
      className="flex flex-col gap-2 lg:h-[min(560px,74svh)] lg:min-h-[480px] lg:flex-row lg:gap-3"
      data-reveal
    >
      {newTrainers.map((trainer, index) => {
        const copy = t.trainersPage.trainers[trainer.key];
        const open = index === active;
        const dark = trainer.id % 2 === 1;
        const panelId = `${baseId}-${trainer.id}`;
        return (
          <li
            key={trainer.id}
            onMouseEnter={() => setActive(index)}
            className={`relative isolate overflow-hidden rounded-panel transition-[flex-grow,height] duration-700 ease-[var(--ease-out-expo)] lg:h-auto lg:basis-0 ${trainerTone(trainer.id)} ${dark ? "text-paper" : "text-ink"} ${open ? "h-[480px] lg:grow-[3.4]" : "h-[84px] lg:grow"}`}
          >
            {/* Portrait: one box for everyone, so the scale matches. */}
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 top-4 h-[300px] transition-[left,opacity,transform] duration-700 ease-[var(--ease-out-expo)] lg:inset-x-auto lg:top-auto lg:bottom-0 lg:h-[94%] lg:w-[460px] lg:-translate-x-1/2 lg:opacity-100 ${open ? "opacity-100 lg:left-[70%]" : "translate-y-8 opacity-0 lg:left-1/2 lg:translate-y-0"}`}
            >
              <Image
                src={trainer.imageSrc}
                alt=""
                fill
                sizes="(max-width: 767px) 90vw, 460px"
                className={`object-contain object-bottom transition-transform duration-700 ease-[var(--ease-out-expo)] ${open ? "lg:scale-100" : "lg:scale-[0.94]"}`}
              />
            </div>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${dark ? "bg-[linear-gradient(180deg,transparent_45%,rgb(8_20_13/0.8)_100%)]" : "bg-[linear-gradient(180deg,transparent_45%,rgb(251_249_244/0.92)_100%)]"} ${open ? "opacity-100" : "opacity-0 lg:opacity-100"}`}
            />

            {/* Closed: a button that opens the panel. */}
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={`absolute inset-0 z-10 flex items-center gap-3 px-4 text-left transition-opacity duration-500 lg:items-end lg:p-4 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}
            >
              <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-white/20 lg:hidden">
                <Image
                  src={trainer.imageSrc}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover object-top"
                />
              </span>
              <span className="min-w-0 flex-1 lg:rounded-2xl lg:bg-paper lg:p-3 lg:text-ink">
                <span className="block truncate text-[15px] font-semibold tracking-[-0.02em]">
                  {copy.name}
                </span>
                <span className="block truncate text-[12.5px] opacity-65">
                  {copy.specialty}
                </span>
              </span>
              <span className="text-[12px] font-medium tabular-nums opacity-55 lg:hidden">
                0{index + 1}
              </span>
            </button>

            {/* Open: the trainer's story. */}
            <div
              id={panelId}
              className={`absolute inset-x-0 bottom-0 z-20 flex flex-col p-5 transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] sm:p-6 lg:inset-y-0 lg:right-auto lg:w-[48%] lg:justify-end lg:p-8 ${open ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-4 opacity-0"}`}
              aria-hidden={!open}
            >
              <span className="text-[12px] font-medium tabular-nums opacity-55">
                0{index + 1} / 0{newTrainers.length}
              </span>
              <h3 className="display mt-2 text-[clamp(24px,2.6vw,36px)]">
                {copy.name}
              </h3>
              <p className="mt-1 text-[14px] opacity-70">{copy.specialty}</p>
              <p className="mt-4 hidden max-w-[34ch] text-[14px] leading-relaxed opacity-80 lg:line-clamp-4">
                {copy.description}
              </p>
              <ul
                className="mt-4 flex flex-wrap gap-1.5"
                aria-label={t.ui.trainerAreas}
              >
                {trainer.categories.map((category) => (
                  <li
                    key={category.id}
                    className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${dark ? "bg-white/12" : "bg-ink/8"}`}
                  >
                    {
                      t.programsPage.categories[
                        category.key as ProgramCategoryKey
                      ]
                    }
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <HubButton
                  variant={dark ? "light" : "dark"}
                  compact
                  tabIndex={open ? 0 : -1}
                  aria-haspopup="dialog"
                  onClick={(event) => openTrainer(trainer, event.currentTarget)}
                >
                  {t.ui.moreAboutTrainer}
                </HubButton>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
