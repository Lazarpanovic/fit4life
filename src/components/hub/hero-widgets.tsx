import Image from "next/image";
import Link from "next/link";
import { CSSProperties, useState } from "react";
import { newTrainers } from "../../data/data";
import { useTranslation } from "../../i18n/use-translation";
import { useReducedMotion } from "../../hooks/use-reduced-motion";
import { trainerTone, useTrainerDialog } from "./trainer-dialog";

export type Pillar = { icon: string; name: string; message: string };

const iconStyle = (name: string) =>
  ({ "--icon": `url(/assets/fit4life/${name}.svg)` }) as CSSProperties;

const DWELL = 4200;

/* The climb: each pillar stands a little taller than the one before. */
const heights = ["40%", "55%", "70%", "85%", "100%"];

/* Where the card's glow sits for each pillar. */
const glows = ["0% 0%", "100% 0%", "100% 100%", "0% 100%", "50% 0%"];

/**
 * The five pillars in one compact card. On the right, five columns stand
 * side by side, each taller than the last, like the climb from Health to
 * Testing; the column in focus fills from the ground up while, on the left,
 * the pillar's icon pops in and its name rolls in letter by letter. When the
 * column is full the next one takes over. Hovering holds it, a column can be
 * picked directly, and the name leads to the concept. Without motion, it waits.
 * The caller positions it (and must give it a position: absolute or relative).
 */
export const PillarTicker = ({
  pillars,
  label,
  className = "",
}: {
  pillars: Pillar[];
  label: string;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const pillar = pillars[active];

  return (
    <div
      className={`isolate overflow-hidden rounded-3xl bg-[rgb(10_28_18/0.72)] p-4 text-paper shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)] ring-1 ring-inset ring-white/12 sm:p-5 ${className}`}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {/* A glow that wanders to a new corner with every pillar. */}
      <div
        aria-hidden="true"
        className="absolute -inset-1/2 -z-10 transition-[background-position] duration-[1200ms] ease-[var(--ease-out-expo)]"
        style={{
          background:
            "radial-gradient(closest-side, rgb(116 221 39 / 0.28), transparent)",
          backgroundSize: "60% 60%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: glows[active],
        }}
      />
      {/* The pillar's mark, large and faint, behind everything. */}
      <span
        key={`mark-${active}`}
        aria-hidden="true"
        className="icon-mask absolute -right-6 -top-8 -z-10 block size-36 animate-[mark-in_1.2s_var(--ease-out-expo)_both] text-white/[0.06]"
        style={iconStyle(pillar.icon)}
      />

      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-5">
        <Link href="#concept" className="group/name min-w-0">
          <span className="flex items-center gap-3">
            <span
              key={`icon-${active}`}
              aria-hidden="true"
              className="grid size-10 shrink-0 animate-pop place-items-center rounded-xl bg-lime text-ink"
            >
              <span
                className="icon-mask block size-5"
                style={iconStyle(pillar.icon)}
              />
            </span>
            <span className="text-[11.5px] font-medium leading-tight text-paper/60">
              {label}
              <span className="block tabular-nums text-paper">
                0{active + 1}{" "}
                <span className="text-paper/40">/ 0{pillars.length}</span>
              </span>
            </span>
          </span>
          <span
            aria-live="polite"
            className="mt-4 flex items-center gap-2 text-[26px] font-semibold leading-none tracking-[-0.04em] sm:text-[30px]"
          >
            <span key={active} className="flex overflow-hidden pb-[0.1em]">
              {pillar.name.split("").map((letter, index) => (
                <span
                  key={index}
                  className="inline-block animate-rise"
                  style={{ animationDelay: `${index * 28}ms` }}
                >
                  {letter}
                </span>
              ))}
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="-translate-x-1 text-lime opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] group-hover/name:translate-x-0 group-hover/name:opacity-100"
            >
              <path
                d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span
            key={`m-${active}`}
            className="mt-1 block animate-fade text-[13.5px] text-paper/70 [animation-delay:220ms]"
          >
            {pillar.message}
          </span>
        </Link>

        <ul
          role="group"
          aria-label={label}
          className="flex h-[84px] items-end gap-1 sm:h-[96px]"
        >
          {pillars.map((item, index) => {
            const on = index === active;
            return (
              <li key={item.name} className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={on}
                  aria-label={`${item.name} — ${item.message}`}
                  className="group/bar flex h-full w-4 items-end justify-center sm:w-[18px]"
                >
                  <span
                    className="pillar-rise relative block w-full overflow-hidden rounded-[5px] bg-white/12 transition-colors duration-300 group-hover/bar:bg-white/25"
                    style={
                      { height: heights[index], "--i": index } as CSSProperties
                    }
                  >
                    <span
                      key={on ? `run-${active}` : "still"}
                      className={`absolute inset-0 origin-bottom ${on ? "bg-lime" : "bg-paper/80"}`}
                      style={
                        on
                          ? {
                              animation: reduced
                                ? undefined
                                : `grow-y ${DWELL}ms linear both`,
                              animationPlayState:
                                held || reduced ? "paused" : "running",
                            }
                          : {
                              transform: `scaleY(${index < active ? 1 : 0})`,
                              transition: "transform 0.6s var(--ease-out-expo)",
                            }
                      }
                      onAnimationEnd={
                        on
                          ? () =>
                              setActive((value) => (value + 1) % pillars.length)
                          : undefined
                      }
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

/**
 * The team as a row of faces. On hover the faces spread apart and name
 * themselves; each face opens that trainer's bio.
 */
export const TeamStack = ({ label }: { label: string }) => {
  const { t } = useTranslation();
  const { openTrainer } = useTrainerDialog();
  return (
    <div className="group/team flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/10 py-1.5 pl-1.5 pr-4 backdrop-blur-md sm:pr-5">
      <ul className="flex">
        {newTrainers.map((trainer, index) => {
          const name = t.trainersPage.trainers[trainer.key].name;
          return (
            <li
              key={trainer.id}
              className="relative -ml-3 transition-[margin] duration-500 ease-[var(--ease-out-expo)] first:ml-0 group-hover/team:ml-1 group-hover/team:first:ml-0"
              style={{ zIndex: 10 - index }}
            >
              <button
                type="button"
                onClick={(event) => openTrainer(trainer, event.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`${t.ui.moreAboutTrainer}: ${name}`}
                className={`peer relative block size-10 overflow-hidden rounded-full border-2 border-forest transition-transform duration-300 hover:-translate-y-1 hover:scale-110 ${trainerTone(trainer.id)}`}
              >
                <Image
                  src={trainer.imageSrc}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover object-top"
                />
              </button>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-paper px-2.5 py-1 text-[11.5px] font-medium text-ink opacity-0 transition duration-300 peer-hover:translate-y-0 peer-hover:opacity-100 peer-focus-visible:translate-y-0 peer-focus-visible:opacity-100"
              >
                {name.split(" ")[0]}
              </span>
            </li>
          );
        })}
      </ul>
      <Link
        href="/trainers"
        className="text-[13px] font-medium leading-tight transition-colors hover:text-lime"
      >
        {label}
      </Link>
    </div>
  );
};
