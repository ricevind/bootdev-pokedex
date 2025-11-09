import { type CLICommand } from "./command.ts";
import { type State } from "../state/state.ts";

export const mapCommand: CLICommand = {
  name: "map",
  description: "Show the map of the Pokemon world",
  callback: async (state: State) => {
    const url = state.map.next;
    const shallowLocationsPage = await state.pokeAPI.fetchLocations(url);

    state.map.previous = shallowLocationsPage.previous;
    state.map.next = shallowLocationsPage.next;

    for (const location of shallowLocationsPage.results) {
      console.log(location.name);
    }
  },
};

export const mapbCommand: CLICommand = {
  name: "mapb",
  description: "Goes back on the Pokemon world map",
  callback: async (state: State) => {
    const url = state.map.previous;
    if (!url) {
      console.log("There is no back");
      return;
    }

    const shallowLocationsPage = await state.pokeAPI.fetchLocations(url);

    state.map.previous = shallowLocationsPage.previous;
    state.map.next = shallowLocationsPage.next;

    for (const location of shallowLocationsPage.results) {
      console.log(location.name);
    }
  },
};
