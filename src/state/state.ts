import { createInterface, type Interface } from "node:readline/promises";
import {
  type CommandRegistry,
  getCommandRegistry,
} from "../command/command.ts";
import { helpCommand } from "../command/help-command.ts";
import { exitCommand } from "../command/exit-command.ts";
import { createCompleter } from "./readline-completer.ts";
import { PokeAPI, type ShallowLocation } from "../api/poke-api.ts";
import { mapCommand } from "../command/map-command.ts";

type PokeMap = {
  previous: string | null;
  next: string | null;
  locations: ShallowLocation[] | null;
};

export type State = {
  interface: Interface;
  commandRegistry: CommandRegistry;
  pokeAPI: PokeAPI;
  map: PokeMap;
};

function initState(): State {
  const commandRegistry = getCommandRegistry();
  commandRegistry.registerCommand(helpCommand);
  commandRegistry.registerCommand(exitCommand);
  commandRegistry.registerCommand(mapCommand);

  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
    completer: createCompleter(commandRegistry),
  });

  const pokeAPI = new PokeAPI();

  return {
    interface: readline,
    commandRegistry: commandRegistry,
    pokeAPI: pokeAPI,
    map: {
      previous: null,
      next: null,
      locations: null,
    },
  };
}

let state: State;
export function getState(): State {
  if (!state) {
    state = initState();
  }
  return state;
}
