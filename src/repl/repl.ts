import type { State } from "../state/state.ts";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((s) => s.trim());
}

export async function startREPL(state: State): Promise<void> {
  state.interface.prompt();

  while (true) {
    for await (const line of state.interface) {
      const [commandName, ...args] = cleanInput(line);

      if (commandName) {
        const error = await state.commandRegistry.executeCommand(
          commandName,
          ...args
        );

        if (error) {
          console.error(error.message);
        }
      }

      state.interface.prompt();
    }
  }
}
