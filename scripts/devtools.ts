import { type ChildProcess, spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

export class PageCheckError extends Error {
  override name = "PageCheckError";
}

export type Send = (method: string, params?: object) => Promise<unknown>;

export interface PageSession {
  readonly send: Send;
  readonly evaluate: (expression: string) => Promise<unknown>;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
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
  throw new PageCheckError(`Timed out waiting for ${url}`);
}

async function pageWebSocketUrl(debugPort: number): Promise<string> {
  const response = await fetch(`http://127.0.0.1:${debugPort}/json/list`, {
    signal: AbortSignal.timeout(2000),
  });
  const targets: unknown = await response.json();
  if (!Array.isArray(targets)) {
    throw new PageCheckError("DevTools target list is not an array");
  }
  const list: readonly unknown[] = targets;
  const page = list.find(
    (target) => isRecord(target) && target.type === "page",
  );
  if (!isRecord(page) || typeof page.webSocketDebuggerUrl !== "string") {
    throw new PageCheckError("No page target in DevTools");
  }
  return page.webSocketDebuggerUrl;
}

function connect(url: string): Promise<Send> {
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
      reject(new PageCheckError("DevTools socket failed"));
    });
  });
}

function stop(child: ChildProcess): void {
  if (child.exitCode === null) {
    child.kill("SIGTERM");
  }
}

export async function withBuiltPage<T>(
  options: {
    readonly previewPort: number;
    readonly debugPort: number;
    readonly chrome: string;
  },
  run: (session: PageSession) => Promise<T>,
): Promise<T> {
  const pageUrl = `http://localhost:${options.previewPort}/service-learning-experience/`;
  const profile = mkdtempSync(join(tmpdir(), "page-check-"));
  const preview = spawn(
    "pnpm",
    [
      "exec",
      "vite",
      "preview",
      "--port",
      String(options.previewPort),
      "--strictPort",
    ],
    { stdio: "ignore" },
  );
  const chrome = spawn(
    options.chrome,
    [
      "--headless=new",
      "--disable-gpu",
      `--remote-debugging-port=${options.debugPort}`,
      `--user-data-dir=${profile}`,
      pageUrl,
    ],
    { stdio: "ignore" },
  );
  try {
    await waitForUrl(pageUrl);
    await waitForUrl(`http://127.0.0.1:${options.debugPort}/json/version`);
    const send = await connect(await pageWebSocketUrl(options.debugPort));
    async function evaluate(expression: string): Promise<unknown> {
      const result = await send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      return isRecord(result) && isRecord(result.result)
        ? result.result.value
        : undefined;
    }
    return await run({ send, evaluate });
  } finally {
    stop(chrome);
    stop(preview);
    rmSync(profile, { recursive: true, force: true });
  }
}
