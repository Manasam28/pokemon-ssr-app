'use client';

import React from 'react';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  setDropdownOpen: (value: boolean) => void;
  ariaLabel?: string;
  hasResults?: boolean;
  isOpen?: boolean;
}

const SearchBar = ({
  searchTerm,
  setSearchTerm,
  setDropdownOpen,
  ariaLabel,
  hasResults,
  isOpen,
}: SearchBarProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (!value) {
      setDropdownOpen(false);
    } else if (hasResults) {
      setDropdownOpen(true);
    }
  };

  return (
    <input
      id="pokemon-search"
      type="text"
      role="combobox"
      aria-autocomplete="list"
      aria-expanded={!!isOpen}
      aria-controls="pokemon-search-results"
      aria-label={ariaLabel || 'Search Pokémon'}
      value={searchTerm}
      placeholder="Search Pokémon..."
      onChange={handleChange}
      onFocus={() => setDropdownOpen(true)}
      className="border p-2 rounded w-full mb-3"
    />
  );
};

export default SearchBar;
