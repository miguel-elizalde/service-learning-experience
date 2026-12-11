import { setTimeout as sleep } from "node:timers/promises";
import { isRecord, type PageSession, withBuiltPage } from "./devtools.ts";

const PREVIEW_PORT = 4199;
const DEBUG_PORT = 9399;
const WIDTHS: readonly number[] = [320, 340, 360, 379, 390, 400];
const CHROME = process.argv[2] ?? "google-chrome-stable";

class MenuCheckError extends Error {
  override name = "MenuCheckError";
}

interface LinkBox {
  readonly text: string;
  readonly left: number;
  readonly right: number;
}

interface Measurement {
  readonly viewport: number;
  readonly scrollWidth: number;
  readonly links: readonly LinkBox[];
}

function parseLinkBox(value: unknown): LinkBox {
  if (
    isRecord(value) &&
    typeof value.text === "string" &&
    typeof value.left === "number" &&
    typeof value.right === "number"
  ) {
    return { text: value.text, left: value.left, right: value.right };
  }
  throw new MenuCheckError(`Unexpected link box: ${JSON.stringify(value)}`);
}

function parseMeasurement(value: unknown): Measurement {
  if (
    isRecord(value) &&
    typeof value.viewport === "number" &&
    typeof value.scrollWidth === "number" &&
    Array.isArray(value.links)
  ) {
    return {
      viewport: value.viewport,
      scrollWidth: value.scrollWidth,
      links: value.links.map((link) => parseLinkBox(link)),
    };
  }
  throw new MenuCheckError(`Unexpected measurement: ${JSON.stringify(value)}`);
}

const MEASURE_MENU = `(async () => {
  document.getElementById("findings-title").scrollIntoView({ block: "center", behavior: "instant" });
  await new Promise((done) => setTimeout(done, 400));
  document.querySelector("details summary").click();
  await new Promise((done) => setTimeout(done, 200));
  const links = [...document.querySelectorAll("details nav a")].map((link) => {
    const box = link.getBoundingClientRect();
    return { text: link.textContent ?? "", left: box.left, right: box.right };
  });
  return { viewport: window.innerWidth, scrollWidth: document.documentElement.scrollWidth, links };
})()`;

function problemsIn(measurement: Measurement): readonly string[] {
  const overflow =
    measurement.scrollWidth > measurement.viewport
      ? [
          `${measurement.viewport}px: page scrolls sideways (${measurement.scrollWidth}px wide)`,
        ]
      : [];
  const clipped = measurement.links
    .filter((link) => link.left < 0 || link.right > measurement.viewport)
    .map(
      (link) =>
        `${measurement.viewport}px: "${link.text}" clipped (left ${Math.round(link.left)}, right ${Math.round(link.right)})`,
    );
  const empty =
    measurement.links.length === 0
      ? [`${measurement.viewport}px: Sections menu shows no links`]
      : [];
  return [...overflow, ...clipped, ...empty];
}

async function measureAllWidths({
  send,
  evaluate,
}: PageSession): Promise<readonly string[]> {
  const problems: string[] = [];
  for (const width of WIDTHS) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 800,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await send("Page.reload");
    await sleep(1500);
    problems.push(
      ...problemsIn(parseMeasurement(await evaluate(MEASURE_MENU))),
    );
  }
  return problems;
}

async function main(): Promise<void> {
  const problems = await withBuiltPage(
    { previewPort: PREVIEW_PORT, debugPort: DEBUG_PORT, chrome: CHROME },
    measureAllWidths,
  );
  if (problems.length > 0) {
    console.error(problems.join("\n"));
    process.exitCode = 1;
    return;
  }
  console.log(`Sections menu fits at ${WIDTHS.join(", ")}px`);
}

await main();
