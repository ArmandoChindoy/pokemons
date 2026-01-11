function PokemonCard({ pokemon, onClick }) {
  return (
    <div
      onClick={onClick}
      className="card p-4 cursor-pointer hover:scale-105 transition-transform duration-200"
    >
      <div className="flex flex-col items-center">
        {pokemon.image ? (
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="w-32 h-32 object-contain mb-4"
            loading="lazy"
          />
        ) : (
          <div className="w-32 h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
            <span className="text-gray-400 text-sm">No image</span>
          </div>
        )}
        <h3 className="text-lg font-semibold text-gray-900 capitalize mb-1">
          {pokemon.name}
        </h3>
        <p className="text-sm text-gray-600">
          #{String(pokemon.number || pokemon.id).padStart(3, '0')}
        </p>
      </div>
    </div>
  )
}

export default PokemonCard

