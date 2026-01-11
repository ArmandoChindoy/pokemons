import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { pokemonService } from '../services/api'
import PokemonCard from '../components/PokemonCard'
import SearchBar from '../components/SearchBar'
import Pagination from '../components/Pagination'
import SortControls from '../components/SortControls'
import LoadingSpinner from '../components/LoadingSpinner'
import { updatePageTitle, updateMetaDescription } from '../utils/seo'

function Home() {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name') // 'name' or 'number'
  const [sortOrder, setSortOrder] = useState('asc') // 'asc' or 'desc'
  const [allPokemons, setAllPokemons] = useState([]) // Store all fetched pokemons for client-side search
  
  const { logout } = useAuth()
  const navigate = useNavigate()
  const limit = 20

  useEffect(() => {
    updatePageTitle('Pokémon List')
    updateMetaDescription('Browse and search through hundreds of Pokémon. Sort by name or number, and discover your favorite Pokémon.')
  }, [])

  useEffect(() => {
    fetchPokemons()
  }, [currentPage])

  const fetchPokemons = async () => {
    setLoading(true)
    setError('')
    
    try {
      const data = await pokemonService.getPokemons(currentPage, limit)
      
      // Fetch detailed info for each pokemon to get number and image
      const pokemonsWithDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          try {
            // Extract ID from URL
            const id = pokemon.url.split('/').filter(Boolean).pop()
            const details = await pokemonService.getPokemon(id)
            return {
              ...pokemon,
              id: parseInt(id),
              number: details.id,
              image: details.sprites?.front_default || details.sprites?.other?.['official-artwork']?.front_default || '',
            }
          } catch (err) {
            // If fetching details fails, return basic info
            const id = pokemon.url.split('/').filter(Boolean).pop()
            return {
              ...pokemon,
              id: parseInt(id) || 0,
              number: parseInt(id) || 0,
              image: '',
            }
          }
        })
      )
      
      setAllPokemons(prev => {
        // Merge with existing pokemons, avoiding duplicates
        const merged = [...prev]
        pokemonsWithDetails.forEach(p => {
          if (!merged.find(existing => existing.id === p.id)) {
            merged.push(p)
          }
        })
        return merged
      })
      
      setPokemons(pokemonsWithDetails)
      
      // Calculate total pages (PokeAPI has ~1300 pokemons)
      const total = data.count || 1300
      setTotalPages(Math.ceil(total / limit))
    } catch (err) {
      setError(err.message || 'Failed to fetch Pokémon')
      console.error('Error fetching pokemons:', err)
    } finally {
      setLoading(false)
    }
  }

  // Filter and sort pokemons
  const filteredAndSortedPokemons = useMemo(() => {
    let filtered = searchQuery
      ? allPokemons.filter(pokemon =>
          pokemon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          pokemon.number.toString().includes(searchQuery)
        )
      : pokemons

    // Sort
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0
      
      if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name)
      } else if (sortBy === 'number') {
        comparison = a.number - b.number
      }
      
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return filtered
  }, [pokemons, allPokemons, searchQuery, sortBy, sortOrder])

  const handleSearch = (query) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(newSortBy)
      setSortOrder('asc')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Pokémon App</h1>
            <button
              onClick={handleLogout}
              className="btn-secondary text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Sort Controls */}
        <div className="mb-6 space-y-4">
          <SearchBar onSearch={handleSearch} />
          <SortControls
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Pokémon Grid */}
        {!loading && !error && (
          <>
            {filteredAndSortedPokemons.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
                  {filteredAndSortedPokemons.map((pokemon) => (
                    <PokemonCard
                      key={pokemon.id}
                      pokemon={pokemon}
                      onClick={() => navigate(`/pokemon/${pokemon.id}`)}
                    />
                  ))}
                </div>

                {/* Pagination - only show if not searching */}
                {!searchQuery && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No Pokémon found</p>
                {searchQuery && (
                  <p className="text-gray-500 mt-2">Try a different search term</p>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default Home

