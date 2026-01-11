import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pokemonService, type PokemonDetail } from '../services/pokemon';
import './PokemonDetail.css';

export const PokemonDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchPokemon();
    }
  }, [id]);

  const fetchPokemon = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await pokemonService.getPokemonById(id!);
      setPokemon(data);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Failed to fetch Pokémon');
    } finally {
      setLoading(false);
    }
  };

  const imageUrl = pokemon
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
    : '';

  if (loading) {
    return (
      <div className="detail-container">
        <div className="loading-container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="detail-container">
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button className="retry-button" onClick={fetchPokemon}>
            Retry
          </button>
          <button className="back-button" onClick={() => navigate('/')}>
            Back to List
          </button>
        </div>
      </div>
    );
  }

  if (!pokemon) {
    return null;
  }

  return (
    <div className="detail-container">
      <button className="back-button-top" onClick={() => navigate('/')}>
        ← Back to List
      </button>

      <div className="detail-card">
        <div className="detail-header">
          <div className="pokemon-image-wrapper">
            <img
              src={imageUrl}
              alt={pokemon.name}
              className="detail-image"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400?text=Pokemon';
              }}
            />
          </div>
          <div className="pokemon-header-info">
            <h1 className="pokemon-detail-name">{pokemon.name}</h1>
            <p className="pokemon-detail-number">#{pokemon.id}</p>
            <div className="pokemon-types">
              {pokemon.types.map((type) => (
                <span key={type.type.name} className="type-badge">
                  {type.type.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="detail-stats">
          <div className="stat-item">
            <span className="stat-label">Height</span>
            <span className="stat-value">{pokemon.height / 10}m</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Weight</span>
            <span className="stat-value">{pokemon.weight / 10}kg</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Base Experience</span>
            <span className="stat-value">{pokemon.base_experience}</span>
          </div>
        </div>

        <div className="detail-sections">
          <section className="detail-section">
            <h2 className="section-title">Abilities</h2>
            <div className="abilities-list">
              {pokemon.abilities.map((ability, index) => (
                <div key={index} className="ability-item">
                  <span className="ability-name">{ability.ability.name}</span>
                  {ability.is_hidden && (
                    <span className="ability-hidden">(Hidden)</span>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2 className="section-title">Moves</h2>
            <div className="moves-list">
              {pokemon.moves.slice(0, 20).map((move, index) => (
                <span key={index} className="move-item">
                  {move.move.name}
                </span>
              ))}
              {pokemon.moves.length > 20 && (
                <span className="move-more">
                  +{pokemon.moves.length - 20} more moves
                </span>
              )}
            </div>
          </section>

          {pokemon.forms && pokemon.forms.length > 0 && (
            <section className="detail-section">
              <h2 className="section-title">Forms</h2>
              <div className="forms-list">
                {pokemon.forms.map((form, index) => (
                  <span key={index} className="form-item">
                    {form.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

