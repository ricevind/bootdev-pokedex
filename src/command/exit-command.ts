import { type CLICommand } from "./command.ts";
import type { State } from "../state/state.ts";

export const exitCommand: CLICommand = {
  name: "exit",
  description: "Exit the program",
  callback: async (state: State) => {
    console.log("Closing the Pokedex... Goodbye!");
    state.interface.close();
    process.exit(0);
  },
};
