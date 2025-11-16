import type { Pokemon } from "../api/poke-api.ts";

export class _Pokedex {
  #pokedex: Map<string, Pokemon> = new Map();

  addPokemon(pokemon: Pokemon) {
    this.#pokedex.set(pokemon.name, pokemon);
  }

  getPokemon(name: string): Pokemon | undefined {
    return this.#pokedex.get(name);
  }

  getAllPokemonNames(): string[] {
    return Array.from(this.#pokedex.keys());
  }
}

export type Pokedex = _Pokedex;

let pokedex: Pokedex | null;
export function getPokedex() {
  if (pokedex) {
    return pokedex;
  }

  pokedex = new _Pokedex();
  return pokedex;
}
