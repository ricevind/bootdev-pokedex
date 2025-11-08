import type { CommandRegistry } from "../command/command.ts";
import type { Completer } from "node:readline/promises";

export const createCompleter =
  (commandRegistry: CommandRegistry): Completer =>
  (line: string) => {
    let hints: string[] = [];
    for (const command of commandRegistry) {
      if (command.name.startsWith(line)) {
        hints.push(command.name);
      }
    }
    return [hints, line];
  };
