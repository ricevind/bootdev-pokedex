type CacheEntry<T = unknown> = {
  createdAt: number;
  val: T;
};

type CacheGetResultHit<T> = {
  type: "hit";
  entry: CacheEntry<T>;
};

type CacheGetResultMiss = {
  type: "miss";
};

export type CacheGetResult<T> = CacheGetResultHit<T> | CacheGetResultMiss;

export class _PokeCache {
  #cache: Map<string, CacheEntry<unknown>> = new Map();
  #reapIntervalId: NodeJS.Timeout | null = null;
  #interval: number;

  constructor(cacheReapInterval: number) {
    this.#interval = cacheReapInterval;
    this.#startReapLoop();
  }

  get<T = unknown>(key: string): CacheGetResult<T> {
    const entry = this.#cache.get(key) as CacheEntry<T> | undefined;

    if (!entry) {
      return { type: "miss" };
    }

    return {
      type: "hit",
      entry,
    };
  }

  add<T>(key: string, val: T): void {
    this.#cache.set(key, {
      createdAt: Date.now(),
      val,
    });
  }

  stopReapLoop() {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = null;
    }
  }

  #reap() {
    const isExpired = (entry: CacheEntry) => {
      return Date.now() - entry.createdAt >= this.#interval;
    };

    const expiredEntries = this.#cache
      .entries()
      .filter((entry) => isExpired(entry[1]));

    expiredEntries.forEach((entry) => {
      this.#cache.delete(entry[0]);
    });
  }

  #startReapLoop() {
    if (this.#reapIntervalId) {
      throw new Error("Reap Loop is already running");
    }

    this.#reapIntervalId = setInterval(() => {
      this.#reap();
    }, this.#interval);
  }
}

export type PokeCache = _PokeCache;

let pokeCache: PokeCache | null;
export function getPokeCache() {
  if (pokeCache) {
    return pokeCache;
  }

  pokeCache = new _PokeCache(30 * 1000);
  return pokeCache;
}
