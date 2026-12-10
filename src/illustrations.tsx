import type { JSX } from "react";

interface RouteStop {
  readonly label: string;
  readonly x: number;
}

interface RouteTag {
  readonly x: number;
  readonly text: string;
  readonly note?: string;
}

const ROUTE_STOPS: readonly RouteStop[] = [
  { label: "Stores", x: 24 },
  { label: "Pickup", x: 112 },
  { label: "Sort", x: 200 },
  { label: "Storage", x: 288 },
  { label: "Families", x: 376 },
];

const LINE_Y = 60;

function stopAnchor(index: number): "start" | "middle" | "end" {
  if (index === 0) {
    return "start";
  }
  return index === ROUTE_STOPS.length - 1 ? "end" : "middle";
}

function stopLabelX(stop: RouteStop, index: number): number {
  if (index === 0) {
    return stop.x - 10;
  }
  return index === ROUTE_STOPS.length - 1 ? stop.x + 10 : stop.x;
}

function TaggedRoute({
  tags,
}: {
  readonly tags: readonly RouteTag[];
}): JSX.Element {
  return (
    <svg
      viewBox="0 0 400 96"
      aria-hidden="true"
      className="h-auto w-full max-w-[28rem] overflow-visible"
    >
      <line
        x1={ROUTE_STOPS[0]?.x}
        x2={ROUTE_STOPS.at(-1)?.x}
        y1={LINE_Y}
        y2={LINE_Y}
        className="stroke-line"
        strokeWidth={3}
        strokeLinecap="round"
      />
      {ROUTE_STOPS.map((stop, index) => {
        const slow = stop.label === "Sort";
        return (
          <g key={stop.label}>
            <circle
              cx={stop.x}
              cy={LINE_Y}
              r={slow ? 9 : 6}
              strokeWidth={3}
              className={
                slow ? "fill-line stroke-line" : "fill-ground stroke-line"
              }
            />
            <text
              x={stopLabelX(stop, index)}
              y={LINE_Y + 30}
              textAnchor={stopAnchor(index)}
              className={`font-semibold text-[15px] ${slow ? "fill-line" : "fill-ink"}`}
            >
              {stop.label}
            </text>
          </g>
        );
      })}
      {tags.map((tag) => (
        <g key={`${tag.x}-${tag.text}`}>
          <line
            x1={tag.x}
            x2={tag.x}
            y1={30}
            y2={LINE_Y - 12}
            className="stroke-rule"
            strokeWidth={1.5}
          />
          <circle
            cx={tag.x}
            cy={18}
            r={12}
            strokeWidth={2}
            className="fill-ground stroke-ink"
          />
          <text
            x={tag.x}
            y={23}
            textAnchor="middle"
            className="fill-ink font-semibold text-[15px] tabular-nums"
          >
            {tag.text}
          </text>
          {tag.note === undefined ? null : (
            <text
              x={tag.x + 18}
              y={23}
              className="fill-ink font-semibold text-[15px]"
            >
              {tag.note}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function BenefitRoute(): JSX.Element {
  return (
    <TaggedRoute
      tags={[
        { x: 376, text: "1" },
        { x: 200, text: "2", note: "Volunteers" },
        { x: 24, text: "3" },
      ]}
    />
  );
}

export function ChangesRoute(): JSX.Element {
  return (
    <TaggedRoute
      tags={[
        { x: 98, text: "1" },
        { x: 126, text: "4" },
        { x: 200, text: "3" },
        { x: 376, text: "2" },
      ]}
    />
  );
}

export function StorageFull(): JSX.Element {
  const full = [
    { x: 8, label: "Before" },
    { x: 92, label: "Before" },
    { x: 176, label: "This time" },
  ];
  return (
    <svg
      viewBox="0 0 400 118"
      aria-hidden="true"
      className="h-auto w-full max-w-[28rem] overflow-visible"
    >
      {full.map((box) => (
        <g key={`${box.x}`}>
          <path
            d={`M ${box.x} 26 L ${box.x + 36} 8 L ${box.x + 72} 26 L ${box.x + 72} 76 L ${box.x} 76 Z`}
            className="fill-ink stroke-ink"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <text
            x={box.x + 36}
            y={98}
            textAnchor="middle"
            className="fill-ink font-semibold text-[15px]"
          >
            {box.label}
          </text>
        </g>
      ))}
      <line
        x1={258}
        x2={290}
        y1={46}
        y2={46}
        className="stroke-ink"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path
        d="M 284 40 L 292 46 L 284 52"
        className="fill-none stroke-ink"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 300 26 L 346 8 L 392 26 L 392 76 L 300 76 Z"
        className="fill-none stroke-muted [stroke-dasharray:5_4]"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <text
        x={346}
        y={98}
        textAnchor="middle"
        className="fill-muted font-semibold text-[15px]"
      >
        another person's
      </text>
      <text
        x={346}
        y={114}
        textAnchor="middle"
        className="fill-muted font-semibold text-[15px]"
      >
        garage
      </text>
    </svg>
  );
}

function StainIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="size-11">
      <rect
        x={3}
        y={3}
        width={38}
        height={38}
        rx={4}
        className="fill-none stroke-ink"
        strokeWidth={2.5}
      />
      <path
        d="M 18 14 C 24 10, 31 15, 29 21 C 33 25, 28 32, 22 30 C 16 34, 11 27, 14 22 C 11 18, 14 14, 18 14 Z"
        className="fill-ink"
      />
    </svg>
  );
}

function HoleIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="size-11">
      <rect x={3} y={3} width={38} height={38} rx={4} className="fill-ink" />
      <path
        d="M 15 17 L 19 14 L 22 16 L 26 13 L 29 17 L 31 21 L 29 24 L 31 28 L 26 31 L 22 29 L 18 31 L 14 27 L 15 23 L 12 20 Z"
        className="fill-ground"
      />
    </svg>
  );
}

function MissingPartIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="size-11">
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
    <ul aria-hidden="true" className="flex flex-wrap gap-x-10 gap-y-4">
      {checks.map((check) => (
        <li key={check.label} className="flex items-center gap-3">
          {check.icon}
          <span className="font-semibold text-base text-ink">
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
      <p className="font-semibold text-ink text-sm">Donations thrown out</p>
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
