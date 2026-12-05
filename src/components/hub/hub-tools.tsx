import { KeyboardEvent, ReactNode, useId, useRef, useState } from "react";
import { useTranslation } from "../../i18n/use-translation";
import { HubLink } from "./hub-ui";

type Tool = "calories" | "strength" | "heart" | "longevity";
const tools: Tool[] = ["calories", "strength", "heart", "longevity"];

/** Parses "72", "72.5" and the Serbian "72,5"; anything outside the range is empty. */
const read = (value: string, min: number, max: number) => {
  const number = Number(value.replace(",", "."));
  return value.trim() !== "" &&
    Number.isFinite(number) &&
    number >= min &&
    number <= max
    ? number
    : null;
};

/* ---------- Controls ---------- */

const Field = ({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
}) => {
  const id = useId();
  return (
    <div className="relative min-w-0 flex-1 rounded-2xl bg-sand px-4 pb-2.5 pt-3 transition-shadow focus-within:shadow-[inset_0_0_0_2px_var(--color-leaf)]">
      <label
        htmlFor={id}
        className="block truncate text-[12.5px] font-medium text-ink-soft"
      >
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-0.5 w-full bg-transparent text-[24px] font-semibold tracking-[-0.03em] text-ink outline-none"
      />
      {suffix && (
        <span
          className="absolute bottom-3.5 right-4 text-[13px] text-ink-soft"
          aria-hidden="true"
        >
          {suffix}
        </span>
      )}
    </div>
  );
};

const Segmented = ({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: number;
  onChange: (index: number) => void;
}) => (
  <fieldset className="min-w-0">
    <legend className="mb-1.5 text-[12.5px] font-medium text-ink-soft">
      {label}
    </legend>
    <div className="flex flex-wrap gap-1 rounded-2xl bg-sand p-1">
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === index}
          onClick={() => onChange(index)}
          className={`min-h-9 flex-1 whitespace-nowrap rounded-xl px-3 text-[13px] font-medium transition-colors duration-300 ${value === index ? "bg-ink text-paper" : "text-ink-soft hover:bg-paper hover:text-ink"}`}
        >
          {option}
        </button>
      ))}
    </div>
  </fieldset>
);

const Slider = ({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  display: string;
}) => {
  const id = useId();
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[13px] font-medium text-ink-soft">
          {label}
        </label>
        <output
          htmlFor={id}
          className="text-[15px] font-semibold tabular-nums tracking-[-0.02em]"
        >
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="hub-range mt-2 w-full"
        style={{ "--fill": `${fill}%` } as React.CSSProperties}
      />
    </div>
  );
};

/** The dark card every tool answers in. */
const Result = ({ children }: { children: ReactNode }) => (
  <div
    className="relative isolate overflow-hidden rounded-3xl bg-forest p-5 text-paper sm:p-6"
    aria-live="polite"
  >
    <div
      aria-hidden="true"
      className="absolute -right-20 -top-20 -z-10 size-64 rounded-full bg-[radial-gradient(circle,rgb(116_221_39/0.25),transparent_65%)]"
    />
    {children}
  </div>
);

const Empty = ({ children }: { children: ReactNode }) => (
  <p className="grid min-h-40 place-items-center rounded-3xl bg-sand p-6 text-center text-[14px] text-ink-soft">
    {children}
  </p>
);

const Big = ({ value, unit }: { value: string; unit: string }) => (
  <p className="flex items-baseline gap-2">
    <strong className="display text-[clamp(44px,5vw,64px)] leading-none tabular-nums text-lime">
      {value}
    </strong>
    <span className="text-[15px] font-medium text-paper/60">{unit}</span>
  </p>
);

/* ---------- Calories and macros (Mifflin–St Jeor) ---------- */

const activityFactor = [1.2, 1.375, 1.55, 1.725, 1.9];
const goalFactor = [0.8, 1, 1.1];
const proteinPerKg = [2, 1.6, 1.8];
const macroColor = ["#caef45", "#74dd27", "#16aa33"];

