import { createInterface } from "node:readline/promises";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((s) => s.trim());
}

export async function startREPL(): Promise<void> {
  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  while (true) {
    const answer = await readline.question(readline.getPrompt());
    const commands = cleanInput(answer);
    if (commands.length === 0) {
      continue;
    }
    console.log(`Your command was: ${commands[0]}`);
  }
}
