import { type JSX, type ReactNode, useEffect, useState } from "react";
import {
  changes,
  type Figure,
  findings,
  finish,
  hero,
  problem,
  questions,
  type Reference,
  references,
  referenceText,
  sides,
} from "./content.ts";
import {
  DonationLine,
  type JourneyStop,
  type ScrollKey,
} from "./donation-line.tsx";

interface Section {
  readonly id: string;
  readonly label: string;
}

const SECTIONS: readonly Section[] = [
  { id: "start", label: "Start" },
  { id: "problem", label: "The problem" },
  { id: "questions", label: "The questions" },
  { id: "findings", label: "What I found" },
  { id: "sides", label: "Every side" },
  { id: "changes", label: "What I'd change" },
  { id: "finish", label: "Finish line" },
  { id: "sources", label: "Sources" },
];

const JOURNEY: readonly JourneyStop[] = [
  { label: "Stores", detail: "Donations", at: { vertical: 40, horizontal: 6 } },
  {
    label: "Pickup",
    detail: "2h loading",
    at: { vertical: 165, horizontal: 92 },
  },
  {
    label: "Sort",
    detail: "6h+ sorting",
    at: { vertical: 290, horizontal: 165 },
  },
  {
    label: "Storage",
    detail: "2h to storage",
    at: { vertical: 505, horizontal: 270 },
  },
  {
    label: "Families",
    detail: "Family event",
    at: { vertical: 610, horizontal: 354 },
  },
];

const JOURNEY_KEYS: readonly ScrollKey[] = [
  { anchorId: "start", at: { vertical: 40, horizontal: 6 } },
  { anchorId: "problem-title", at: { vertical: 40, horizontal: 6 } },
  { anchorId: "questions-title", at: { vertical: 165, horizontal: 92 } },
  { anchorId: "findings-title", at: { vertical: 290, horizontal: 165 } },
  { anchorId: "hours", at: { vertical: 420, horizontal: 235 } },
  { anchorId: "sides-title", at: { vertical: 505, horizontal: 270 } },
  { anchorId: "cta-end", at: { vertical: 610, horizontal: 354 } },
];

const SIDES = ["Stores", "GOTH", "Families", "Volunteers", "Me"] as const;

const ANCHOR = 0.6;

function useActiveSection(sections: readonly Section[]): number {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    function findActiveSection(): void {
      frame = 0;
      const line = window.innerHeight * ANCHOR;
      const index = sections.findLastIndex((section) => {
        const element = document.getElementById(section.id);
        return element !== null && element.getBoundingClientRect().top <= line;
      });
      setActive(Math.max(0, index));
    }
    function scheduleCheck(): void {
      if (frame === 0) {
        frame = requestAnimationFrame(findActiveSection);
      }
    }
    findActiveSection();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleCheck);
      cancelAnimationFrame(frame);
    };
  }, [sections]);
  return active;
}