const Calories = ({ format }: { format: (n: number) => string }) => {
  const { t } = useTranslation();
  const copy = t.tools.calories;
  const [sex, setSex] = useState(0);
  const [age, setAge] = useState("30");
  const [height, setHeight] = useState("178");
  const [weight, setWeight] = useState("76");
  const [activity, setActivity] = useState(2);
  const [goal, setGoal] = useState(1);
  const a = read(age, 14, 100);
  const h = read(height, 120, 230);
  const w = read(weight, 35, 250);
  let body: ReactNode = <Empty>{copy.empty}</Empty>;
  if (a && h && w) {
    const bmr = 10 * w + 6.25 * h - 5 * a + (sex === 0 ? 5 : -161);
    const kcal =
      Math.round((bmr * activityFactor[activity] * goalFactor[goal]) / 10) * 10;
    const protein = Math.round(w * proteinPerKg[goal]);
    const fat = Math.round(Math.max(w * 0.8, (kcal * 0.25) / 9));
    const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
    const macros = [
      { name: copy.protein, grams: protein, kcal: protein * 4 },
      { name: copy.carbs, grams: carbs, kcal: carbs * 4 },
      { name: copy.fat, grams: fat, kcal: fat * 9 },
    ];
    const total = macros.reduce((sum, macro) => sum + macro.kcal, 0) || 1;
    const r = 42;
    const c = 2 * Math.PI * r;
    let offset = 0;
    body = (
      <Result>
        <p className="text-[13px] font-medium text-paper/60">{copy.result}</p>
        <div className="mt-2 flex items-center justify-between gap-4">
          <div>
            <Big value={format(kcal)} unit={copy.kcal} />
            <p className="mt-2 text-[13px] text-paper/55">
              {copy.bmr}: {format(Math.round(bmr))} {copy.kcal}
            </p>
          </div>
          <svg
            viewBox="0 0 100 100"
            className="size-24 shrink-0 -rotate-90 sm:size-28"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke="rgb(255 255 255 / 0.1)"
              strokeWidth="12"
            />
            {macros.map((macro, index) => {
              const length = (macro.kcal / total) * c;
              const circle = (
                <circle
                  key={macro.name}
                  cx="50"
                  cy="50"
                  r={r}
                  fill="none"
                  stroke={macroColor[index]}
                  strokeWidth="12"
                  strokeDasharray={`${Math.max(0, length - 2)} ${c}`}
                  strokeDashoffset={-offset}
                  className="transition-[stroke-dasharray,stroke-dashoffset] duration-700 ease-[var(--ease-out-expo)]"
                />
              );
              offset += length;
              return circle;
            })}
          </svg>
        </div>
        <ul className="mt-5 grid grid-cols-3 gap-2">
          {macros.map((macro, index) => (
            <li key={macro.name} className="rounded-2xl bg-white/8 p-3">
              <span className="flex items-center gap-1.5 text-[12px] text-paper/60">
                <i
                  className="block size-2 rounded-full"
                  style={{ background: macroColor[index] }}
                />
                {macro.name}
              </span>
              <strong className="mt-1 block text-[20px] font-semibold tabular-nums tracking-[-0.03em]">
                {macro.grams}
                <small className="ml-0.5 text-[12px] font-medium text-paper/55">
                  {copy.grams}
                </small>
              </strong>
              <span className="text-[11.5px] tabular-nums text-paper/45">
                {Math.round((macro.kcal / total) * 100)}%
              </span>
            </li>
          ))}
        </ul>
      </Result>
    );
  }
  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-6">
      <div className="flex flex-col gap-3">
        <Segmented
          label={copy.sex}
          options={[copy.male, copy.female]}
          value={sex}
          onChange={setSex}
        />
        <div className="flex gap-2">
          <Field label={copy.age} value={age} onChange={setAge} />
          <Field label={copy.height} value={height} onChange={setHeight} />
          <Field label={copy.weight} value={weight} onChange={setWeight} />
        </div>
        <Slider
          label={copy.activity}
          min={0}
          max={4}
          step={1}
          value={activity}
          onChange={setActivity}
          display={copy.activities[activity]}
        />
        <Segmented
          label={copy.goal}
          options={copy.goals}
          value={goal}
          onChange={setGoal}
        />
      </div>
      {body}
    </div>
  );
};

