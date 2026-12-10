import { type JSX, useEffect, useRef, useState } from "react";

export type Orientation = "vertical" | "horizontal";

export interface RoutePosition {
  readonly vertical: number;
  readonly horizontal: number;
}

export interface JourneyStop {
  readonly label: string;
  readonly detail: string;
  readonly at: RoutePosition;
}

export interface ScrollKey {
  readonly anchorId: string;
  readonly at: RoutePosition;
}

interface Layout {
  readonly width: number;
  readonly height: number;
  readonly cross: number;
  readonly length: number;
  readonly coilStart: number;
  readonly coilEnd: number;
  readonly amplitude: number;
}

interface Progress {
  readonly drawn: number;
  readonly total: number;
  readonly stopLengths: readonly number[];
}

interface Sample {
  readonly length: number;
  readonly along: number;
}

const LAYOUTS: Readonly<Record<Orientation, Layout>> = {
  vertical: {
    width: 240,
    height: 640,
    cross: 40,
    length: 640,
    coilStart: 300,
    coilEnd: 420,
    amplitude: 30,
  },
  horizontal: {
    width: 360,
    height: 28,
    cross: 14,
    length: 360,
    coilStart: 175,
    coilEnd: 235,
    amplitude: 9,
  },
};

const COIL_TURNS = 8;
const ANCHOR = 0.6;
const ANCHOR_MAX = 480;
const SAMPLES = 400;

function routePoint(
  orientation: Orientation,
  along: number,
  across: number,
): string {
  return orientation === "vertical"
    ? `${across} ${along}`
    : `${along} ${across}`;
}

function buildRoutePath(orientation: Orientation): string {
  const layout = LAYOUTS[orientation];
  const step = (layout.coilEnd - layout.coilStart) / COIL_TURNS;
  const coil = Array.from({ length: COIL_TURNS }, (_, turn) => {
    const start = layout.coilStart + turn * step;
    const side =
      layout.cross + (turn % 2 === 0 ? layout.amplitude : -layout.amplitude);
    return `C ${routePoint(orientation, start, side)}, ${routePoint(orientation, start + step, side)}, ${routePoint(orientation, start + step, layout.cross)}`;
  });
  return [
    `M ${routePoint(orientation, 0, layout.cross)}`,
    `L ${routePoint(orientation, layout.coilStart, layout.cross)}`,
    ...coil,
    `L ${routePoint(orientation, layout.length, layout.cross)}`,
  ].join(" ");
}

function lengthAt(samples: readonly Sample[], along: number): number {
  return samples.find((sample) => sample.along >= along)?.length ?? 0;
}

function documentTop(id: string): number | undefined {
  const element = document.getElementById(id);
  return element === null
    ? undefined
    : element.getBoundingClientRect().top + window.scrollY;
}

function drawnLengthForScroll(
  orientation: Orientation,
  keys: readonly ScrollKey[],
  samples: readonly Sample[],
  total: number,
): number {
  const position =
    window.scrollY + Math.min(window.innerHeight * ANCHOR, ANCHOR_MAX);
  const anchored = keys.flatMap((key) => {
    const top = documentTop(key.anchorId);
    return top === undefined
      ? []
      : [{ top, length: lengthAt(samples, key.at[orientation]) }];
  });
  const points = [
    ...anchored,
    { top: document.documentElement.scrollHeight, length: total },
  ];
  const nextIndex = points.findIndex((entry) => entry.top > position);
  const next = points[nextIndex];
  const previous = points[nextIndex - 1];
  if (nextIndex === -1) {
    return total;
  }
  if (next === undefined || previous === undefined) {
    return points[0]?.length ?? 0;
  }
  const fraction = (position - previous.top) / (next.top - previous.top);
  return previous.length + fraction * (next.length - previous.length);
}

function attachRouteProgress(
  path: SVGPathElement,
  orientation: Orientation,
  stops: readonly JourneyStop[],
  keys: readonly ScrollKey[],
  onProgress: (progress: Progress) => void,
): () => void {
  const total = path.getTotalLength();
  const samples = Array.from({ length: SAMPLES + 1 }, (_, index) => {
    const length = (total * index) / SAMPLES;
    const sampled = path.getPointAtLength(length);
    return {
      length,
      along: orientation === "vertical" ? sampled.y : sampled.x,
    };
  });
  const stopLengths = stops.map((stop) =>
    lengthAt(samples, stop.at[orientation]),
  );
  let frame = 0;
  function drawToScrollPosition(): void {
    frame = 0;
    const drawn = drawnLengthForScroll(orientation, keys, samples, total);
    onProgress({ drawn, total, stopLengths });
  }
  function scheduleDraw(): void {
    if (frame === 0) {
      frame = requestAnimationFrame(drawToScrollPosition);
    }
  }
  drawToScrollPosition();
  window.addEventListener("scroll", scheduleDraw, { passive: true });
  window.addEventListener("resize", scheduleDraw);
  return () => {
    window.removeEventListener("scroll", scheduleDraw);
    window.removeEventListener("resize", scheduleDraw);
    cancelAnimationFrame(frame);
  };
}

