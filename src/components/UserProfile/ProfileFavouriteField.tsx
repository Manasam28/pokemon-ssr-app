'use client';

import type { Pokemon } from '@/types/pokemon';

interface Props {
  value: string;
  setValue: (v: string) => void;
  favouritePokemon: Pokemon | null;
  error?: string;
  isEditing: boolean;
}

const ProfileFavouriteField = ({
  value,
  setValue,
  favouritePokemon,
  error,
  isEditing,
}: Props) => (
  <div className="mt-2">
    <label className="block text-sm font-medium text-gray-700" htmlFor="favourite-pokemon">
      Favourite Pokémon
    </label>
    {isEditing ? (
      <>
        <input
          id="favourite-pokemon"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border p-2 rounded w-full mt-1"
          placeholder="e.g., pikachu"
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      </>
    ) : (
      <div className="flex items-center gap-2 mt-1">
        {favouritePokemon?.sprites.front_default && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={favouritePokemon.sprites.front_default}
            alt={value}
            className="w-14 h-14"
          />
        )}
        <p className="capitalize text-lg">{value}</p>
      </div>
    )}
  </div>
);

export default ProfileFavouriteField;
