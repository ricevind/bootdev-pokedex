import z from "zod";
import { type PokeCache } from "../state/poke-cache.ts";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: PokeCache;

  constructor(cache: PokeCache) {
    this.cache = cache;
  }

  async _fetch(url: string): Promise<unknown> {
    const cacheGetResult = this.cache.get<unknown>(url);

    let data: unknown;
    switch (cacheGetResult.type) {
      case "miss":
        const response = await fetch(url);
        data = await response.json();
        this.cache.add(url, data);
        break;
      case "hit":
        data = cacheGetResult.entry.val;
    }

    return data;
  }

  async fetchLocations(pageURL: string | null): Promise<ShallowLocationPage> {
    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;
    const data = await this._fetch(url);

    return shallowLocationPageSchema.parse(data);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const data = await this._fetch(url);

    return locationSchema.parse(data);
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const data = await this._fetch(url);
    return pokemonSchema.parse(data);
  }
}

export type ShallowLocation = z.infer<typeof shallowLocationSchema>;
export type Location = z.infer<typeof locationSchema>;
export type Pokemon = z.infer<typeof pokemonSchema>;

const shallowLocationSchema = z.object({
  name: z.string(),
  url: z.string(),
});
export type ShallowLocationPage = z.infer<typeof shallowLocationPageSchema>;
const shallowLocationPageSchema = z.object({
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(shallowLocationSchema),
});

const locationSchema = z.object({
  id: z.number(),
  name: z.string(),
  pokemon_encounters: z.array(
    z.object({
      pokemon: z.object({
        name: z.string(),
        url: z.string(),
      }),
    })
  ),
});

const pokemonSchema = z.object({
  name: z.string(),
  base_experience: z.number(),
  height: z.number(),
  weight: z.number(),
  id: z.number(),
  stats: z.array(
    z.object({
      base_stat: z.number(),
      stat: z.object({
        name: z.string(),
      }),
    })
  ),
  types: z.array(
    z.object({
      type: z.object({
        name: z.string(),
      }),
    })
  ),
});
