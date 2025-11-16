import { createInterface, type Interface } from "node:readline/promises";
import {
  type CommandRegistry,
  getCommandRegistry,
} from "../command/command.ts";
import { helpCommand } from "../command/help-command.ts";
import { exitCommand } from "../command/exit-command.ts";
import { createCompleter } from "./readline-completer.ts";
import { PokeAPI } from "../api/poke-api.ts";
import { mapCommand, mapbCommand } from "../command/map-command.ts";
import { getPokeCache, type PokeCache } from "./poke-cache.ts";
import { exploreCommand } from "../command/explore-command.ts";
import { catchCommand } from "../command/catch-command.ts";
import { inspectCommand } from "../command/inspect-command.ts";
import { pokedexCommand } from "../command/pokedex-command.ts";
import { type Pokedex, getPokedex } from "./pokedex.ts";

type PokeMap = {
  previous: string | null;
  next: string | null;
};

export type State = {
  interface: Interface;
  commandRegistry: CommandRegistry;
  pokeAPI: PokeAPI;
  map: PokeMap;
  pokeCache: PokeCache;
  pokedex: Pokedex;
};

function initState(): State {
  const commandRegistry = getCommandRegistry();
  commandRegistry.registerCommand(helpCommand);
  commandRegistry.registerCommand(exitCommand);
  commandRegistry.registerCommand(mapCommand);
  commandRegistry.registerCommand(mapbCommand);
  commandRegistry.registerCommand(exploreCommand);
  commandRegistry.registerCommand(catchCommand);
  commandRegistry.registerCommand(inspectCommand);
  commandRegistry.registerCommand(pokedexCommand);

  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
    completer: createCompleter(commandRegistry),
  });

  const pokeCache = getPokeCache();
  const pokeAPI = new PokeAPI(pokeCache);
  const pokedex = getPokedex();

  return {
    interface: readline,
    commandRegistry,
    pokeAPI,
    pokeCache,
    map: {
      previous: null,
      next: null,
    },
    pokedex,
  };
}

let state: State;
export function getState(): State {
  if (!state) {
    state = initState();
  }
  return state;
}
