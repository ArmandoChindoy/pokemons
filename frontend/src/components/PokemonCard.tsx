import { useNavigate } from 'react-router-dom';
import { pokemonService } from '../services/pokemon';
import type { PokemonListItem } from '../services/pokemon';
import './PokemonCard.css';

interface PokemonCardProps {
  pokemon: PokemonListItem;
}

export const PokemonCard = ({ pokemon }: PokemonCardProps) => {
  const navigate = useNavigate();
  const pokemonId = pokemonService.extractPokemonId(pokemon.url);
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

  const handleClick = () => {
    navigate(`/pokemon/${pokemonId}`);
  };

  return (
    <div className="pokemon-card" onClick={handleClick}>
      <div className="pokemon-image-container">
        <img 
          src={imageUrl} 
          alt={pokemon.name}
          className="pokemon-image"
          onError={(e) => {
            // Fallback to a placeholder if image fails to load
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200?text=Pokemon';
          }}
        />
      </div>
      <div className="pokemon-info">
        <h3 className="pokemon-name">{pokemon.name}</h3>
        <p className="pokemon-number">#{pokemonId}</p>
      </div>
    </div>
  );
};

