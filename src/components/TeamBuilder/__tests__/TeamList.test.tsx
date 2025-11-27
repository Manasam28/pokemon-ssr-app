import { render, screen, fireEvent } from '@testing-library/react';
import TeamBuilder from '../TeamBuilder';
import { vi } from 'vitest';

vi.mock('@/lib/pokeapi', () => ({
  fetchPokemonList: vi.fn().mockResolvedValue([
    { name: 'pikachu', url: '' },
    { name: 'bulbasaur', url: '' },
    { name: 'charmander', url: '' },
    { name: 'squirtle', url: '' },
    { name: 'pidgey', url: '' },
    { name: 'rattata', url: '' },
    { name: 'eevee', url: '' },
  ]),

  fetchPokemonDetails: vi.fn((name: string) => {
    if (name === 'invalid') return Promise.resolve(null);

    return Promise.resolve({
      id: 1,
      name,
      sprites: { front_default: 'img.png' },
      types: [{ slot: 1, type: { name: 'electric' } }],
      stats: [
        { base_stat: 35, stat: { name: 'hp' } },
        { base_stat: 55, stat: { name: 'attack' } },
        { base_stat: 40, stat: { name: 'defense' } },
      ],
    });
  }),
}));

describe('TeamBuilder Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const addPokemon = async (name: string) => {
    const input = screen.getByPlaceholderText(/search pokémon/i);
    fireEvent.change(input, { target: { value: name } });

    await screen.findByText(name);
    fireEvent.click(screen.getByText(name));

    await screen.findByText(new RegExp(name, 'i'));
  };

  test('adds a Pokémon to the team', async () => {
    render(<TeamBuilder />);
    await addPokemon('pikachu');

    expect(await screen.findByText(/pikachu/i)).toBeInTheDocument();
  });

  test('shows error for invalid Pokémon', async () => {
    render(<TeamBuilder />);

    const input = screen.getByPlaceholderText(/search pokémon/i);
    fireEvent.change(input, { target: { value: 'invalid' } });

    expect(await screen.findByText(/not found/i)).toBeInTheDocument();
  });
});
