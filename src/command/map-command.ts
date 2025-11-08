import { type CLICommand } from "./command.ts";
import type { State } from "../state/state.ts";

export const mapCommand: CLICommand = {
  name: "map",
  description: "Show the map of the Pokemon world",
  callback: async (state: State) => {
    const shallowLocations = await state.pokeAPI.fetchLocations(state.map.next);
    state.map.locations = shallowLocations.results;
    state.map.previous = shallowLocations.previous;
    state.map.next = shallowLocations.next;

    for (const location of state.map.locations) {
      console.log(location.name);
    }
  },
};
