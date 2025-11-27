'use client';

import { useState, useEffect } from 'react';
import type { PokemonListItem } from '../types/pokemon';
import { fetchPokemonList } from '../lib/pokeapi';

export const usePokemonSearch = (query: string) => {
  const [results, setResults] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      const trimmed = query.trim().toLowerCase();
      if (!trimmed) {
        setResults([]);
        setError(null);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const list = await fetchPokemonList(500); // limit for performance
        const filtered = list.filter((p) =>
          p.name.toLowerCase().includes(trimmed)
        );
        setResults(filtered.slice(0, 10));
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to search Pokémon'
        );
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [query]);

  return { results, loading, error };
};
