import { type CLICommand } from "./command.ts";
import { type State } from "../state/state.ts";

export const catchCommand: CLICommand = {
  name: "catch",
  description: "Catch a pokemon",
  callback: async (state: State, ...args: string[]) => {
    const pokemonName = args[0];
    if (!pokemonName) {
      console.log("Please provide a pokemon name");
      return;
    }
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

    const baseExperience = pokemon.base_experience;
    const catchThreshold = Math.min(1, 0 + baseExperience / 150);

    const random = Math.random();
    if (random >= catchThreshold) {
      console.log(`${pokemon.name} caught!`);
      state.pokedex.addPokemon(pokemon);
    } else {
      console.log(`${pokemon.name} escaped!`);
    }
  },
};
