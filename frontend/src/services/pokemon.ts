import api from './api';

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
  page: number;
  limit: number;
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonMove {
  move: {
    name: string;
    url: string;
  };
  version_group_details: any[];
}

export interface PokemonForm {
  name: string;
  url: string;
}

export interface PokemonDetail {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    front_shiny: string;
    back_default: string;
    back_shiny: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  abilities: PokemonAbility[];
  moves: PokemonMove[];
  forms: PokemonForm[];
  types: Array<{
    type: {
      name: string;
      url: string;
    };
  }>;
}

export const pokemonService = {
  async getPokemons(page: number = 1, limit: number = 20): Promise<PokemonListResponse> {
    const response = await api.get<PokemonListResponse>(`/pokemons?page=${page}&limit=${limit}`);
    return response.data;
  },

  async getPokemonById(id: string | number): Promise<PokemonDetail> {
    const response = await api.get<PokemonDetail>(`/pokemons/${id}`);
    return response.data;
  },

  extractPokemonId(url: string): number {
    const matches = url.match(/\/(\d+)\/$/);
    return matches ? parseInt(matches[1], 10) : 0;
  },
};

