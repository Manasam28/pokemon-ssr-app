'use client';

import { useEffect, useMemo, useState } from 'react';
import { fetchPokemonList, fetchPokemonDetails } from '@/lib/pokeapi';
import type { PokemonListItem } from '@/types/pokemon';

import {
  useTeamStore,
  addPokemonToTeam,
  removePokemonFromTeam,
} from '@/hooks/useTeamStore';

import SearchBar from './SearchBar';
import SearchResults from './SearchResults';
import TeamList from './TeamList';

type TeamBuilderProps = {
  initialList?: PokemonListItem[];
};

const TeamBuilder = ({ initialList = [] }: TeamBuilderProps) => {
  const team = useTeamStore();

  const [pokemonList, setPokemonList] =
    useState<PokemonListItem[]>(initialList);
  const [searchTerm, setSearchTerm] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(initialList.length === 0);
  const [adding, setAdding] = useState(false);

  const showError = (msg: string) => {
    setError(msg);
    setDropdownOpen(false);
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      if (initialList.length > 0) {
        setPokemonList(initialList);
        setLoading(false);
        return;
      }

      setLoading(true);
      fetchPokemonList()
        .then((list) => setPokemonList(list))
        .catch(() => showError('Failed to load Pokémon list.'))
        .finally(() => setLoading(false));
    });
  }, [initialList]);

  const filteredResults = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return term ? pokemonList.filter((p) => p.name.includes(term)) : [];
  }, [pokemonList, searchTerm]);

  const handleSelect = async (name: string) => {
    setError(null);

    if (team.length >= 6) return showError('Your team is full (max 6).');
    if (team.some((p) => p.name === name))
      return showError('This Pokémon is already in your team.');

    setAdding(true);
    const details = await fetchPokemonDetails(name);
    setAdding(false);

    if (!details) return showError('Pokémon not found');

    addPokemonToTeam(details);
    setSearchTerm('');
    setDropdownOpen(false);
  };

  const handleRemove = (name: string) => removePokemonFromTeam(name);
  const showDropdown =
    dropdownOpen && filteredResults.length > 0 && searchTerm.trim().length > 0;

  return (
    <section className="bg-white rounded-lg shadow-md p-4 relative">
      <h2 className="text-xl font-semibold mb-3">Team Builder</h2>
      <p className="text-sm text-gray-500 mb-2">
        Search for Pokémon using the PokeAPI and build a team of up to 6.
      </p>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={(value) => {
          setSearchTerm(value);
          setDropdownOpen(true);

          if (!value.trim()) {
            setError(null);
            return;
          }

          if (filteredResults.length === 0) {
            showError('Pokémon not found');
            return;
          }

          if (error) setError(null);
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

      {error && (
        <p className="text-red-600 text-sm mt-2 mb-1" role="alert">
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
