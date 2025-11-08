import { createInterface, type Interface } from "node:readline/promises";
import {
  type CommandRegistry,
  getCommandRegistry,
} from "../command/command.ts";
import { helpCommand } from "../command/help-command.ts";
import { exitCommand } from "../command/exit-command.ts";
import { createCompleter } from "./readline-completer.ts";

export type State = {
  interface: Interface;
  commandRegistry: CommandRegistry;
};

function initState(): State {
  const commandRegistry = getCommandRegistry();
  commandRegistry.registerCommand(helpCommand);
  commandRegistry.registerCommand(exitCommand);

  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
    completer: createCompleter(commandRegistry),
  });

  return {
    interface: readline,
    commandRegistry: commandRegistry,
  };
}

let state: State;
export function getState(): State {
  if (!state) {
    state = initState();
  }
  return state;
}
