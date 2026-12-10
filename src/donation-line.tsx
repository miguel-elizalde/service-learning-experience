import { type JSX, useEffect, useLayoutEffect, useRef, useState } from "react";

export interface Station {
  readonly id: string;
  readonly label: string;
  readonly slow: boolean;
}

interface Stop extends Station {
  readonly y: number;
}

interface Geometry {
  readonly width: number;
  readonly height: number;
  readonly stops: readonly Stop[];
}

const ANCHOR = 0.62;
const SAMPLES = 600;
const COIL_PERIOD = 110;

function buildLinePath(geometry: Geometry, amplitude: number): string {
  const x = geometry.width / 2;
  const parts = [`M ${x} 0`];
  geometry.stops.forEach((stop, index) => {
    const next = geometry.stops[index + 1];
    parts.push(`L ${x} ${stop.y}`);
    if (!stop.slow || next === undefined) {
      return;
    }
    const start = stop.y + 40;
    const end = next.y - 40;
    const turns = Math.max(2, Math.floor((end - start) / COIL_PERIOD));
    const step = (end - start) / turns;
    parts.push(`L ${x} ${start}`);
    Array.from({ length: turns }, (_, turn) => turn).forEach((turn) => {
      const top = start + turn * step;
      const side = turn % 2 === 0 ? amplitude : -amplitude;
      parts.push(
        `C ${x + side} ${top}, ${x + side} ${top + step}, ${x} ${top + step}`,
      );
    });
  });
  parts.push(`L ${x} ${geometry.height}`);
  return parts.join(" ");
}

function measureGeometry(
  container: HTMLElement,
  track: HTMLElement,
  stations: readonly Station[],
): Geometry {
  const top = container.getBoundingClientRect().top;
  const stops = stations.flatMap((station) => {
    const element = document.getElementById(`${station.id}-title`);
    if (element === null) {
      return [];
    }
    return [{ ...station, y: element.getBoundingClientRect().top - top + 24 }];
  });
  return {
    width: track.clientWidth,
    height: container.scrollHeight,
    stops,
  };
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function attachLineProgress(
  path: SVGPathElement,
  container: HTMLElement,
  geometry: Geometry,
  onActive: (index: number) => void,
): () => void {
  const total = path.getTotalLength();
  const samples = Array.from({ length: SAMPLES + 1 }, (_, index) => {
    const length = (total * index) / SAMPLES;
    return { length, y: path.getPointAtLength(length).y };
  });
  let frame = 0;
  function drawToScrollPosition(): void {
    frame = 0;
    const anchor =
      window.innerHeight * ANCHOR - container.getBoundingClientRect().top;
    const reached = samples.findLast((sample) => sample.y <= anchor);
    const drawn = prefersReducedMotion() ? total : (reached?.length ?? 0);
    path.style.strokeDashoffset = String(total - drawn);
    const active = geometry.stops.findLastIndex((stop) => stop.y <= anchor);
    onActive(Math.max(0, active));
  }
  function scheduleDraw(): void {
    if (frame === 0) {
      frame = requestAnimationFrame(drawToScrollPosition);
    }
  }
  path.style.strokeDasharray = String(total);
  drawToScrollPosition();
  window.addEventListener("scroll", scheduleDraw, { passive: true });
  return () => {
    window.removeEventListener("scroll", scheduleDraw);
    cancelAnimationFrame(frame);
  };
}

function observeGeometry(
  container: HTMLElement,
  track: HTMLElement,
  stations: readonly Station[],
  onGeometry: (geometry: Geometry) => void,
): () => void {
  function remeasure(): void {
    onGeometry(measureGeometry(container, track, stations));
  }
  const observer = new ResizeObserver(remeasure);
  observer.observe(container);
  document.fonts.addEventListener("loadingdone", remeasure);
  window.addEventListener("load", remeasure);
  return () => {
    observer.disconnect();
    window.removeEventListener("load", remeasure);
    document.fonts.removeEventListener("loadingdone", remeasure);
  };
}

export function DonationLine({
  container,
  stations,
  active,
  onActive,
}: {
  readonly container: HTMLElement | null;
  readonly stations: readonly Station[];
  readonly active: number;
  readonly onActive: (index: number) => void;
}): JSX.Element {
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    return container === null || track === null
      ? undefined
      : observeGeometry(container, track, stations, setGeometry);
  }, [container, stations]);

  useEffect(() => {
    const path = pathRef.current;
    return path === null || container === null || geometry === null
      ? undefined
      : attachLineProgress(path, container, geometry, onActive);
  }, [container, geometry, onActive]);

  const narrow = geometry !== null && geometry.width < 80;
  const d = geometry === null ? "" : buildLinePath(geometry, narrow ? 9 : 56);

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-7 md:right-0 md:left-auto md:w-56"
    >
      {geometry === null ? null : (
        <svg
          width={geometry.width}
          height={geometry.height}
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          fill="none"
          className="overflow-visible"
        >
          <path
            d={d}
            className="stroke-rule"
            strokeWidth={narrow ? 2 : 3}
            strokeLinecap="round"
            strokeDasharray="1 10"
          />
          <path
            ref={pathRef}
            d={d}
            className="stroke-line"
            strokeWidth={narrow ? 3 : 5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {geometry.stops.map((stop, index) => (
            <g key={stop.id}>
              <circle
                cx={geometry.width / 2}
                cy={stop.y}
                r={stop.slow ? 11 : 8}
                strokeWidth={narrow ? 3 : 4}
                className={
                  index <= active
                    ? "fill-line stroke-line transition-colors duration-500"
                    : "fill-ground stroke-rule transition-colors duration-500"
                }
              />
              <text
                x={geometry.width / 2 + 22}
                y={stop.y + 5}
                className={
                  index <= active
                    ? "hidden fill-ink font-semibold text-[15px] md:block"
                    : "hidden fill-muted font-medium text-[15px] md:block"
                }
              >
                {stop.label}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
