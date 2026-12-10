import { type ChildProcess, spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const PREVIEW_PORT = 4199;
const DEBUG_PORT = 9399;
const PAGE_URL = `http://localhost:${PREVIEW_PORT}/service-learning-experience/`;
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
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

async function waitForUrl(url: string): Promise<void> {
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(1000) });
      if (response.ok) {
        return;
      }
    } catch (error: unknown) {
      if (!(error instanceof Error)) {
        throw error;
      }
    }
    await sleep(250);
  }
  throw new MenuCheckError(`Timed out waiting for ${url}`);
}

async function pageWebSocketUrl(): Promise<string> {
  const response = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`, {
    signal: AbortSignal.timeout(2000),
  });
  const targets: unknown = await response.json();
  if (!Array.isArray(targets)) {
    throw new MenuCheckError("DevTools target list is not an array");
  }
  const list: readonly unknown[] = targets;
  const page = list.find(
    (target) => isRecord(target) && target.type === "page",
  );
  if (!isRecord(page) || typeof page.webSocketDebuggerUrl !== "string") {
    throw new MenuCheckError("No page target in DevTools");
  }
  return page.webSocketDebuggerUrl;
}

function connect(
  url: string,
): Promise<(method: string, params?: object) => Promise<unknown>> {
  const socket = new WebSocket(url);
  const pending = new Map<number, (result: unknown) => void>();
  let nextId = 0;
  socket.addEventListener("message", (event) => {
    const message: unknown = JSON.parse(String(event.data));
    if (isRecord(message) && typeof message.id === "number") {
      pending.get(message.id)?.(message.result);
      pending.delete(message.id);
    }
  });
  function send(method: string, params: object = {}): Promise<unknown> {
    nextId += 1;
    const id = nextId;
    return new Promise((resolve) => {
      pending.set(id, resolve);
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  return new Promise((resolve, reject) => {
    socket.addEventListener("open", () => {
      resolve(send);
    });
    socket.addEventListener("error", () => {
      reject(new MenuCheckError("DevTools socket failed"));
    });
  });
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

async function measureAllWidths(): Promise<readonly string[]> {
  const send = await connect(await pageWebSocketUrl());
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
    const result = await send("Runtime.evaluate", {
      expression: MEASURE_MENU,
      awaitPromise: true,
      returnByValue: true,
    });
    const value =
      isRecord(result) && isRecord(result.result)
        ? result.result.value
        : undefined;
    problems.push(...problemsIn(parseMeasurement(value)));
  }
  return problems;
}

function stop(child: ChildProcess): void {
  if (child.exitCode === null) {
    child.kill("SIGTERM");
  }
}

async function main(): Promise<void> {
  const profile = mkdtempSync(join(tmpdir(), "check-menu-"));
  const preview = spawn(
    "pnpm",
    ["exec", "vite", "preview", "--port", String(PREVIEW_PORT), "--strictPort"],
    { stdio: "ignore" },
  );
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      `--remote-debugging-port=${DEBUG_PORT}`,
      `--user-data-dir=${profile}`,
      PAGE_URL,
    ],
    { stdio: "ignore" },
  );
  try {
    await waitForUrl(PAGE_URL);
    await waitForUrl(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
    const problems = await measureAllWidths();
    if (problems.length > 0) {
      console.error(problems.join("\n"));
      process.exitCode = 1;
      return;
    }
    console.log(`Sections menu fits at ${WIDTHS.join(", ")}px`);
  } finally {
    stop(chrome);
    stop(preview);
    rmSync(profile, { recursive: true, force: true });
  }
}

await main();
