'use client';

import { useState, useEffect } from 'react';
import type { UserProfile as UserProfileType, Pokemon } from '@/types/pokemon';
import { fetchPokemonDetails } from '../../lib/pokeapi';

import { useUserProfileStore } from '../../hooks/useUserProfileStore';
import ProfileAvatar from './ProfileAvatar';
import ProfileNameField from './ProfileNameField';
import ProfileFavouriteField from './ProfileFavouriteField';
import ProfileActions from './ProfileActions';

interface Props {
  onSave?: (profile: UserProfileType) => void;
}

const UserProfile = ({ onSave }: Props) => {
  const [profile, setProfile] = useUserProfileStore();

  const [isEditing, setIsEditing] = useState(false);
  const [localName, setLocalName] = useState(profile.name);
  const [localAvatar, setLocalAvatar] = useState(profile.avatarUrl);
  const [localFavourite, setLocalFavourite] = useState(profile.favourite);

  const [nameError, setNameError] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [favError, setFavError] = useState<string | null>(null);

  const [favouritePokemon, setFavouritePokemon] = useState<Pokemon | null>(
    null
  );

  const favouriteKey = isEditing ? localFavourite : profile.favourite;

  useEffect(() => {
    let cancelled = false;

    const loadFavourite = async () => {
      if (!favouriteKey) {
        setFavouritePokemon(null);
        return;
      }
      const result = await fetchPokemonDetails(favouriteKey);
      if (!cancelled) {
        setFavouritePokemon(result);
      }
    };

    loadFavourite();

    return () => {
      cancelled = true;
    };
  }, [favouriteKey]);

  useEffect(() => {
    if (!isEditing) {
      setLocalName(profile.name);
      setLocalAvatar(profile.avatarUrl);
      setLocalFavourite(profile.favourite);
    }
  }, [profile.name, profile.avatarUrl, profile.favourite, isEditing]);

  const isValidUrl = (value: string) => {
    if (!value.trim()) return true;
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };

  const handleSave = async () => {
    setNameError(null);
    setAvatarError(null);
    setFavError(null);

    if (!localName.trim()) {
      setNameError('Name is required');
      return;
    }

    if (!isValidUrl(localAvatar)) {
      setAvatarError('Please enter a valid URL');
      return;
    }

    const favouriteValue = localFavourite.trim().toLowerCase();
    if (!favouriteValue) {
      setFavError('Favourite Pokémon is required');
      return;
    }

    const favDetails = await fetchPokemonDetails(favouriteValue);
    if (!favDetails) {
      setFavError('Favourite Pokémon not found');
      return;
    }

    const updated: UserProfileType = {
      name: localName.trim(),
      avatarUrl: localAvatar.trim(),
      favourite: favouriteValue,
    };

    setProfile(updated);
    setFavouritePokemon(favDetails);
    onSave?.(updated);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setLocalName(profile.name);
    setLocalAvatar(profile.avatarUrl);
    setLocalFavourite(profile.favourite);
    setNameError(null);
    setAvatarError(null);
    setFavError(null);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setLocalName(profile.name);
    setLocalAvatar(profile.avatarUrl);
    setLocalFavourite(profile.favourite);
    setNameError(null);
    setAvatarError(null);
    setFavError(null);
    setIsEditing(true);
  };

  const avatarToShow = isEditing ? localAvatar : profile.avatarUrl;
  const favouriteToShow = isEditing ? localFavourite : profile.favourite;

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h2 className="text-xl font-semibold mb-3">User Profile</h2>
      <div className="flex gap-4">
        <ProfileAvatar
          avatarUrl={avatarToShow}
          setAvatar={setLocalAvatar}
          error={avatarError || undefined}
          isEditing={isEditing}
          previewFallback={
            favouritePokemon?.sprites.front_default ||
            'https://via.placeholder.com/120'
          }
        />

        <div className="flex-1">
          <ProfileNameField
            value={isEditing ? localName : profile.name}
            setValue={setLocalName}
            error={nameError || undefined}
            isEditing={isEditing}
          />

          <ProfileFavouriteField
            value={favouriteToShow}
            setValue={setLocalFavourite}
            favouritePokemon={favouritePokemon}
            error={favError || undefined}
            isEditing={isEditing}
          />

          <ProfileActions
            isEditing={isEditing}
            onEdit={handleEdit}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
