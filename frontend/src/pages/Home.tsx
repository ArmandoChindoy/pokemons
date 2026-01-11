import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { pokemonService, type PokemonListItem } from '../services/pokemon';
import { PokemonCard } from '../components/PokemonCard';
import { SearchBar } from '../components/SearchBar';
import { SortSelect, type SortOption } from '../components/SortSelect';
import { Pagination } from '../components/Pagination';
import './Home.css';

const ITEMS_PER_PAGE = 20;

export const Home = () => {
  const { logout } = useAuth();
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('name-asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetchPokemons();
  }, [currentPage]);

  const fetchPokemons = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await pokemonService.getPokemons(currentPage, ITEMS_PER_PAGE);
      setPokemons(response.results);
      setTotalCount(response.count);
      setTotalPages(Math.ceil(response.count / ITEMS_PER_PAGE));
    } catch (err: any) {
      setError(err.message || 'Failed to fetch Pokémon');
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedPokemons = useMemo(() => {
    let filtered = pokemons;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = pokemons.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortOption) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'number-asc': {
          const idA = pokemonService.extractPokemonId(a.url);
          const idB = pokemonService.extractPokemonId(b.url);
          return idA - idB;
        }
        case 'number-desc': {
          const idA = pokemonService.extractPokemonId(a.url);
          const idB = pokemonService.extractPokemonId(b.url);
          return idB - idA;
        }
        default:
          return 0;
      }
    });

    return sorted;
  }, [pokemons, searchQuery, sortOption]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1 className="home-title">Pokémon App</h1>
        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </header>

      <div className="home-content">
        <div className="controls-section">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search Pokémon by name..."
          />
          <SortSelect value={sortOption} onChange={setSortOption} />
        </div>

        {loading && (
          <div className="loading-container">
            <div className="loading-spinner">Loading...</div>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p className="error-message">{error}</p>
            <button className="retry-button" onClick={fetchPokemons}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="pokemon-grid">
              {filteredAndSortedPokemons.length > 0 ? (
                filteredAndSortedPokemons.map((pokemon) => (
                  <PokemonCard key={pokemon.url} pokemon={pokemon} />
                ))
              ) : (
                <div className="no-results">
                  <p>No Pokémon found matching your search.</p>
                </div>
              )}
            </div>

            {!searchQuery && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}

            {searchQuery && filteredAndSortedPokemons.length === 0 && (
              <div className="no-results">
                <p>Try a different search term.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

