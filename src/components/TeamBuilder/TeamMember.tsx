'use client';

import type { Pokemon } from '@/types/pokemon';

interface Props {
  pokemon: Pokemon;
  onRemove: (name: string) => void;
}

const TeamMember = ({ pokemon, onRemove }: Props) => {
  const getStat = (statName: string) =>
    pokemon.stats.find((s) => s.stat.name === statName)?.base_stat ?? '-';

  return (
    <article
      className="p-4 border rounded shadow-sm bg-gray-50 relative"
      aria-label={`Team member ${pokemon.name}`}
    >
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pokemon.sprites.front_default || ''}
          alt={pokemon.name}
          className="w-12 h-12"
        />
        <div>
          <h3 className="font-semibold capitalize">{pokemon.name}</h3>
          <p className="text-xs text-gray-500">
            {pokemon.types.map((t) => t.type.name).join(', ')}
          </p>
        </div>
      </div>

      <div className="mt-3 text-xs space-y-1">
        <p>
          <span className="font-semibold">HP:</span> {getStat('hp')}
        </p>
        <p>
          <span className="font-semibold">Attack:</span> {getStat('attack')}
        </p>
        <p>
          <span className="font-semibold">Defence:</span> {getStat('defense')}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onRemove(pokemon.name)}
        className="mt-3 bg-red-600 text-white w-full py-1 rounded text-sm"
        aria-label={`Remove ${pokemon.name} from team`}
      >
        Remove
      </button>
    </article>
  );
};

export default TeamMember;
