import type { Pokemon } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonDetails = async (
  nameOrId: string
): Promise<Pokemon | null> => {
  try {
    const res = await fetch(`${BASE_URL}/pokemon/${nameOrId.toLowerCase()}`, {
      // Cache hint for Next SSR
      next: { revalidate: 60 },
    });

    if (!res.ok) return null;
    const data = (await res.json()) as Pokemon;
    return data;
  } catch {
    return null;
  }
};

export const fetchPokemonList = async (limit = 1000) => {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch list');
  const json = await res.json();
  return json.results as { name: string; url: string }[];
};