/* ---------- One-rep max (Epley) and working loads ---------- */

const loadTable = [
  { pct: 95, reps: 2, goal: "strength" },
  { pct: 90, reps: 4, goal: "strength" },
  { pct: 85, reps: 6, goal: "strength" },
  { pct: 80, reps: 8, goal: "hypertrophy" },
  { pct: 75, reps: 10, goal: "hypertrophy" },
  { pct: 70, reps: 12, goal: "hypertrophy" },
  { pct: 65, reps: 15, goal: "endurance" },
  { pct: 60, reps: 20, goal: "endurance" },
] as const;
const goalColor = {
  strength: "bg-forest",
  hypertrophy: "bg-leaf",
  endurance: "bg-grass",
};

const Strength = ({ format }: { format: (n: number) => string }) => {
  const { t } = useTranslation();
  const copy = t.tools.strength;
  const [weight, setWeight] = useState("80");
  const [reps, setReps] = useState(5);
  const w = read(weight, 1, 500);
  const max = w ? (reps === 1 ? w : w * (1 + reps / 30)) : null;
  const round = (kg: number) => Math.round(kg / 2.5) * 2.5;
  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-6">
      <div className="flex flex-col gap-4">
        <Field
          label={copy.weight}
          value={weight}
          onChange={setWeight}
          suffix={copy.kg}
        />
        <Slider
          label={copy.reps}
          min={1}
          max={12}
          step={1}
          value={reps}
          onChange={setReps}
          display={`${reps}`}
        />
        {max !== null && (
          <Result>
            <p className="text-[13px] font-medium text-paper/60">
              {copy.result}
            </p>
            <div className="mt-2">
              <Big value={format(round(max))} unit={copy.kg} />
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-paper/65">
              {(["strength", "hypertrophy", "endurance"] as const).map(
                (goal) => (
                  <li key={goal} className="flex items-center gap-1.5">
                    <i
                      className={`block size-2 rounded-full ${goal === "strength" ? "bg-lime" : goalColor[goal]}`}
                    />
                    {copy.goals[goal]}
                  </li>
                ),
              )}
            </ul>
          </Result>
        )}
      </div>
      {max === null ? (
        <Empty>{copy.empty}</Empty>
      ) : (
        <div>
          <p className="mb-2 text-[13px] font-medium text-ink-soft">
            {copy.table}
          </p>
          <ol className="flex flex-col gap-1">
            {loadTable.map((row, index) => (
              <li
                key={row.pct}
                className="grid grid-cols-[44px_minmax(0,1fr)_64px] items-center gap-3 text-[13px]"
              >
                <span className="font-medium tabular-nums text-ink-soft">
                  {row.pct}%
                </span>
                <span className="relative h-8 overflow-hidden rounded-xl bg-sand">
                  <span
                    key={`${row.pct}-${Math.round(max)}`}
                    className={`absolute inset-y-0 left-0 origin-left rounded-xl ${goalColor[row.goal]}`}
                    style={{
                      width: `${row.pct}%`,
                      animation: `grow 0.8s var(--ease-out-expo) ${index * 40}ms both`,
                    }}
                  />
                  <span
                    className={`absolute inset-y-0 left-3 flex items-center text-[12px] font-medium ${row.goal === "endurance" ? "text-ink" : "text-paper"}`}
                  >
                    {row.reps} {copy.repsShort}
                  </span>
                </span>
                <strong className="text-right font-semibold tabular-nums">
                  {format(round((max * row.pct) / 100))} {copy.kg}
                </strong>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

/* ---------- Heart-rate zones (Tanaka max, Karvonen with resting pulse) ---------- */

const zoneColor = [
  "bg-[#9cc7e8]",
  "bg-grass",
  "bg-leaf",
  "bg-[#f2b441]",
  "bg-[#e8684a]",
];

const Heart = () => {
  const { t } = useTranslation();
  const copy = t.tools.heart;
  const [age, setAge] = useState("30");
  const [rest, setRest] = useState("");
  const a = read(age, 10, 100);
  const r = read(rest, 30, 110);
  const max = a ? Math.round(208 - 0.7 * a) : null;
  const at = (pct: number) =>
    max === null ? 0 : Math.round(r ? r + (max - r) * pct : max * pct);
  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex gap-2">
          <Field label={copy.age} value={age} onChange={setAge} />
          <Field
            label={copy.rest}
            value={rest}
            onChange={setRest}
            suffix={copy.bpm}
          />
        </div>
        {max !== null && (
          <Result>
            <p className="text-[13px] font-medium text-paper/60">{copy.max}</p>
            <div className="mt-2 flex items-center gap-4">
              <Big value={`${max}`} unit={copy.bpm} />
              <svg
                viewBox="0 0 24 24"
                className="size-9 animate-[beat_1s_ease-in-out_infinite] text-lime"
                aria-hidden="true"
                style={{ animationDuration: `${60 / Math.max(60, r ?? 70)}s` }}
              >
                <path
                  fill="currentColor"
                  d="M12 21s-7.5-4.6-9.6-9.3C.8 8 3 4 6.8 4c2 0 3.6 1.1 5.2 3 1.6-1.9 3.2-3 5.2-3C21 4 23.2 8 21.6 11.7 19.5 16.4 12 21 12 21Z"
                />
              </svg>
            </div>
            <p className="mt-3 text-[12.5px] text-paper/55">
              {r ? copy.methodKarvonen : copy.methodAge}
            </p>
          </Result>
        )}
      </div>
      {max === null ? (
        <Empty>{copy.empty}</Empty>
      ) : (
        <ol className="flex flex-col gap-1.5">
          {copy.zones.map((zone, index) => {
            const low = at(0.5 + index * 0.1);
            const high = at(0.6 + index * 0.1);
            return (
              <li
                key={zone.name}
                className="group grid grid-cols-[10px_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-sand px-4 py-3 transition-colors hover:bg-mint"
              >
                <i
                  className={`block h-8 w-2.5 origin-bottom rounded-full ${zoneColor[index]}`}
                  style={{
                    animation: `grow-y 0.7s var(--ease-out-expo) ${index * 60}ms both`,
                  }}
                />
                <span className="min-w-0">
                  <strong className="block text-[14px] font-semibold tracking-[-0.01em]">
                    {copy.zone} {index + 1} · {zone.name}
                  </strong>
                  <span className="block truncate text-[12.5px] text-ink-soft">
                    {zone.note}
                  </span>
                </span>
                <span className="text-right text-[14px] font-semibold tabular-nums">
                  {low}–{high}
                  <small className="block text-[11px] font-medium text-ink-soft">
                    {50 + index * 10}–{60 + index * 10}%
                  </small>
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
};

/* ---------- Longevity score: six habits with the strongest evidence ---------- */

type Habit = "sleep" | "steps" | "strength" | "cardio" | "stress" | "food";
const habitWeight: Record<Habit, number> = {
  sleep: 0.2,
  steps: 0.15,
  strength: 0.2,
  cardio: 0.2,
  stress: 0.1,
  food: 0.15,
};

const Longevity = ({ format }: { format: (n: number) => string }) => {
  const { t } = useTranslation();
  const copy = t.tools.longevity;
  const [sleep, setSleep] = useState(7);
  const [steps, setSteps] = useState(6000);
  const [strength, setStrength] = useState(1);
  const [cardio, setCardio] = useState(90);
  const [stress, setStress] = useState(1);
  const [food, setFood] = useState(1);

  const scores: Record<Habit, number> = {
    sleep:
      sleep >= 7 && sleep <= 9
        ? 100
        : Math.max(0, 100 - Math.abs(sleep - (sleep < 7 ? 7 : 9)) * 35),
    steps: Math.min(steps / 8000, 1) * 100,
    strength: [0, 55, 100, 100, 100, 100][strength],
    cardio: Math.min(cardio / 150, 1) * 100,
    stress: [100, 60, 25][stress],
    food: [25, 60, 100][food],
  };
  const habits = Object.keys(scores) as Habit[];
  const total = Math.round(
    habits.reduce((sum, habit) => sum + scores[habit] * habitWeight[habit], 0),
  );
  const focus = [...habits]
    .sort((a, b) => scores[a] - scores[b])
    .filter((habit) => scores[habit] < 100)
    .slice(0, 2);
  const level = total < 50 ? 0 : total < 80 ? 1 : 2;
  const r = 44;
  const c = 2 * Math.PI * r;

  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-6">
      <div className="flex flex-col gap-4">
        <p className="text-[14px] leading-relaxed text-ink-soft">
          {copy.intro}
        </p>
        <Slider
          label={copy.questions.sleep}
          min={4}
          max={10}
          step={0.5}
          value={sleep}
          onChange={setSleep}
          display={`${sleep} h`}
        />
        <Slider
          label={copy.questions.steps}
          min={1000}
          max={16000}
          step={500}
          value={steps}
          onChange={setSteps}
          display={format(steps)}
        />
        <Slider
          label={copy.questions.strength}
          min={0}
          max={5}
          step={1}
          value={strength}
          onChange={setStrength}
          display={`${strength}×`}
        />
        <Slider
          label={copy.questions.cardio}
          min={0}
          max={360}
          step={10}
          value={cardio}
          onChange={setCardio}
          display={`${cardio} min`}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Segmented
            label={copy.questions.stress}
            options={copy.stressLevels}
            value={stress}
            onChange={setStress}
          />
          <Segmented
            label={copy.questions.food}
            options={copy.foodLevels}
            value={food}
            onChange={setFood}
          />
        </div>
      </div>
      <Result>
        <div className="flex items-center gap-5">
          <div className="relative size-32 shrink-0">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke="rgb(255 255 255 / 0.1)"
                strokeWidth="9"
              />
              <circle
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke="url(#longevity-ramp)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - total / 100)}
                className="transition-[stroke-dashoffset] duration-700 ease-[var(--ease-out-expo)]"
              />
              <defs>
                <linearGradient id="longevity-ramp" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#16aa33" />
                  <stop offset="0.5" stopColor="#74dd27" />
                  <stop offset="1" stopColor="#caef45" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute inset-0 grid place-items-center text-center">
              <span>
                <strong className="display block text-[38px] leading-none tabular-nums">
                  {total}
                </strong>
                <small className="text-[11px] text-paper/55">{copy.out}</small>
              </span>
            </span>
          </div>
          <div>
            <p className="text-[13px] font-medium text-paper/60">
              {copy.result}
            </p>
            <p className="mt-1 text-[19px] font-semibold leading-tight tracking-[-0.02em]">
              {copy.levels[level]}
            </p>
          </div>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
          {habits.map((habit) => (
            <li key={habit}>
              <span className="flex justify-between text-[11.5px] text-paper/60">
                {copy.short[habit]}
                <span className="tabular-nums">
                  {Math.round(scores[habit])}
                </span>
              </span>
              <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-white/10">
                <span
                  className="block h-full origin-left rounded-full bg-lime transition-transform duration-700 ease-[var(--ease-out-expo)]"
                  style={{ transform: `scaleX(${scores[habit] / 100})` }}
                />
              </span>
            </li>
          ))}
        </ul>
        {focus.length > 0 && (
          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-[12.5px] font-medium text-lime">{copy.focus}</p>
            <ul className="mt-2 flex flex-col gap-1.5 text-[13.5px] leading-snug text-paper/80">
              {focus.map((habit) => (
                <li key={habit} className="flex gap-2">
                  <span aria-hidden="true" className="text-lime">
                    →
                  </span>
                  {copy.tips[habit]}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-5">
          <HubLink href="/contact" variant="brand" compact>
            {copy.cta}
          </HubLink>
        </div>
      </Result>
    </div>
  );
};

/* ---------- The tool switcher ---------- */

const toolIcon: Record<Tool, string> = {
  calories:
    "M12 3c2 3 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3 0-5.5 1-8.5Z",
  strength: "M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12",
  heart: "M3 12h4l2-5 4 10 2-5h6",
  longevity: "M7 8a4 4 0 1 0 0 8c3 0 7-8 10-8a4 4 0 1 1 0 8c-3 0-7-8-10-8Z",
};

export const HubTools = () => {
  const { t, locale } = useTranslation();
  const copy = t.tools;
  const [active, setActive] = useState<Tool>("calories");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const number = new Intl.NumberFormat(locale === "sr" ? "sr-RS" : "en-US", {
    maximumFractionDigits: 1,
  });
  const format = (n: number) => number.format(n);

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: tools.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + tools.length) % tools.length;
    setActive(tools[next]);
    tabs.current[next]?.focus();
  };

  return (
    <div
      className="grid gap-3 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.6fr)]"
      data-reveal
    >
      <div
        className="grid grid-cols-2 gap-1.5 lg:flex lg:flex-col lg:gap-2"
        role="tablist"
        aria-label={copy.tabsLabel}
      >
        {tools.map((tool, index) => {
          const on = active === tool;
          return (
            <button
              key={tool}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tool}`}
              aria-selected={on}
              aria-controls={`${baseId}-panel-${tool}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(tool)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`group flex items-center gap-3 rounded-2xl p-3 text-left transition-[background-color,color,transform] duration-500 ease-[var(--ease-out-expo)] lg:rounded-3xl lg:p-4 ${on ? "bg-ink text-paper" : "bg-paper text-ink hover:-translate-y-0.5 hover:bg-white"}`}
            >
              <span
                aria-hidden="true"
                className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-500 lg:size-12 lg:rounded-2xl ${on ? "bg-lime text-ink" : "bg-mint text-moss"}`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={toolIcon[tool]} />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-[14px] font-semibold leading-tight tracking-[-0.02em] lg:text-[16px]">
                  {copy[tool].tab}
                </span>
                <small
                  className={`mt-0.5 hidden text-[12.5px] leading-snug lg:block ${on ? "text-paper/60" : "text-ink-soft"}`}
                >
                  {copy[tool].title}
                </small>
              </span>
            </button>
          );
        })}
      </div>
      {tools.map((tool) => (
        <div
          key={tool}
          role="tabpanel"
          id={`${baseId}-panel-${tool}`}
          aria-labelledby={`${baseId}-tab-${tool}`}
          hidden={active !== tool}
          className="animate-fade rounded-panel bg-paper p-4 sm:p-7"
        >
          <h3 className="mb-5 text-[19px] font-semibold tracking-[-0.03em] sm:text-[21px]">
            {copy[tool].title}
          </h3>
          {tool === "calories" && <Calories format={format} />}
          {tool === "strength" && <Strength format={format} />}
          {tool === "heart" && <Heart />}
          {tool === "longevity" && <Longevity format={format} />}
          <p className="mt-6 border-t border-ink/10 pt-4 text-[12.5px] leading-relaxed text-ink-soft">
            {copy.note}
          </p>
        </div>
      ))}
    </div>
  );
};
