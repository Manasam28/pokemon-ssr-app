import { render, screen } from '@testing-library/react';
import TeamBuilder from '../TeamBuilder';

beforeAll(() => {
  const store: Record<string, string> = {};

  global.localStorage = {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      Object.keys(store).forEach((k) => delete store[k]);
    },
  } as unknown as Storage;
});

describe('TeamBuilder Component', () => {
  it('renders without crashing', () => {
    render(<TeamBuilder />);
    expect(screen.getByText('Team Builder')).toBeInTheDocument();
  });
});
