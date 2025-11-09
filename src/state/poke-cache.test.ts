import { vi, beforeEach, describe, expect, test, afterEach } from "vitest";
import {
  _PokeCache,
  type CacheGetResult,
  type PokeCache,
} from "./poke-cache.ts";

const pokeCacheReapInterval = 1111;
const testKey1 = "testKey1";
const testData1 = 123;

describe("Poke Cache", () => {
  let pokeCache: PokeCache;

  beforeEach(() => {
    vi.useFakeTimers();

    pokeCache = new _PokeCache(pokeCacheReapInterval);
  });

  afterEach(() => {
    vi.clearAllTimers();
  });

  test("can add entry", () => {
    pokeCache.add(testKey1, testData1);

    expect(pokeCache.get(testKey1)).toEqual({
      type: "hit",
      entry: {
        val: testData1,
        createdAt: Date.now(),
      },
    } satisfies CacheGetResult<unknown>);
  });

  test("entry is reaped after interval", () => {
    pokeCache.add(testKey1, testData1);

    expect(pokeCache.get(testKey1)).toEqual({
      type: "hit",
      entry: {
        val: testData1,
        createdAt: Date.now(),
      },
    } satisfies CacheGetResult<unknown>);

    vi.advanceTimersByTime(pokeCacheReapInterval);

    expect(pokeCache.get(testKey1)).toEqual({
      type: "miss",
    } satisfies CacheGetResult<unknown>);
  });
});
