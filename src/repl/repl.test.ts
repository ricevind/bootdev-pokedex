import { describe, expect, test, beforeEach, vi } from "vitest";
import { cleanInput } from "./repl.ts";
import { ChildProcess, spawn } from "node:child_process";
import { afterEach } from "node:test";

describe.each([
  {
    input: "  hello   world  ",
    expected: ["hello", "world"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected ${expected}`, () => {
    expect(cleanInput(input)).toEqual(expected);
  });
});

function observeProcess(process: ChildProcess) {
  let closePromise: Promise<void>;
  let closeResolve: () => void;

  let messagePromise: Promise<void>;
  let messageResolve: () => void;

  let messageResolveTimeout: NodeJS.Timeout;

  messagePromise = new Promise((res) => {
    messageResolve = res;
  });

  closePromise = new Promise((res) => {
    closeResolve = res;
  });

  const api = {
    stdout: "",
    sendMessage: function sendMessage(message: string) {
      process.stdin?.write(message);
      api.message = new Promise((res) => {
        messageResolve = res;
        if (messageResolveTimeout) {
          clearTimeout(messageResolveTimeout);
        }
      });
    },
    done: closePromise,
    message: messagePromise,
  };

  process.stderr?.on("data", (data: Buffer) => {
    throw new Error(`Error in repl: ${data.toString()}`);
  });

  process.stdout
    ?.on("data", (data: Buffer) => {
      api.stdout = api.stdout.concat(data.toString());
      clearTimeout(messageResolveTimeout);
      messageResolveTimeout = setTimeout(() => {
        messageResolve();
      }, 100);
    })
    .on("close", () => {
      closeResolve();
    });

  return api;
}

describe("repl", () => {
  let replProcess: ChildProcess;

  beforeEach(() => {
    replProcess = spawn("node", ["./src/repl/repl.process.ts"], {
      stdio: "pipe",
    });
  });

  afterEach(() => {
    if (replProcess) {
      if (replProcess.killed) {
        return;
      }

      replProcess.kill();
    }
  });

  test("it exists", () => {
    expect(replProcess).toBeDefined();
  });

  test("it logs entry message", async () => {
    const processApi = observeProcess(replProcess);

    await processApi.message;

    expect(processApi.stdout).toContain("Starting REPL for testing");
  });

  test("it don't exit until killed", async () => {
    const processApi = observeProcess(replProcess);

    await processApi.message;

    expect(replProcess.killed).toBe(false);

    setTimeout(() => {
      replProcess.kill();
    }, 500);

    await vi.waitUntil(() => {
      return replProcess.killed;
    });

    await processApi.done;

    expect(replProcess.killed).toBe(true);
  });

  test("it prompts for input", async () => {
    const processApi = observeProcess(replProcess);

    await processApi.message;

    expect(processApi.stdout).toContain("Pokedex > ");
  });
});
