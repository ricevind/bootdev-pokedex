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
      const command = cleanInput(line);

      if (command[0]) {
        const error = await state.commandRegistry.executeCommand(command[0]);

        if (error) {
          console.error(error.message);
        }
      }

      state.interface.prompt();
    }
  }
}
