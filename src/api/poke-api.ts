import z from "zod";
import { type PokeCache } from "../state/poke-cache.ts";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: PokeCache;

  constructor(cache: PokeCache) {
    this.cache = cache;
  }

  async fetchLocations(pageURL: string | null): Promise<ShallowLocationPage> {
    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;

    const cacheGetResult = this.cache.get<ShallowLocationPage>(url);

    let shallowLocationsPage: ShallowLocationPage;
    switch (cacheGetResult.type) {
      case "miss":
        const response = await fetch(url);
        const data = await response.json();
        shallowLocationsPage = shallowLocationPageSchema.parse(data);
        this.cache.add(url, shallowLocationsPage);
        break;
      case "hit":
        shallowLocationsPage = cacheGetResult.entry.val;
    }

    return shallowLocationsPage;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const response = await fetch(url);

    const data = await response.json();
    return locationSchema.parse(data);
  }
}

export type ShallowLocation = z.infer<typeof shallowLocationSchema>;

export type Location = z.infer<typeof locationSchema>;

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
