import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { pokemonService } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import { updatePageTitle, updateMetaDescription } from '../utils/seo'

function PokemonDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (pokemon) {
      updatePageTitle(pokemon.name)
      updateMetaDescription(`Learn about ${pokemon.name} - abilities, moves, forms, and detailed stats.`)
    }
  }, [pokemon])

  useEffect(() => {
    fetchPokemon()
  }, [id])

  const fetchPokemon = async () => {
    setLoading(true)
    setError('')
    
    try {
      const data = await pokemonService.getPokemon(id)
      setPokemon(data)
    } catch (err) {
      setError(err.message || 'Failed to fetch Pokémon details')
      console.error('Error fetching pokemon:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSpinner />
        </div>
      </div>
    )
  }

  if (error || !pokemon) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error || 'Pokémon not found'}
          </div>
          <button
            onClick={() => navigate('/')}
            className="mt-4 btn-secondary"
          >
            Back to List
          </button>
        </div>
      </div>
    )
  }

  const imageUrl = pokemon.sprites?.other?.['official-artwork']?.front_default ||
                   pokemon.sprites?.front_default ||
                   ''

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="mb-6 btn-secondary flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to List
        </button>

        {/* Pokémon Header */}
        <div className="card p-6 mb-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {imageUrl && (
              <div className="flex-shrink-0">
                <img
                  src={imageUrl}
                  alt={pokemon.name}
                  className="w-64 h-64 object-contain"
                />
              </div>
            )}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold text-gray-900 capitalize mb-2">
                {pokemon.name}
              </h1>
              <p className="text-xl text-gray-600 mb-4">#{String(pokemon.id).padStart(3, '0')}</p>
              
              {/* Types */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                {pokemon.types?.map((type) => (
                  <span
                    key={type.slot}
                    className="px-4 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold capitalize"
                  >
                    {type.type.name}
                  </span>
                ))}
              </div>

              {/* Stats Summary */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                <div>
                  <p className="text-sm text-gray-600">Height</p>
                  <p className="text-lg font-semibold">{pokemon.height / 10}m</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Weight</p>
                  <p className="text-lg font-semibold">{pokemon.weight / 10}kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Base Experience</p>
                  <p className="text-lg font-semibold">{pokemon.base_experience || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Abilities */}
        <div className="card p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Abilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pokemon.abilities?.map((ability) => (
              <div
                key={ability.slot}
                className="bg-gray-50 p-4 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold capitalize">
                    {ability.ability.name.replace('-', ' ')}
                  </span>
                  {ability.is_hidden && (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                      Hidden
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Moves */}
        <div className="card p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Moves</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {pokemon.moves?.slice(0, 20).map((move, index) => (
              <div
                key={index}
                className="bg-gray-50 p-3 rounded-lg text-center"
              >
                <span className="text-sm font-medium capitalize">
                  {move.move.name.replace('-', ' ')}
                </span>
              </div>
            ))}
          </div>
          {pokemon.moves?.length > 20 && (
            <p className="text-sm text-gray-600 mt-4">
              Showing 20 of {pokemon.moves.length} moves
            </p>
          )}
        </div>

        {/* Forms */}
        {pokemon.forms && pokemon.forms.length > 1 && (
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Forms</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pokemon.forms.map((form, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg"
                >
                  <span className="text-lg font-semibold capitalize">
                    {form.name.replace('-', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PokemonDetail

