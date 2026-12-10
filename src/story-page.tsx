import { type JSX, type ReactNode, useState } from "react";
import {
  changes,
  type Figure,
  findings,
  finish,
  hero,
  problem,
  questions,
  references,
  sides,
} from "./content.ts";
import { DonationLine, type Station } from "./donation-line.tsx";

const STATIONS: readonly Station[] = [
  { id: "start", label: "Start", slow: false },
  { id: "problem", label: "The problem", slow: false },
  { id: "questions", label: "The questions", slow: false },
  { id: "findings", label: "What I found", slow: true },
  { id: "sides", label: "Every side", slow: false },
  { id: "changes", label: "What I'd change", slow: false },
  { id: "finish", label: "Finish line", slow: false },
  { id: "sources", label: "Sources", slow: false },
];

const SIDES = ["Stores", "GOTH", "Families", "Volunteers", "Me"] as const;

function Prose({
  paragraphs,
  className = "",
}: {
  readonly paragraphs: readonly string[];
  readonly className?: string;
}): JSX.Element {
  return (
    <div className={`reveal space-y-5 ${className}`}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function Chapter({
  station,
  title,
  children,
}: {
  readonly station: Station;
  readonly title: string;
  readonly children: ReactNode;
}): JSX.Element {
  return (
    <section
      id={station.id}
      aria-labelledby={`${station.id}-title`}
      className="scroll-mt-24 pt-28 pb-8 md:pt-40"
    >
      <h2
        id={`${station.id}-title`}
        className="reveal text-balance font-bold text-4xl text-ink tracking-[-0.035em] md:text-6xl"
      >
        {title}
      </h2>
      <div className="mt-10 space-y-12">{children}</div>
    </section>
  );
}

function Photo({ figure }: { readonly figure: Figure }): JSX.Element {
  return (
    <figure className="reveal-photo max-w-md">
      <img
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        loading="lazy"
        decoding="async"
        className="aspect-[3/4] w-full rounded-3xl object-cover shadow-[0_24px_48px_-24px_rgb(17_20_24/0.35)]"
      />
      <figcaption className="mt-4 text-muted text-sm leading-relaxed">
        {figure.caption}
      </figcaption>
    </figure>
  );
}

function FlowDiagram({
  steps,
}: {
  readonly steps: readonly string[];
}): JSX.Element {
  return (
    <ol className="reveal flow grid gap-4 sm:flex sm:items-start sm:gap-0">
      {steps.map((step) => {
        const slow = step === "Sort";
        return (
          <li
            key={step}
            className="flow-step relative flex items-center gap-3 sm:flex-1 sm:flex-col sm:items-start"
          >
            <span
              className={
                slow
                  ? "size-6 rounded-full bg-line ring-8 ring-line/15"
                  : "size-4 rounded-full border-4 border-line bg-ground"
              }
            />
            <span
              className={
                slow
                  ? "font-semibold text-line text-lg"
                  : "font-medium text-ink text-lg"
              }
            >
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function BagIcon({ usable }: { readonly usable: boolean }): JSX.Element {
  return (
    <svg viewBox="0 0 40 52" className="bag h-auto w-full" aria-hidden="true">
      <path
        d="M14 4c2 3 4 5 6 5s4-2 6-5M17 9h6l2 6c8 3 12 10 12 19 0 10-7 15-17 15S3 44 3 34c0-9 4-16 12-19z"
        className={
          usable
            ? "fill-ink stroke-ink"
            : "fill-none stroke-muted [stroke-dasharray:3_4]"
        }
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BagRow(): JSX.Element {
  const bags = Array.from(
    { length: findings.bags.total },
    (_, index) => index < findings.bags.usable,
  );
  return (
    <div
      role="img"
      aria-label={`${findings.bags.total} bags, about ${findings.bags.usable} usable`}
      className="bag-row grid max-w-[38rem] grid-cols-[repeat(13,minmax(0,1fr))] gap-1.5 md:gap-3"
    >
      {bags.map((usable, index) => (
        <BagIcon key={`bag-${index + 1}`} usable={usable} />
      ))}
    </div>
  );
}

function HoursChart(): JSX.Element {
  const longest = Math.max(...findings.hours.map((entry) => entry.hours));
  return (
    <dl className="space-y-5">
      {findings.hours.map((entry) => (
        <div
          key={entry.label}
          className="grid grid-cols-[7.5rem_1fr] items-center gap-4"
        >
          <dt className="font-medium text-muted">{entry.label}</dt>
          <dd className="flex items-center gap-3">
            <span
              className={
                entry.atLeast
                  ? "hours-bar h-4 rounded-full bg-line [mask-image:linear-gradient(90deg,#000_80%,transparent)]"
                  : "hours-bar h-4 rounded-full bg-ink"
              }
              style={{ width: `${(entry.hours / longest) * 80}%` }}
            />
            <span className="font-semibold text-ink tabular-nums">
              {entry.atLeast ? `${entry.hours}h+` : `${entry.hours}h`}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function SidesRow(): JSX.Element {
  return (
    <ul className="reveal flex flex-wrap gap-x-8 gap-y-3 border-rule border-y py-5">
      {SIDES.map((side) => (
        <li key={side} className="flex items-center gap-2 font-medium text-lg">
          <span className="size-2.5 rounded-full bg-line" />
          {side}
        </li>
      ))}
    </ul>
  );
}

function Labeled({
  label,
  children,
}: {
  readonly label: string;
  readonly children: ReactNode;
}): JSX.Element {
  return (
    <div className="reveal rounded-3xl border border-rule bg-white/60 p-6 md:p-8">
      <h3 className="font-semibold text-line">{label}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function ProgressHeader({ active }: { readonly active: number }): JSX.Element {
  const current = STATIONS[active] ?? STATIONS[0];
  return (
    <header className="sticky top-0 z-20 border-rule/70 border-b bg-ground/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-6 md:px-10">
        <a href="#start" className="font-semibold text-ink tracking-tight">
          {hero.title}
        </a>
        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="flex gap-5 text-sm">
            {STATIONS.slice(1).map((station, index) => (
              <li key={station.id}>
                <a
                  href={`#${station.id}`}
                  aria-current={index + 1 === active ? "step" : undefined}
                  className="text-muted transition-colors hover:text-ink aria-[current=step]:font-semibold aria-[current=step]:text-line"
                >
                  {station.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <span className="text-muted text-sm lg:hidden">{current?.label}</span>
      </div>
      <div
        className="progress h-0.5 origin-left bg-line transition-transform duration-500"
        style={{ transform: `scaleX(${(active + 1) / STATIONS.length})` }}
      />
    </header>
  );
}

function stationById(id: string): Station {
  const found = STATIONS.find((entry) => entry.id === id);
  if (found === undefined) {
    throw new Error(`Unknown station: ${id}`);
  }
  return found;
}

export function StoryPage(): JSX.Element {
  const [story, setStory] = useState<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [first, second, third] = hero.lines;

  return (
    <div className="min-h-dvh bg-ground font-sans text-ink selection:bg-line selection:text-white">
      <a
        href="#problem"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to the story
      </a>
      <ProgressHeader active={active} />
      <div
        ref={setStory}
        className="relative mx-auto max-w-6xl pr-6 pl-14 md:pr-64 md:pl-10"
      >
        <DonationLine
          container={story}
          stations={STATIONS}
          active={active}
          onActive={setActive}
        />
        <main className="max-w-[40rem] text-[1.0625rem] text-ink/90 leading-[1.7] md:text-lg">
          <section
            id="start"
            aria-labelledby="start-title"
            className="flex min-h-[min(calc(100svh-3.5rem),56rem)] flex-col justify-center py-20"
          >
            <h1
              id="start-title"
              className="hero-title text-balance font-bold text-[clamp(2.75rem,8vw,6rem)] text-ink leading-[0.95] tracking-[-0.045em]"
            >
              {hero.title}
            </h1>
            <p className="mt-10 space-y-1 font-medium text-[clamp(1.5rem,3vw,2rem)] text-ink leading-tight tracking-[-0.02em]">
              <span className="hero-line block">{first}</span>
              <span className="hero-line block">{second}</span>
              <span className="hero-line block text-line">{third}</span>
            </p>
            <p className="mt-10 text-base text-muted">
              {hero.byline} · Service Learning Project with Gifts of the Heart
            </p>
          </section>

          <Chapter station={stationById("problem")} title="The problem">
            <Prose paragraphs={problem.story} />
            <Photo figure={problem.figure} />
            <Prose paragraphs={problem.goth} />
            <FlowDiagram steps={problem.flow} />
            <Prose paragraphs={problem.expectation} />
          </Chapter>

          <Chapter station={stationById("questions")} title="The questions">
            <Prose paragraphs={[questions.intro]} />
            <div className="reveal grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-muted">Where I started</h3>
                <ol className="mt-4 list-decimal space-y-3 pl-5 marker:text-muted">
                  {questions.starting.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="font-semibold text-line">Where I ended up</h3>
                <ol className="mt-4 list-decimal space-y-3 pl-5 marker:text-line">
                  {questions.changed.map((question) => (
                    <li key={question} className="font-medium text-ink">
                      {question}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <Prose paragraphs={[questions.changedIntro]} />
          </Chapter>

          <Chapter station={stationById("findings")} title="What I found">
            <div className="space-y-6">
              <BagRow />
              <Prose
                paragraphs={findings.bagsText}
                className="font-medium text-ink text-xl md:text-2xl"
              />
            </div>
            <Prose paragraphs={findings.interview} />
            <Prose paragraphs={findings.research} />
            <Photo figure={findings.figure} />
            <div className="space-y-6">
              <HoursChart />
              <Prose paragraphs={findings.hoursText} />
            </div>
            <Prose paragraphs={findings.planet} />
          </Chapter>

          <Chapter station={stationById("sides")} title="Every side">
            <SidesRow />
            <Prose paragraphs={sides.beneficiaries} />
            <Labeled label="Limits">
              <Prose paragraphs={sides.limits} />
            </Labeled>
            <Prose paragraphs={sides.study} />
          </Chapter>

          <Chapter station={stationById("changes")} title="What I'd change">
            <Prose paragraphs={changes.intro} />
            <ol className="divide-y divide-rule border-rule border-y">
              {changes.items.map((item, index) => (
                <li
                  key={item.label}
                  className="reveal grid gap-2 py-6 md:grid-cols-[12rem_1fr] md:gap-8"
                >
                  <h3 className="font-semibold text-ink text-xl tracking-tight">
                    <span className="mr-2 text-line tabular-nums">
                      {index + 1}
                    </span>
                    {item.label}
                  </h3>
                  <Prose paragraphs={item.reason} />
                </li>
              ))}
            </ol>
            <Labeled label="My rating">
              <Prose paragraphs={changes.rating} />
            </Labeled>
          </Chapter>

          <Chapter station={stationById("finish")} title="Finish line">
            <Prose paragraphs={finish.conclusion} />
            <Prose paragraphs={finish.why} />
            <Labeled label="Critical thinking">
              <Prose paragraphs={finish.criticalThinking} />
            </Labeled>
            <Prose
              paragraphs={finish.callToAction}
              className="font-medium text-ink text-xl leading-relaxed md:text-2xl"
            />
          </Chapter>

          <Chapter station={stationById("sources")} title="Sources">
            <ol className="reveal space-y-4 text-base">
              {references.map((reference) => (
                <li key={reference} className="-indent-8 break-words pl-8">
                  {reference}
                </li>
              ))}
            </ol>
            <div className="reveal space-y-2 text-base text-muted">
              <h3 className="font-semibold text-ink">Photos</h3>
              <p>{problem.figure.caption}</p>
              <p>{findings.figure.caption}</p>
            </div>
          </Chapter>
          <footer className="py-24 text-muted text-sm">{hero.byline}</footer>
        </main>
      </div>
    </div>
  );
}
