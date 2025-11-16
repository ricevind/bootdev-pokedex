import { getState, type State } from "../state/state.ts";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export class CommandRegistry {
  private commands: CLICommand[] = [];

  [Symbol.iterator](): IterableIterator<CLICommand> {
    return this.commands[Symbol.iterator]();
  }

  registerCommand(command: CLICommand) {
    this.commands.push(command);
  }

  async executeCommand(
    commandName: string,
    ...args: string[]
  ): Promise<void | Error> {
    try {
      const state = getState();
      const command = this.commands.find((c) => c.name === commandName);
      if (!command) {
        return new Error(`Command ${commandName} not found`);
      }
      await command.callback(state, ...args);
    } catch (error) {
      if (error instanceof Error) {
        return new Error(
          `Error executing command "${commandName}": ${error.message}`,
          { cause: error }
        );
      }
      return new Error(`Unknown error executing command ${commandName}`);
    }
  }
}

let commandRegistry: CommandRegistry;
export function getCommandRegistry(): CommandRegistry {
  if (!commandRegistry) {
    commandRegistry = new CommandRegistry();
  }
  return commandRegistry;
}
