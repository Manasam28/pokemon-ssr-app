'use client';

import { useSyncExternalStore, useMemo, useState, useEffect } from 'react';
import { fetchPokemonList, fetchPokemonDetails } from '../../lib/pokeapi';
import type { Pokemon, PokemonListItem } from '@/types/pokemon';

import SearchBar from './SearchBar';
import SearchResults from './SearchResults';
import TeamList from './TeamList';

const getTeamSnapshotStr = () => {
  if (typeof window === 'undefined') return '[]';
  return localStorage.getItem('team') || '[]';
};

const subscribe = (callback: () => void) => {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
};

type TeamBuilderProps = {
  initialList?: PokemonListItem[];
};

const TeamBuilder = ({ initialList = [] }: TeamBuilderProps) => {
  const teamStr = useSyncExternalStore(
    subscribe,
    getTeamSnapshotStr,
    () => '[]'
  );

  const team: Pokemon[] = useMemo(() => {
    try {
      const parsed = JSON.parse(teamStr) as Pokemon[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [teamStr]);

  const [pokemonList, setPokemonList] =
    useState<PokemonListItem[]>(initialList);
  const [searchTerm, setSearchTerm] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(initialList.length === 0);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (initialList.length > 0) {
      setPokemonList(initialList);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchPokemonList()
      .then((list) => {
        setPokemonList(list);
        setError(null);
      })
      .catch(() => setError('Failed to load Pokémon list.'))
      .finally(() => setLoading(false));
  }, [initialList]);

  const filteredResults = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return [];
    return pokemonList.filter((p) => p.name.toLowerCase().includes(term));
  }, [pokemonList, searchTerm]);

  useEffect(() => {
    if (searchTerm.trim().length > 0 && filteredResults.length === 0) {
      setError('Pokémon not found');
      setDropdownOpen(false);
    }
  }, [searchTerm, filteredResults]);

  const updateTeam = (updated: Pokemon[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('team', JSON.stringify(updated));
    window.dispatchEvent(new StorageEvent('storage', { key: 'team' }));
  };

  const closeDropdownWithError = (message: string) => {
    setError(message);
    setDropdownOpen(false);
  };

  const handleSelect = async (name: string) => {
    setError(null);

    if (team.length >= 6) {
      closeDropdownWithError('Your team is full (max 6).');
      return;
    }

    if (team.some((p) => p.name === name)) {
      closeDropdownWithError('This Pokémon is already in your team.');
      return;
    }

    setAdding(true);
    const details = await fetchPokemonDetails(name);
    setAdding(false);

    if (!details) {
      closeDropdownWithError('Pokémon not found');
      return;
    }

    const updated = [...team, details];
    updateTeam(updated);
    setSearchTerm('');
    setDropdownOpen(false);
  };

  const handleRemove = (name: string) => {
    const updated = team.filter((p) => p.name !== name);
    updateTeam(updated);
  };

  const showDropdown =
    dropdownOpen && filteredResults.length > 0 && searchTerm.trim().length > 0;

  return (
    <section className="bg-white rounded-lg shadow-md p-4 relative">
      <h2 className="text-xl font-semibold mb-3">Team Builder</h2>
      <p className="text-sm text-gray-500 mb-2">
        Search for Pokémon using the PokeAPI and build a team of up to 6.
      </p>

      <div className="relative">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={(value) => {
            setSearchTerm(value);
            setDropdownOpen(true);
            if (error && error !== 'Failed to load Pokémon list.') {
              setError(null);
            }
          }}
          setDropdownOpen={setDropdownOpen}
          ariaLabel="Search for a Pokémon to add to your team"
          hasResults={filteredResults.length > 0}
          isOpen={showDropdown}
        />

        {loading && (
          <p className="text-xs text-gray-500 mt-1">Loading Pokémon list...</p>
        )}

        {showDropdown && (
          <SearchResults results={filteredResults} onSelect={handleSelect} />
        )}
      </div>

      {pokemonList.length === 0 && !loading && !error && (
        <p className="text-sm text-gray-500 mt-2">
          No Pokémon available yet. Please try again shortly.
        </p>
      )}

      {error && (
        <p className="text-red-600 text-sm mb-2 mt-2" role="alert">
          {error}
        </p>
      )}

      {adding && !error && (
        <p className="text-sm text-gray-500 mb-2">Adding Pokémon...</p>
      )}

      <TeamList team={team} onRemove={handleRemove} />
    </section>
  );
};

export default TeamBuilder;