function Prose({
  paragraphs,
  className = "",
}: {
  readonly paragraphs: readonly string[];
  readonly className?: string;
}): JSX.Element {
  return (
    <div className={`space-y-5 ${className}`}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function Chapter({
  section,
  children,
}: {
  readonly section: Section;
  readonly children: ReactNode;
}): JSX.Element {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="scroll-mt-24 pt-28 pb-8 md:pt-40"
    >
      <h2
        id={`${section.id}-title`}
        className="reveal text-balance font-bold text-4xl text-ink tracking-[-0.035em] md:text-6xl"
      >
        {section.label}
      </h2>
      <div className="chapter-body mt-10 space-y-12">{children}</div>
    </section>
  );
}

function Photo({ figure }: { readonly figure: Figure }): JSX.Element {
  return (
    <figure className="reveal-photo max-w-md">
      <img
        src={figure.src}
        alt={figure.caption}
        width={figure.width}
        height={figure.height}
        loading="lazy"
        decoding="async"
        className="aspect-[3/4] w-full rounded-3xl object-cover shadow-[0_24px_48px_-24px_rgb(17_20_24/0.35)]"
      />
      <figcaption
        aria-hidden="true"
        className="mt-4 text-muted text-sm leading-relaxed"
      >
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
    <ol className="flow grid gap-4 sm:flex sm:items-start sm:gap-0">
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
    <dl id="hours" className="space-y-5">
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
                  ? "hours-bar h-4 rounded-full bg-line [mask-image:linear-gradient(90deg,#000_85%,transparent)]"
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
    <ul className="flex flex-wrap gap-x-8 gap-y-3 border-rule border-y py-5">
      {SIDES.map((side) => (
        <li key={side} className="flex items-center gap-2 font-medium text-lg">
          <span className="size-2.5 rounded-full border-2 border-ink" />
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
    <div className="grid gap-3 border-rule border-t pt-6 md:grid-cols-[10rem_1fr] md:gap-8">
      <h3 className="flex items-start gap-2 font-semibold text-ink">
        <span className="mt-1.5 size-3 shrink-0 rounded-full border-[3px] border-ink" />
        {label}
      </h3>
      {children}
    </div>
  );
}

function ProgressHeader({ active }: { readonly active: number }): JSX.Element {
  const current = SECTIONS[active] ?? SECTIONS[0];
  return (
    <header className="sticky top-0 z-20 border-rule/70 border-b bg-ground/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-6 md:px-10">
        <a href="#start" className="font-semibold text-ink tracking-tight">
          {hero.title}
        </a>
        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="flex gap-5 text-sm">
            {SECTIONS.slice(1).map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={index + 1 === active ? "step" : undefined}
                  className="text-muted transition-colors hover:text-ink aria-[current=step]:font-semibold aria-[current=step]:text-ink"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <span className="text-muted text-sm lg:hidden">{current?.label}</span>
      </div>
      <div aria-hidden="true" className="h-14 px-6 pt-1 pb-2 md:hidden">
        <DonationLine
          orientation="horizontal"
          stops={JOURNEY}
          keys={JOURNEY_KEYS}
        />
      </div>
      <div
        className="progress h-0.5 origin-left bg-line transition-transform duration-500"
        style={{ transform: `scaleX(${(active + 1) / SECTIONS.length})` }}
      />
    </header>
  );
}

function ReferenceLine({
  reference,
}: {
  readonly reference: Reference;
}): JSX.Element {
  return (
    <>
      {reference.map((part) => {
        switch (part.kind) {
          case "text":
            return <span key={part.text}>{part.text}</span>;
          case "italic":
            return <em key={part.text}>{part.text}</em>;
          case "link":
            return (
              <a
                key={part.href}
                href={part.href}
                className="text-ink underline decoration-rule underline-offset-4 hover:decoration-ink"
              >
                {part.href}
              </a>
            );
          default:
            return assertNever(part);
        }
      })}
    </>
  );
}

function assertNever(value: never): never {
  throw new Error(`Unexpected reference part: ${JSON.stringify(value)}`);
}

function sectionById(id: string): Section {
  const found = SECTIONS.find((entry) => entry.id === id);
  if (found === undefined) {
    throw new Error(`Unknown section: ${id}`);
  }
  return found;
}

export function StoryPage(): JSX.Element {
  const active = useActiveSection(SECTIONS);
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
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[minmax(0,40rem)_1fr] md:px-10">
        <main className="text-[1.0625rem] text-ink/90 leading-[1.7] md:text-lg">
          <section
            id="start"
            aria-labelledby="start-title"
            className="flex min-h-[min(calc(100svh-3.5rem),56rem)] flex-col justify-center py-20"
          >
            <h1
              id="start-title"
              className="hero-title text-balance font-bold text-[clamp(2.75rem,8vw,6rem)] text-ink leading-[0.95] tracking-[-0.04em]"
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

          <Chapter section={sectionById("problem")}>
            <Prose paragraphs={problem.story} />
            <Photo figure={problem.figure} />
            <Prose paragraphs={problem.goth} />
            <FlowDiagram steps={problem.flow} />
            <Prose paragraphs={problem.expectation} />
          </Chapter>

          <Chapter section={sectionById("questions")}>
            <Prose paragraphs={[questions.intro]} />
            <div className="grid gap-10 md:grid-cols-2">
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

          <Chapter section={sectionById("findings")}>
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

          <Chapter section={sectionById("sides")}>
            <SidesRow />
            <Prose paragraphs={sides.beneficiaries} />
            <Labeled label="Limits">
              <Prose paragraphs={sides.limits} />
            </Labeled>
            <Prose paragraphs={sides.study} />
          </Chapter>

          <Chapter section={sectionById("changes")}>
            <Prose paragraphs={changes.intro} />
            <ol className="divide-y divide-rule border-rule border-y">
              {changes.items.map((item, index) => (
                <li
                  key={item.label}
                  className="grid gap-2 py-6 md:grid-cols-[12rem_1fr] md:gap-8"
                >
                  <h3 className="font-semibold text-ink text-xl tracking-tight">
                    <span className="mr-2 text-muted tabular-nums">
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

          <Chapter section={sectionById("finish")}>
            <Prose paragraphs={finish.conclusion} />
            <Prose paragraphs={finish.why} />
            <Labeled label="Critical thinking">
              <Prose paragraphs={finish.criticalThinking} />
            </Labeled>
            <Prose
              paragraphs={finish.callToAction}
              className="font-medium text-ink text-xl leading-relaxed md:text-2xl"
            />
            <span id="cta-end" aria-hidden="true" className="block" />
          </Chapter>

          <Chapter section={sectionById("sources")}>
            <ol className="space-y-4 text-base">
              {references.map((reference) => (
                <li
                  key={referenceText(reference)}
                  className="-indent-8 break-words pl-8"
                >
                  <ReferenceLine reference={reference} />
                </li>
              ))}
            </ol>
            <div className="space-y-2 text-base text-muted">
              <h3 className="font-semibold text-ink">Photos</h3>
              <p>{problem.figure.caption}</p>
              <p>{findings.figure.caption}</p>
            </div>
          </Chapter>
          <footer className="py-24 text-muted text-sm">{hero.byline}</footer>
        </main>
        <aside aria-hidden="true" className="hidden md:block">
          <div className="sticky top-24 h-[min(calc(100svh-8rem),40rem)]">
            <DonationLine
              orientation="vertical"
              stops={JOURNEY}
              keys={JOURNEY_KEYS}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
