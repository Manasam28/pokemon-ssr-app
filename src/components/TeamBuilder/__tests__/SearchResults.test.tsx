import { render, screen, fireEvent } from '@testing-library/react';
import SearchResults from '../SearchResults';
import { describe, it, expect, vi } from 'vitest';

describe('SearchResults', () => {
  const results = [
    { name: 'pikachu', url: '/pokemon/25' },
    { name: 'charizard', url: '/pokemon/6' },
  ];

  it('renders results list', () => {
    render(<SearchResults results={results} onSelect={() => {}} />);

    expect(screen.getByText('pikachu')).toBeInTheDocument();
    expect(screen.getByText('charizard')).toBeInTheDocument();
  });

  it('calls onSelect when clicking a result', () => {
    const onSelect = vi.fn();

    render(<SearchResults results={results} onSelect={onSelect} />);

    fireEvent.click(screen.getByText('pikachu'));
    expect(onSelect).toHaveBeenCalledWith('pikachu');
  });

  it('renders nothing if results empty', () => {
    render(<SearchResults results={[]} onSelect={() => {}} />);
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });
});
