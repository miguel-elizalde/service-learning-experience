import type { JSX } from "react";

interface RouteStop {
  readonly label: string;
  readonly x: number;
}

interface RouteTag {
  readonly x: number;
  readonly text: string;
  readonly suffix?: string;
  readonly pointsTo: number;
  readonly note?: string;
}

const ROUTE_STOPS: readonly RouteStop[] = [
  { label: "Stores", x: 30 },
  { label: "Pickup", x: 115 },
  { label: "Sort", x: 200 },
  { label: "Storage", x: 285 },
  { label: "Families", x: 370 },
];

const LINE_Y = 64;
const TAG_Y = 18;
const TAG_RADIUS = 13;
const SUFFIX_EXTRA = 8;
const LABEL_CLASS = "font-semibold text-[17px] max-sm:text-[21px]";

function stopAnchor(index: number): "start" | "middle" | "end" {
  if (index === 0) {
    return "start";
  }
  return index === ROUTE_STOPS.length - 1 ? "end" : "middle";
}

function IllustrationLabel({ text }: { readonly text: string }): JSX.Element {
  return <p className="font-semibold text-ink text-sm">{text}</p>;
}

function TaggedRoute({
  label,
  tags,
}: {
  readonly label: string;
  readonly tags: readonly RouteTag[];
}): JSX.Element {
  return (
    <div aria-hidden="true" className="space-y-3">
      <IllustrationLabel text={label} />
      <svg
        viewBox="0 0 400 76"
        className="h-auto w-full max-w-[26rem] overflow-visible"
      >
        <line
          x1={ROUTE_STOPS[0]?.x}
          x2={ROUTE_STOPS.at(-1)?.x}
          y1={LINE_Y}
          y2={LINE_Y}
          className="stroke-ink"
          strokeWidth={2}
          strokeLinecap="round"
        />
        {ROUTE_STOPS.map((stop) => {
          const slow = stop.label === "Sort";
          return (
            <g key={stop.label}>
              <circle
                cx={stop.x}
                cy={LINE_Y}
                r={slow ? 9 : 6}
                strokeWidth={slow ? 3 : 2}
                className={
                  slow ? "fill-line stroke-line" : "fill-ground stroke-ink"
                }
              />
            </g>
          );
        })}
        {tags.map((tag) => {
          const halfWidth =
            TAG_RADIUS + (tag.suffix === undefined ? 0 : SUFFIX_EXTRA);
          return (
            <g key={`${tag.x}-${tag.text}`}>
              <line
                x1={tag.x}
                x2={tag.pointsTo}
                y1={TAG_Y + TAG_RADIUS}
                y2={LINE_Y - 11}
                className="stroke-rule"
                strokeWidth={1.5}
                strokeLinecap="round"
              />
              <rect
                x={tag.x - halfWidth}
                y={TAG_Y - TAG_RADIUS}
                width={halfWidth * 2}
                height={TAG_RADIUS * 2}
                rx={TAG_RADIUS}
                strokeWidth={2}
                className="fill-ground stroke-ink"
              />
              <text
                x={tag.x}
                y={TAG_Y + 6}
                textAnchor="middle"
                className={`fill-ink tabular-nums ${LABEL_CLASS}`}
              >
                {tag.text}
                {tag.suffix === undefined ? null : (
                  <tspan className="text-[0.7em]">{tag.suffix}</tspan>
                )}
              </text>
              {tag.note === undefined ? null : (
                <text
                  x={tag.x + halfWidth + 6}
                  y={TAG_Y + 6}
                  className={`fill-ink ${LABEL_CLASS}`}
                >
                  {tag.note}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <StopNames />
    </div>
  );
}

function StopNames(): JSX.Element {
  return (
    <div className="relative h-11 w-full max-w-[26rem] sm:h-6">
      {ROUTE_STOPS.map((stop, index) => {
        const anchor = stopAnchor(index);
        const shift =
          anchor === "start"
            ? "-translate-x-2"
            : anchor === "end"
              ? "-translate-x-[calc(100%-0.5rem)]"
              : "-translate-x-1/2";
        const row = index % 2 === 1 ? "top-5 sm:top-0" : "top-0";
        return (
          <span
            key={stop.label}
            className={`absolute font-semibold text-sm ${row} ${shift} ${stop.label === "Sort" ? "text-line" : "text-ink"}`}
            style={{ left: `${(stop.x / 400) * 100}%` }}
          >
            {stop.label}
          </span>
        );
      })}
    </div>
  );
}

export function BenefitRoute(): JSX.Element {
  return (
    <TaggedRoute
      label="Who benefits most"
      tags={[
        { x: 370, text: "1", suffix: "st", pointsTo: 370 },
        {
          x: 200,
          text: "2",
          suffix: "nd",
          pointsTo: 200,
          note: "Volunteers",
        },
        { x: 30, text: "3", suffix: "rd", pointsTo: 30 },
      ]}
    />
  );
}

export function ChangesRoute(): JSX.Element {
  return (
    <TaggedRoute
      label="Where each change helps"
      tags={[
        { x: 97, text: "1", pointsTo: 115 },
        { x: 133, text: "4", pointsTo: 115 },
        { x: 200, text: "3", pointsTo: 200 },
        { x: 370, text: "2", pointsTo: 370 },
      ]}
    />
  );
}

function storagePath(x: number, width: number): string {
  const middle = x + width / 2;
  return `M ${x} 26 L ${middle} 8 L ${x + width} 26 L ${x + width} 76 L ${x} 76 Z`;
}

export function StorageFull(): JSX.Element {
  const width = 64;
  const full = [4, 80, 156];
  return (
    <div aria-hidden="true" className="w-full max-w-[26rem] space-y-2">
      <svg viewBox="0 0 400 84" className="h-auto w-full overflow-visible">
        {full.map((x) => (
          <path
            key={`${x}`}
            d={storagePath(x, width)}
            className="fill-ink stroke-ink"
            strokeWidth={2}
            strokeLinejoin="round"
          />
        ))}
        <line
          x1={230}
          x2={258}
          y1={46}
          y2={46}
          className="stroke-ink"
          strokeWidth={2}
          strokeLinecap="round"
        />
        <path
          d="M 252 40 L 260 46 L 252 52"
          className="fill-none stroke-ink"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={storagePath(270, 112)}
          className="fill-none stroke-muted"
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </svg>
      <div className="grid grid-cols-[150fr_76fr_174fr] text-center font-semibold text-sm leading-snug">
        <span className="text-ink">Last two times</span>
        <span className="text-ink">This time</span>
        <span className="text-muted">another person's garage</span>
      </div>
    </div>
  );
}

const SHIRT_PATH =
  "M 14 5 L 7 9 L 2 18 L 9 22 L 11 19 L 11 40 L 33 40 L 33 19 L 35 22 L 42 18 L 37 9 L 30 5 C 28 9, 16 9, 14 5 Z";

function StainIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="size-14">
      <path
        d={SHIRT_PATH}
        className="fill-none stroke-ink"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        d="M 20 20 C 25 17, 30 21, 28 26 C 31 30, 26 35, 21 32 C 16 35, 13 29, 16 26 C 14 22, 16 19, 20 20 Z"
        className="fill-ink"
      />
    </svg>
  );
}

function HoleIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="size-14">
      <path
        d={SHIRT_PATH}
        className="fill-ink stroke-ink"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        d="M 20 26 C 22 23.5, 26 23, 28.5 24.5 L 27.5 26.5 L 30 27.5 C 30.5 31, 28 34, 24.5 34.5 L 25 32.5 L 22 33.5 C 19.5 32, 18.5 29, 20 26 Z"
        className="fill-ground"
      />
    </svg>
  );
}

function MissingPartIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="size-14">
      <rect x={4} y={4} width={16} height={16} rx={2} className="fill-ink" />
      <rect x={24} y={4} width={16} height={16} rx={2} className="fill-ink" />
      <rect x={4} y={24} width={16} height={16} rx={2} className="fill-ink" />
      <rect
        x={25}
        y={25}
        width={14}
        height={14}
        rx={2}
        className="fill-none stroke-muted [stroke-dasharray:4_3]"
        strokeWidth={2}
      />
    </svg>
  );
}

export function CheckBeforeYouGive(): JSX.Element {
  const checks = [
    { label: "stains", icon: <StainIcon /> },
    { label: "holes", icon: <HoleIcon /> },
    { label: "missing parts", icon: <MissingPartIcon /> },
  ];
  return (
    <ul
      aria-hidden="true"
      className="grid gap-y-5 sm:flex sm:flex-wrap sm:gap-x-12 sm:gap-y-6"
    >
      {checks.map((check) => (
        <li key={check.label} className="flex items-center gap-4">
          {check.icon}
          <span className="font-semibold text-ink text-xl tracking-tight">
            {check.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ThrownOutHalved(): JSX.Element {
  const rows = [
    { label: "Before", share: 1 },
    { label: "After", share: 0.5 },
  ];
  return (
    <div aria-hidden="true" className="space-y-3">
      <IllustrationLabel text="Donations thrown out" />
      <dl className="space-y-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[7.5rem_1fr] items-center gap-4"
          >
            <dt className="font-medium text-muted">{row.label}</dt>
            <dd className="flex items-center gap-3">
              <span
                className="h-4 rounded-full bg-ink"
                style={{ width: `${row.share * 80}%` }}
              />
              {row.share < 1 ? (
                <span className="font-semibold text-ink">half</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
