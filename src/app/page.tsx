import UserProfile from '@/components/UserProfile';
import TeamBuilder from '@/components/TeamBuilder';
import { fetchPokemonList } from '@/lib/pokeapi';
import type { PokemonListItem } from '@/types/pokemon';

const HomePage = async () => {
  let initialPokemonList: PokemonListItem[] = [];

  try {
    initialPokemonList = await fetchPokemonList(300);
  } catch {
    initialPokemonList = [];
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <section>
          <UserProfile />
        </section>
        <section>
          <TeamBuilder initialList={initialPokemonList} />
        </section>
      </div>
    </main>
  );
};

export default HomePage;
