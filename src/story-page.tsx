import { type JSX, type ReactNode, useEffect, useRef, useState } from "react";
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
import {
  BenefitRoute,
  ChangesRoute,
  CheckBeforeYouGive,
  StorageFull,
  ThrownOutHalved,
} from "./illustrations.tsx";

interface Section {
  readonly id: string;
  readonly label: string;
}

type Pace = "open" | "steady" | "slow" | "tight" | "back";

const SECTIONS: readonly Section[] = [
  { id: "start", label: "Start" },
  { id: "problem", label: "The problem" },
  { id: "questions", label: "The questions" },
  { id: "findings", label: "What I found" },
  { id: "sides", label: "Every side" },
  { id: "changes", label: "What I'd change" },
  { id: "finish", label: "Finish line" },
  { id: "sources", label: "References" },
];

const JOURNEY: readonly JourneyStop[] = [
  { label: "Stores", detail: "", at: { vertical: 40, horizontal: 6 } },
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
    detail: "",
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

const PACE_CLASSES: Readonly<
  Record<Pace, { section: string; title: string; body: string }>
> = {
  open: {
    section: "pt-16 pb-8 md:pt-24",
    title: "text-4xl md:text-6xl",
    body: "mt-10 space-y-12",
  },
  steady: {
    section: "pt-28 pb-8 md:pt-40",
    title: "text-4xl md:text-6xl",
    body: "mt-10 space-y-12",
  },
  slow: {
    section: "pt-36 pb-24 md:pt-56 md:pb-36",
    title: "text-4xl md:text-6xl",
    body: "mt-12 space-y-16 md:space-y-24",
  },
  tight: {
    section: "pt-20 pb-4 md:pt-28",
    title: "text-4xl md:text-6xl",
    body: "mt-8 space-y-10",
  },
  back: {
    section: "mt-32 border-rule border-t pt-10 pb-8 text-base md:mt-48",
    title: "text-2xl",
    body: "mt-6 space-y-8",
  },
};

const SECTION_ANCHOR = 0.35;
const SECTION_ANCHOR_MAX = 320;

function useActiveSection(sections: readonly Section[]): number {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    function findActiveSection(): void {
      frame = 0;
      const line = Math.min(
        window.innerHeight * SECTION_ANCHOR,
        SECTION_ANCHOR_MAX,
      );
      const index = sections.findLastIndex((section) => {
        const element = document.getElementById(`${section.id}-title`);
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
        <p key={paragraph}>{keepNumbersWithUnits(paragraph)}</p>
      ))}
    </div>
  );
}

function keepNumbersWithUnits(text: string): string {
  return text.replaceAll(/(\d) (million|hours|tons)/gu, "$1\u00a0$2");
}

function EmphasizedProse({
  paragraphs,
  phrase,
}: {
  readonly paragraphs: readonly string[];
  readonly phrase: string;
}): JSX.Element {
  return (
    <div className="space-y-5">
      {paragraphs.map((paragraph) => {
        const [before, ...rest] = paragraph.split(phrase);
        return rest.length === 0 ? (
          <p key={paragraph}>{paragraph}</p>
        ) : (
          <p key={paragraph}>
            {before}
            <strong className="font-semibold text-ink">{phrase}</strong>
            {rest.join(phrase)}
          </p>
        );
      })}
    </div>
  );
}

function CallToAction({
  paragraphs,
}: {
  readonly paragraphs: readonly string[];
}): JSX.Element {
  const [lead, ...rest] = paragraphs;
  const phrase = "Check for stains, holes, and missing parts.";
  return (
    <div className="space-y-8">
      {lead === undefined ? null : (
        <p className="font-medium text-ink text-xl leading-relaxed md:text-2xl">
          {lead}
        </p>
      )}
      {rest.map((paragraph, index) => {
        const [before, ...after] = paragraph.split(phrase);
        return (
          <p
            key={paragraph}
            id={index === rest.length - 1 ? "cta-end" : undefined}
            className="font-medium text-2xl text-ink leading-snug tracking-[-0.015em] md:text-[2.25rem]"
          >
            {before}
            {after.length === 0 ? null : (
              <strong className="font-bold">{phrase}</strong>
            )}
            {after.join(phrase)}
          </p>
        );
      })}
    </div>
  );
}

function Chapter({
  section,
  pace,
  children,
}: {
  readonly section: Section;
  readonly pace: Pace;
  readonly children: ReactNode;
}): JSX.Element {
  const classes = PACE_CLASSES[pace];
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className={`scroll-mt-24 ${classes.section}`}
    >
      <h2
        id={`${section.id}-title`}
        className={`scroll-mt-32 text-balance font-bold text-ink tracking-[-0.035em] md:scroll-mt-36 short:scroll-mt-20 ${classes.title}`}
      >
        {section.label}
      </h2>
      <div className={classes.body}>{children}</div>
    </section>
  );
}

