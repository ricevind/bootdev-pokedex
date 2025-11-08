import { type CLICommand } from "./command.ts";
import type { State } from "../state/state.ts";

export const helpCommand: CLICommand = {
  name: "help",
  description: "Show help for the program",
  callback: async (state: State) => {
    console.log("Welcome to the Pokedex!", "\n");
    console.log("Available commands:", "\n");

    for (const command of state.commandRegistry) {
      console.log(`- ${command.name}: ${command.description}`);
    }
    console.log("\n");
  },
};
