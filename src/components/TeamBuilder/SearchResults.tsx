'use client';

import type { PokemonListItem } from '@/types/pokemon';

interface Props {
  results: PokemonListItem[];
  onSelect: (name: string) => void;
}

const SearchResults = ({ results, onSelect }: Props) => {
  if (!results.length) return null;

  return (
    <ul
      id="pokemon-search-results"
      className="absolute bg-white border rounded shadow-md w-auto max-h-60 overflow-auto z-10 min-w-full sm:min-w-[280px] md:min-w-[320px] lg:min-w-[360px] max-w-[90vw]"
      role="listbox"
      aria-label="Pokémon search results"
    >
      {results.map((item) => (
        <li
          key={item.name}
          role="option"
          tabIndex={0}
          onClick={() => onSelect(item.name)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(item.name);
            }
          }}
          className="px-3 py-2 hover:bg-gray-100 cursor-pointer capitalize"
        >
          {item.name}
        </li>
      ))}
    </ul>
  );
};

export default SearchResults;