function Photo({ figure }: { readonly figure: Figure }): JSX.Element {
  return (
    <figure className="max-w-lg lg:max-w-none">
      <img
        src={figure.src}
        alt={figure.caption}
        width={figure.width}
        height={figure.height}
        loading="lazy"
        decoding="async"
        className="aspect-[3/4] w-full rounded-[4px] object-cover ring-1 ring-rule"
      />
      <figcaption
        aria-hidden="true"
        className="mt-3 text-muted text-sm leading-relaxed"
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
    <ol
      aria-label="How GOTH works"
      className="grid gap-4 sm:flex sm:items-start sm:gap-0"
    >
      {steps.map((step, index) => {
        const slow = step === "Sort";
        const last = index === steps.length - 1;
        const connector = slow
          ? "after:left-[9.5px] after:w-[5px] sm:after:top-[9.5px] sm:after:h-[5px]"
          : "after:left-[10.5px] after:w-[3px] sm:after:top-[10.5px] sm:after:h-[3px]";
        return (
          <li
            key={step}
            className={`relative flex items-center gap-3 sm:flex-1 sm:flex-col sm:items-start ${
              last
                ? ""
                : `after:absolute after:top-6 after:-bottom-4 after:bg-line sm:after:right-0 sm:after:bottom-auto sm:after:left-6 sm:after:w-auto ${connector}`
            }`}
          >
            <span className="grid size-6 shrink-0 place-items-center">
              <span
                className={
                  slow
                    ? "size-6 rounded-full bg-line"
                    : "size-4 rounded-full border-4 border-line bg-ground"
                }
              />
            </span>
            <span
              className={
                slow
                  ? "font-semibold text-lg text-line"
                  : "font-medium text-ink text-lg"
              }
            >
              {step}
              {slow ? <span className="sr-only"> (the slow part)</span> : null}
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
        d="M17 13 C9 16 4 25 4 35 C4 45 10 50 19 50 C29 50 36 46 36 37 C36 26 31 16 23 13 Z M17 13 L19 8 L21 8 L23 13 M19 8 L14 3 M21 8 L27 4"
        className={
          usable
            ? "fill-ink stroke-ink"
            : "fill-none stroke-muted [stroke-dasharray:5_3] sm:[stroke-dasharray:3_4]"
        }
        strokeWidth="2.5"
        strokeLinecap="round"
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
      className="bag-row grid max-w-[44rem] grid-cols-[repeat(13,minmax(0,1fr))] gap-1.5 md:gap-3"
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
              aria-hidden="true"
              style={{ width: `${(entry.hours / longest) * 80}%` }}
            />
            <span
              aria-hidden="true"
              className="font-semibold text-ink tabular-nums"
            >
              {entry.atLeast ? `${entry.hours}h+` : `${entry.hours}h`}
            </span>
            <span className="sr-only">
              {entry.atLeast
                ? `more than ${entry.hours} hours`
                : `about ${entry.hours} hours`}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function QuestionLabel({
  number,
  question,
}: {
  readonly number: number;
  readonly question: string;
}): JSX.Element {
  return (
    <h3 className="text-balance font-normal text-[1.0625rem] text-ink/80 md:text-lg">
      <span className="block font-semibold text-ink tabular-nums sm:mr-2 sm:inline">
        Question {number}
      </span>{" "}
      {question}
    </h3>
  );
}

function NumberedList({
  items,
  tone,
  start,
}: {
  readonly items: readonly string[];
  readonly tone: "muted" | "line";
  readonly start: number;
}): JSX.Element {
  return (
    <ol className="mt-4 space-y-3">
      {items.map((item, index) => (
        <li key={item} className="grid grid-cols-[1.5rem_1fr] gap-2">
          <span
            className={`font-semibold tabular-nums ${tone === "line" ? "text-line" : "text-muted"}`}
          >
            {start + index}
          </span>
          <span className={tone === "line" ? "font-medium text-ink" : ""}>
            {item}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Labeled({
  label,
  ruled = true,
  children,
}: {
  readonly label: string;
  readonly ruled?: boolean;
  readonly children: ReactNode;
}): JSX.Element {
  return (
    <div
      className={`grid gap-3 ${ruled ? "border-rule border-t pt-6" : ""} md:grid-cols-[11.5rem_1fr] md:gap-8`}
    >
      <h3 className="font-semibold text-ink">{label}</h3>
      {children}
    </div>
  );
}

function SectionMenu({ active }: { readonly active: number }): JSX.Element {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const current = SECTIONS[active];
  function closeMenu(): void {
    if (menuRef.current !== null) {
      menuRef.current.open = false;
    }
  }
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent): void {
      const menu = menuRef.current;
      if (event.key === "Escape" && menu !== null && menu.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }
    function closeOnOutsidePointer(event: PointerEvent): void {
      const menu = menuRef.current;
      if (
        menu !== null &&
        menu.open &&
        event.target instanceof Node &&
        !menu.contains(event.target)
      ) {
        menu.open = false;
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, []);
  return (
    <details
      ref={menuRef}
      className="group relative ml-auto shrink-0 py-1.5 lg:hidden"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 whitespace-nowrap rounded-full border border-rule px-4 text-ink text-sm transition-colors hover:border-ink [&::-webkit-details-marker]:hidden">
        {active === 0 || current === undefined ? (
          "Sections"
        ) : (
          <>
            <span className="sr-only">Sections: </span>
            {current.label}
          </>
        )}
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className="size-3 transition-transform group-open:rotate-180"
        >
          <path
            d="M2 4.5 6 8.5 10 4.5"
            fill="none"
            className="stroke-current"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </summary>
      <nav
        aria-label="Sections"
        className="absolute right-0 z-30 mt-2 w-60 rounded-lg border border-rule bg-ground p-2"
      >
        <ol>
          {SECTIONS.slice(1).map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}-title`}
                onClick={closeMenu}
                aria-current={index + 1 === active ? "location" : undefined}
                className="block rounded-md px-3 py-2.5 text-muted transition-colors hover:bg-rule/40 hover:text-ink aria-[current=location]:font-semibold aria-[current=location]:text-ink"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}

function ProgressHeader({ active }: { readonly active: number }): JSX.Element {
  return (
    <header className="sticky top-0 z-20 border-rule border-b bg-ground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-6 md:px-10">
        <a
          href="#start"
          className={`flex h-14 min-w-0 flex-1 items-center font-semibold text-ink tracking-tight motion-safe:transition-opacity max-[380px]:hidden short:hidden ${active === 0 ? "invisible opacity-0" : "opacity-100"}`}
        >
          <span className="truncate">{hero.title}</span>
        </a>
        <div
          aria-hidden="true"
          className="order-last h-14 basis-full pt-1 pb-2 md:h-[4.5rem] lg:hidden short:order-none short:h-14 short:flex-1 short:basis-0 short:py-1 short:*:max-w-[22.5rem]"
        >
          <DonationLine
            orientation="horizontal"
            stops={JOURNEY}
            keys={JOURNEY_KEYS}
          />
        </div>
        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="flex gap-5 text-sm">
            {SECTIONS.slice(1).map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}-title`}
                  aria-current={index + 1 === active ? "location" : undefined}
                  className="text-muted underline-offset-[6px] transition-colors hover:text-ink aria-[current=location]:text-ink aria-[current=location]:underline aria-[current=location]:decoration-2 aria-[current=location]:decoration-line"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <SectionMenu active={active} />
      </div>
      <div
        className="progress h-0.5 max-lg:hidden origin-left bg-line motion-safe:transition-transform motion-safe:duration-500"
        style={{ transform: `scaleX(${active / (SECTIONS.length - 1)})` }}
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
                <BreakableUrl href={part.href} />
              </a>
            );
          default:
            return assertNever(part);
        }
      })}
    </>
  );
}

function BreakableUrl({ href }: { readonly href: string }): JSX.Element {
  const pieces = href.split(/(?<=\/)/u);
  return (
    <>
      {pieces.map((piece, index) => (
        <span key={`${index}-${piece}`}>
          {piece}
          {index < pieces.length - 1 ? <wbr /> : null}
        </span>
      ))}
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
  const [firstQuestion, secondQuestion, thirdQuestion] = questions.starting;
  const [fourthQuestion, fifthQuestion] = questions.changed;

  return (
    <div className="min-h-dvh bg-ground font-sans text-ink selection:bg-line selection:text-white">
      <a
        href="#start"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to the story
      </a>
      <ProgressHeader active={active} />
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:px-10 lg:grid-cols-[minmax(0,40rem)_1fr]">
        <main className="min-w-0 max-w-[40rem] text-[1.0625rem] text-ink/90 leading-[1.7] md:text-lg">
          <section
            id="start"
            aria-labelledby="start-title"
            className="pt-16 md:pt-28"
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

          <Chapter section={sectionById("problem")} pace="open">
            <Prose
              paragraphs={problem.story}
              className="text-ink text-xl leading-relaxed md:text-2xl"
            />
            <Photo figure={problem.figure} />
            <Prose paragraphs={problem.goth} />
            <FlowDiagram steps={problem.flow} />
            <Prose paragraphs={problem.expectation} />
          </Chapter>

          <Chapter section={sectionById("questions")} pace="steady">
            <div className="grid gap-x-10 md:grid-cols-2">
              <h3 className="text-balance font-semibold text-muted">
                {questions.intro}
              </h3>
              <div className="md:col-start-1 md:row-start-2">
                <NumberedList
                  items={questions.starting}
                  tone="muted"
                  start={1}
                />
              </div>
              <h3 className="mt-10 text-balance font-semibold text-line md:col-start-2 md:row-start-1 md:mt-0">
                {questions.changedIntro}
              </h3>
              <div className="md:col-start-2 md:row-start-2">
                <NumberedList items={questions.changed} tone="line" start={4} />
              </div>
            </div>
          </Chapter>

          <Chapter section={sectionById("findings")} pace="slow">
            <div className="space-y-6">
              <QuestionLabel number={1} question={firstQuestion} />
              <BagRow />
              <Prose
                paragraphs={findings.bagsText}
                className="font-medium text-ink text-xl md:text-2xl"
              />
              <Photo figure={findings.figure} />
            </div>
            <div className="space-y-5">
              <QuestionLabel number={2} question={secondQuestion} />
              <div>
                <Prose paragraphs={findings.interview} />
                <p className="mt-3 text-muted text-sm leading-relaxed">
                  {findings.interviewNote}
                </p>
              </div>
              <Prose paragraphs={findings.research} />
            </div>
            <div className="space-y-6">
              <QuestionLabel number={3} question={thirdQuestion} />
              <HoursChart />
              <Prose paragraphs={findings.hoursText} />
              <Prose
                paragraphs={findings.planet}
                className="font-medium text-ink text-xl md:text-2xl"
              />
            </div>
          </Chapter>

          <Chapter section={sectionById("sides")} pace="tight">
            <div className="space-y-6">
              <Prose
                paragraphs={sides.beneficiaries}
                className="font-medium text-ink text-xl md:text-2xl"
              />
              <BenefitRoute />
            </div>
            <div className="space-y-4 border-rule border-t pt-6">
              <QuestionLabel number={4} question={fourthQuestion} />
              <Labeled label="Limits" ruled={false}>
                <div className="space-y-6">
                  <Prose paragraphs={sides.limits} />
                  <StorageFull />
                </div>
              </Labeled>
            </div>
            <div className="space-y-6">
              <Prose paragraphs={sides.study} />
              <ThrownOutHalved />
            </div>
          </Chapter>

          <Chapter section={sectionById("changes")} pace="tight">
            <div className="space-y-4 border-rule border-t pt-6">
              <QuestionLabel number={5} question={fifthQuestion} />
              <Labeled label="Coordinator's advice" ruled={false}>
                <Prose paragraphs={changes.intro} />
              </Labeled>
            </div>
            <ol className="divide-y divide-rule border-rule border-t">
              {changes.items.map((item, index) => (
                <li
                  key={item.label}
                  className="grid gap-2 py-6 md:grid-cols-[11.5rem_1fr] md:gap-8"
                >
                  <h3 className="grid grid-cols-[2.5rem_1fr] items-start font-semibold text-ink text-xl tracking-tight">
                    <span
                      aria-hidden="true"
                      className="grid size-8 place-items-center rounded-full border-2 border-ink text-base tabular-nums"
                    >
                      {index + 1}
                    </span>
                    {item.label}
                  </h3>
                  <Prose paragraphs={item.reason} />
                </li>
              ))}
            </ol>
            <ChangesRoute />
            <Labeled label="My rating">
              <EmphasizedProse
                paragraphs={changes.rating}
                phrase="Meets Expectations"
              />
            </Labeled>
          </Chapter>

          <Chapter section={sectionById("finish")} pace="steady">
            <Labeled label="Conclusion">
              <Prose paragraphs={finish.conclusion} />
            </Labeled>
            <Labeled label="Critical thinking">
              <Prose paragraphs={[...finish.criticalThinking, ...finish.why]} />
            </Labeled>
            <div className="mt-8 space-y-6 border-rule border-t pt-6 md:mt-16">
              <h3 className="font-semibold text-ink">Call to action</h3>
              <CallToAction paragraphs={finish.callToAction} />
              <div className="mt-10">
                <CheckBeforeYouGive />
              </div>
            </div>
          </Chapter>

          <Chapter section={sectionById("sources")} pace="back">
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
            <div className="space-y-2 text-muted text-sm">
              <h3 className="font-semibold text-base text-ink">Photos</h3>
              <p>{problem.figure.caption}</p>
              <p>{findings.figure.caption}</p>
            </div>
          </Chapter>
        </main>
        <footer className="flex max-w-[40rem] lg:col-start-1 flex-wrap items-center justify-between gap-4 border-rule border-t py-10 text-muted text-sm">
          <a href="#start" className="font-semibold text-ink hover:underline">
            {hero.title}
          </a>
          <span>{hero.byline}</span>
        </footer>
        <aside
          aria-hidden="true"
          className="hidden lg:col-start-2 lg:row-start-1 lg:block"
        >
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
