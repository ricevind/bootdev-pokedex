import { getState } from "./state/state.ts";
import { startREPL } from "./repl/repl.ts";

function main() {
  const state = getState();

  console.log("Starting REPL");
  startREPL(state);
}

main();
