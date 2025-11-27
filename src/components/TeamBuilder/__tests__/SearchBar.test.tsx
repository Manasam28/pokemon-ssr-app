import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../SearchBar';
import { describe, it, expect, vi } from 'vitest';

describe('SearchBar', () => {
  const mockSetSearch = vi.fn();
  const mockSetDropdown = vi.fn();

  it('renders input field', () => {
    render(
      <SearchBar
        searchTerm=""
        setSearchTerm={mockSetSearch}
        setDropdownOpen={mockSetDropdown}
      />
    );

    expect(screen.getByPlaceholderText(/search pokémon/i)).toBeInTheDocument();
  });

  it('updates searchTerm on change', () => {
    render(
      <SearchBar
        searchTerm=""
        setSearchTerm={mockSetSearch}
        setDropdownOpen={mockSetDropdown}
      />
    );

    const input = screen.getByPlaceholderText(/search pokémon/i);
    fireEvent.change(input, { target: { value: 'pika' } });

    expect(mockSetSearch).toHaveBeenCalledWith('pika');
  });

  it('opens dropdown on focus', () => {
    render(
      <SearchBar
        searchTerm=""
        setSearchTerm={mockSetSearch}
        setDropdownOpen={mockSetDropdown}
      />
    );

    const input = screen.getByPlaceholderText(/search pokémon/i);
    fireEvent.focus(input);

    expect(mockSetDropdown).toHaveBeenCalledWith(true);
  });
});
