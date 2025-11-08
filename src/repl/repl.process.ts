import { startREPL } from "./repl.ts";
import { getState } from "../state/state.ts";

console.log("Starting REPL for testing");

await startREPL(getState());
