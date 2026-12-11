import { setTimeout as sleep } from "node:timers/promises";
import {
  isRecord,
  PageCheckError,
  type PageSession,
  withBuiltPage,
} from "./devtools.ts";

const PREVIEW_PORT = 4198;
const DEBUG_PORT = 9398;
const CHROME = process.argv[2] ?? "google-chrome-stable";
const MAX_HEADER_SHARE = 0.25;

interface Viewport {
  readonly width: number;
  readonly height: number;
}

interface Measurement {
  readonly headerHeight: number;
  readonly progressShown: boolean;
  readonly familiesAtCritical: boolean;
  readonly familiesAtCall: boolean;
}

const VIEWPORTS: readonly Viewport[] = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 844, height: 390 },
];

const MEASURE = `(async () => {
  const settle = () => new Promise((done) => setTimeout(done, 500));
  const familiesReached = () =>
    [...document.querySelectorAll("header svg, aside svg")]
      .map((svg) => [...svg.querySelectorAll("circle")].at(-1))
      .filter((circle) => circle !== undefined)
      .every((circle) => circle.classList.contains("fill-line"));
  const critical = [...document.querySelectorAll("#finish h3")].find(
    (heading) => heading.textContent === "Critical thinking",
  );
  critical.scrollIntoView({ block: "center", behavior: "instant" });
  await settle();
  const familiesAtCritical = familiesReached();
  const call = [...document.querySelectorAll("#finish p")].find((paragraph) =>
    paragraph.textContent.includes("Check for stains"),
  );
  call.scrollIntoView({ block: "center", behavior: "instant" });
  await settle();
  const familiesAtCall = familiesReached();
  const progress = document.querySelector(".progress");
  return {
    headerHeight: document.querySelector("header").getBoundingClientRect().height,
    progressShown: progress !== null && getComputedStyle(progress).display !== "none",
    familiesAtCritical,
    familiesAtCall,
  };
})()`;

function parseMeasurement(value: unknown): Measurement {
  if (
    isRecord(value) &&
    typeof value.headerHeight === "number" &&
    typeof value.progressShown === "boolean" &&
    typeof value.familiesAtCritical === "boolean" &&
    typeof value.familiesAtCall === "boolean"
  ) {
    return {
      headerHeight: value.headerHeight,
      progressShown: value.progressShown,
      familiesAtCritical: value.familiesAtCritical,
      familiesAtCall: value.familiesAtCall,
    };
  }
  throw new PageCheckError(`Unexpected measurement: ${JSON.stringify(value)}`);
}

function problemsIn(
  viewport: Viewport,
  measurement: Measurement,
): readonly string[] {
  const size = `${viewport.width}x${viewport.height}`;
  const share = measurement.headerHeight / viewport.height;
  const wantsProgress = viewport.width >= 1024;
  return [
    share > MAX_HEADER_SHARE
      ? `${size}: header is ${Math.round(measurement.headerHeight)}px, ${Math.round(share * 100)}% of the screen`
      : "",
    measurement.progressShown === wantsProgress
      ? ""
      : `${size}: progress bar ${wantsProgress ? "missing" : "shown under the route strip"}`,
    measurement.familiesAtCritical
      ? `${size}: Families reached while Critical thinking is centered`
      : "",
    measurement.familiesAtCall
      ? ""
      : `${size}: Families not reached while the call to action is centered`,
  ].filter((problem) => problem !== "");
}

async function measureAllViewports({
  send,
  evaluate,
}: PageSession): Promise<readonly string[]> {
  const problems: string[] = [];
  for (const viewport of VIEWPORTS) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.width < 1024,
    });
    await send("Page.reload");
    await sleep(2000);
    problems.push(
      ...problemsIn(viewport, parseMeasurement(await evaluate(MEASURE))),
    );
  }
  return problems;
}

async function main(): Promise<void> {
  const problems = await withBuiltPage(
    { previewPort: PREVIEW_PORT, debugPort: DEBUG_PORT, chrome: CHROME },
    measureAllViewports,
  );
  if (problems.length > 0) {
    console.error(problems.join("\n"));
    process.exitCode = 1;
    return;
  }
  console.log(
    `Header, progress and ending fit at ${VIEWPORTS.map((viewport) => `${viewport.width}x${viewport.height}`).join(", ")}`,
  );
}

await main();
