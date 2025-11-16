import { type CLICommand } from "./command.ts";
import { type State } from "../state/state.ts";

export const pokedexCommand: CLICommand = {
  name: "pokedex",
  description: "List all pokemon you have caught",
  callback: async (state: State, ..._args: string[]) => {
    const pokemonNames = state.pokedex.getAllPokemonNames();

    if (pokemonNames.length === 0) {
      console.log("Your Pokedex is empty. Catch some pokemon first!");
      return;
    }

    console.log("Your Pokedex:");
    for (const name of pokemonNames) {
      console.log(` - ${name}`);
    }
  },
};

