'use client';

import type { Pokemon } from '@/types/pokemon';
import TeamMember from './TeamMember';

interface Props {
  team: Pokemon[];
  onRemove: (name: string) => void;
}

const TeamList = ({ team, onRemove }: Props) => {
  if (team.length === 0) {
    return (
      <p className="text-gray-500 text-sm mt-4" aria-live="polite">
        Your team is empty.
      </p>
    );
  }

  return (
    <div
      className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
      aria-label="Your Pokémon team"
    >
      {team.map((p) => (
        <TeamMember key={p.id} pokemon={p} onRemove={onRemove} />
      ))}
    </div>
  );
};

export default TeamList;
