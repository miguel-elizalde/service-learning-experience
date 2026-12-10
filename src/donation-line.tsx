import { type JSX, useEffect, useRef, useState } from "react";

export interface JourneyStop {
  readonly label: string;
  readonly detail: string;
  readonly y: number;
}

export interface ScrollKey {
  readonly anchorId: string;
  readonly y: number;
}

interface Progress {
  readonly drawn: number;
  readonly total: number;
  readonly stopLengths: readonly number[];
}

interface Sample {
  readonly length: number;
  readonly y: number;
}

const WIDTH = 240;
const HEIGHT = 640;
const X = 40;
const COIL_TOP = 300;
const COIL_BOTTOM = 420;
const COIL_TURNS = 4;
const COIL_AMPLITUDE = 30;
const ANCHOR = 0.6;
const SAMPLES = 400;

function buildRoutePath(): string {
  const step = (COIL_BOTTOM - COIL_TOP) / COIL_TURNS;
  const coil = Array.from({ length: COIL_TURNS }, (_, turn) => {
    const top = COIL_TOP + turn * step;
    const side = turn % 2 === 0 ? COIL_AMPLITUDE : -COIL_AMPLITUDE;
    return `C ${X + side} ${top}, ${X + side} ${top + step}, ${X} ${top + step}`;
  });
  return [`M ${X} 0`, `L ${X} ${COIL_TOP}`, ...coil, `L ${X} ${HEIGHT}`].join(
    " ",
  );
}

function lengthAtY(samples: readonly Sample[], y: number): number {
  return samples.find((sample) => sample.y >= y)?.length ?? 0;
}

function documentTop(id: string): number | undefined {
  const element = document.getElementById(id);
  return element === null
    ? undefined
    : element.getBoundingClientRect().top + window.scrollY;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function drawnLengthForScroll(
  keys: readonly ScrollKey[],
  samples: readonly Sample[],
  total: number,
): number {
  const position = window.scrollY + window.innerHeight * ANCHOR;
  const anchored = keys.flatMap((key) => {
    const top = documentTop(key.anchorId);
    return top === undefined
      ? []
      : [{ top, length: lengthAtY(samples, key.y) }];
  });
  const points = [
    ...anchored,
    { top: document.documentElement.scrollHeight, length: total },
  ];
  const nextIndex = points.findIndex((point) => point.top > position);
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
  stops: readonly JourneyStop[],
  keys: readonly ScrollKey[],
  onProgress: (progress: Progress) => void,
): () => void {
  const total = path.getTotalLength();
  const samples = Array.from({ length: SAMPLES + 1 }, (_, index) => {
    const length = (total * index) / SAMPLES;
    return { length, y: path.getPointAtLength(length).y };
  });
  const stopLengths = stops.map((stop) => lengthAtY(samples, stop.y));
  let frame = 0;
  function drawToScrollPosition(): void {
    frame = 0;
    const drawn = prefersReducedMotion()
      ? total
      : drawnLengthForScroll(keys, samples, total);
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

export function DonationLine({
  stops,
  keys,
}: {
  readonly stops: readonly JourneyStop[];
  readonly keys: readonly ScrollKey[];
}): JSX.Element {
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const d = buildRoutePath();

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
      : attachRouteProgress(path, stops, keys, setProgress);
  }, [stops, keys]);

  const total = progress?.total ?? 1;
  const drawn = progress?.drawn ?? 0;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      fill="none"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
    >
      <path
        d={d}
        className="stroke-rule"
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray="1 10"
      />
      <path
        ref={pathRef}
        d={d}
        className={
          progress === null
            ? "stroke-line"
            : "stroke-line motion-safe:transition-[stroke-dashoffset] motion-safe:ease-out" +
              (introDone
                ? " motion-safe:duration-150"
                : " motion-safe:duration-[1400ms]")
        }
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ strokeDasharray: total, strokeDashoffset: total - drawn }}
      />
      {stops.map((stop, index) => {
        const reached = drawn >= (progress?.stopLengths[index] ?? total) - 1;
        const slow = stop.y >= COIL_TOP - 40 && stop.y <= COIL_BOTTOM;
        const labelX = X + (slow ? 56 : 30);
        return (
          <g key={stop.label}>
            <circle
              cx={X}
              cy={stop.y}
              r={slow ? 13 : 9}
              strokeWidth={5}
              className={
                reached
                  ? "fill-line stroke-line transition-colors duration-500"
                  : "fill-ground stroke-rule transition-colors duration-500"
              }
            />
            <text
              x={labelX}
              y={stop.y - 2}
              className={
                reached
                  ? "fill-ink font-semibold text-[17px]"
                  : "fill-muted font-semibold text-[17px]"
              }
            >
              {stop.label}
            </text>
            <text x={labelX} y={stop.y + 18} className="fill-muted text-[14px]">
              {stop.detail}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
