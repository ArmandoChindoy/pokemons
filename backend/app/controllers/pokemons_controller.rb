class PokemonsController < ApplicationController
  # Explicitly load the concern to ensure it's available
  require_relative 'concerns/paginatable'
  include Paginatable
  
  def index
    pagination = pagination_params
    
    begin
      response = HTTParty.get("https://pokeapi.co/api/v2/pokemon?offset=#{pagination[:offset]}&limit=#{pagination[:limit]}")
      
      if response.success?
        pokemons_data = JSON.parse(response.body)
        
        render json: {
          count: pokemons_data['count'],
          next: pokemons_data['next'],
          previous: pokemons_data['previous'],
          results: pokemons_data['results'],
          page: pagination[:page],
          limit: pagination[:limit]
        }, status: :ok
      else
        render json: { error: 'Failed to fetch pokemons from PokeAPI' }, status: :bad_gateway
      end
    rescue => e
      render json: { error: e.message }, status: :internal_server_error
    end
  end
  
  def show
    pokemon_params = pokemon_show_params
    
    begin
      response = HTTParty.get("https://pokeapi.co/api/v2/pokemon/#{pokemon_params[:id]}")
      
      if response.success?
        pokemon_data = JSON.parse(response.body)
        
        render json: pokemon_data, status: :ok
      elsif response.code == 404
        render json: { error: 'Pokemon not found' }, status: :not_found
      else
        render json: { error: 'Failed to fetch pokemon from PokeAPI' }, status: :bad_gateway
      end
    rescue => e
      render json: { error: e.message }, status: :internal_server_error
    end
  end
  
  private
  
  def pokemon_show_params
    params.permit(:id).to_h.symbolize_keys
  end
end

