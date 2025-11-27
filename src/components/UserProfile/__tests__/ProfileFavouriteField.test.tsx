import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileFavouriteField from '../ProfileFavouriteField';

const mockPokemon = {
  name: 'pikachu',
  id: 1,
  sprites: { front_default: 'https://img.com/p.png' },
  stats: [],
  types: [],
};

describe('ProfileFavouriteField', () => {
  it('shows Pokémon sprite in view mode', () => {
    render(
      <ProfileFavouriteField
        value="pikachu"
        favouritePokemon={mockPokemon}
        setValue={() => {}}
        isEditing={false}
      />
    );
    expect(screen.getByRole('img')).toBeInTheDocument();
  });
});
