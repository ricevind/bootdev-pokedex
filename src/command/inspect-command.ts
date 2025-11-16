import { type CLICommand } from "./command.ts";
import { type State } from "../state/state.ts";

export const inspectCommand: CLICommand = {
  name: "inspect",
  description: "Inspect a pokemon",
  callback: async (state: State, ...args: string[]) => {
    const pokemonName = args[0];
    if (!pokemonName) {
      console.log("Please provide a pokemon name to inspect");
      return;
    }

    const pokemon = state.pokedex.getPokemon(pokemonName);
    if (!pokemon) {
      console.log(`Pokemon ${pokemonName} not found in the pokedex`);
      return;
    }

    console.log(`Name: ${pokemon.name}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Height: ${pokemon.height}`);

    console.log("Stats:");
    for (const stat of pokemon.stats) {
      console.log(`- ${stat.stat.name}: ${stat.base_stat}`);
    }

    console.log("Types:");
    for (const type of pokemon.types) {
      console.log(`- ${type.type.name}`);
    }
  },
};
