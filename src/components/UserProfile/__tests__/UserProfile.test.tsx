import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import UserProfile from '../UserProfile';
import * as pokeApi from '../../../lib/pokeapi';

describe('UserProfile Component', () => {
  const defaultProps = {
    name: 'Ash',
    avatarUrl: '',
    favourite: 'pikachu',
    favouritePokemonImage: 'https://img.com/pika.png',
    onSave: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();

    // MOCK fetchPokemonDetails so Save can succeed
    vi.spyOn(pokeApi, 'fetchPokemonDetails').mockResolvedValue({
      id: 6,
      name: 'charizard',
      sprites: { front_default: '' },
      types: [],
      stats: [],
    });
  });

  it('updates values and calls onSave', async () => {
    render(<UserProfile {...defaultProps} />);

    fireEvent.click(screen.getByText(/edit profile/i));

    fireEvent.change(screen.getByDisplayValue('Ash'), {
      target: { value: 'Red' },
    });

    fireEvent.change(screen.getByPlaceholderText(/avatar url/i), {
      target: { value: 'https://avatar.com/red.png' },
    });

    fireEvent.change(screen.getByDisplayValue('pikachu'), {
      target: { value: 'charizard' },
    });

    fireEvent.click(screen.getByText(/save/i));

    await waitFor(() =>
      expect(defaultProps.onSave).toHaveBeenCalledWith({
        name: 'Red',
        avatarUrl: 'https://avatar.com/red.png',
        favourite: 'charizard',
      })
    );
  });
});