function labelAnchor(
  orientation: Orientation,
  index: number,
  count: number,
): "start" | "middle" | "end" {
  if (orientation === "vertical" || index === 0) {
    return "start";
  }
  return index === count - 1 ? "end" : "middle";
}

export function DonationLine({
  orientation,
  stops,
  keys,
}: {
  readonly orientation: Orientation;
  readonly stops: readonly JourneyStop[];
  readonly keys: readonly ScrollKey[];
}): JSX.Element {
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const layout = LAYOUTS[orientation];
  const vertical = orientation === "vertical";
  const d = buildRoutePath(orientation);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroDone(true);
    }, 1600);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    return path === null
      ? undefined
      : attachRouteProgress(path, orientation, stops, keys, setProgress);
  }, [orientation, stops, keys]);

  const total = progress?.total ?? 1;
  const drawn = progress?.drawn ?? 0;
  const transition = introDone
    ? " motion-safe:transition-[stroke-dashoffset] motion-safe:duration-150"
    : " motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[1400ms] motion-safe:ease-out";

  const svg = (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      fill="none"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
    >
      <path
        d={d}
        className="stroke-rule"
        strokeWidth={vertical ? 3 : 2}
        strokeLinecap="round"
        strokeDasharray={vertical ? "1 10" : "1 6"}
      />
      <path
        ref={pathRef}
        d={d}
        className={`stroke-line${progress === null ? "" : transition}`}
        strokeWidth={vertical ? 5 : 3}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ strokeDasharray: total, strokeDashoffset: total - drawn }}
      />
      {stops.map((stop, index) => {
        const along = stop.at[orientation];
        const reached = drawn >= (progress?.stopLengths[index] ?? total) - 1;
        const slow =
          along >= layout.coilStart - 20 && along <= layout.coilStart;
        const smallRadius = slow ? 6.5 : 4.5;
        const largeRadius = slow ? 13 : 9;
        const cx = vertical ? layout.cross : along;
        const cy = vertical ? along : layout.cross;
        const labelX = vertical ? cx + (slow ? 56 : 30) : cx;
        const labelY = vertical ? cy - 2 : layout.height - 4;
        return (
          <g key={stop.label}>
            <circle
              cx={cx}
              cy={cy}
              r={vertical ? largeRadius : smallRadius}
              strokeWidth={vertical ? 5 : 3}
              className={
                reached
                  ? "fill-line stroke-line motion-safe:transition-colors motion-safe:duration-500"
                  : "fill-ground stroke-rule motion-safe:transition-colors motion-safe:duration-500"
              }
            />
            {vertical ? (
              <text
                x={labelX}
                y={labelY}
                textAnchor={labelAnchor(orientation, index, stops.length)}
                className={`font-semibold ${vertical ? "text-[17px]" : "text-[12px]"} ${reached ? "fill-ink" : "fill-muted"}`}
              >
                {stop.label}
              </text>
            ) : null}
            {vertical && stop.detail !== "" ? (
              <text x={labelX} y={cy + 18} className="fill-muted text-[14px]">
                {stop.detail}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );

  if (vertical) {
    return svg;
  }
  const currentIndex = stops.findLastIndex(
    (_, index) => drawn >= (progress?.stopLengths[index] ?? total) - 1,
  );
  return (
    <div className="flex h-full w-full max-w-[22.5rem] flex-col justify-center md:max-w-[30rem]">
      <div className="aspect-[360/28] w-full">{svg}</div>
      <div className="relative h-5 w-full">
        {stops.map((stop, index) => {
          const reached = drawn >= (progress?.stopLengths[index] ?? total) - 1;
          const position = (stop.at.horizontal / layout.width) * 100;
          const anchor = labelAnchor(orientation, index, stops.length);
          const shift =
            anchor === "start"
              ? "translate-x-0"
              : anchor === "end"
                ? "-translate-x-full"
                : "-translate-x-1/2";
          return (
            <span
              key={stop.label}
              className={`absolute top-0 font-semibold text-xs ${shift} ${reached ? "text-ink" : "text-muted"} ${index === currentIndex || stop.label === "Sort" ? "" : "max-[380px]:hidden"}`}
              style={{ left: `${position}%` }}
            >
              {stop.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
