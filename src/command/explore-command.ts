import { type CLICommand } from "./command.ts";
import { type State } from "../state/state.ts";

export const exploreCommand: CLICommand = {
  name: "explore",
  description: "List pokemon in the current location",
  callback: async (state: State, ...args: string[]) => {
    const locationName = args[0];
    if (!locationName) {
      console.log("Please provide a location name");
      return;
    }

    console.log(`Exploring ${locationName}`);

    const location = await state.pokeAPI.fetchLocation(locationName);

    for (const pokemonEncounter of location.pokemon_encounters) {
      console.log(`${pokemonEncounter.pokemon.name}`);
    }
  },
};
