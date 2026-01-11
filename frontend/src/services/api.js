const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('pokemon_token')
}

// Generic fetch function with auth
const fetchWithAuth = async (url, options = {}) => {
  const token = getAuthToken()
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  
  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  })
  
  if (!response.ok) {
    if (response.status === 401) {
      // Unauthorized - clear auth and redirect to login
      localStorage.removeItem('pokemon_user')
      localStorage.removeItem('pokemon_token')
      window.location.href = '/login'
      throw new Error('Unauthorized')
    }
    const error = await response.json().catch(() => ({ error: 'An error occurred' }))
    throw new Error(error.error || error.message || 'An error occurred')
  }
  
  return response.json()
}

export const authService = {
  login: async (username, password) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    })
    
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.message || 'Login failed')
    }
    
    return data
  },
}

export const pokemonService = {
  getPokemons: async (page = 1, limit = 20) => {
    const offset = (page - 1) * limit
    return fetchWithAuth(`/pokemons?page=${page}&limit=${limit}&offset=${offset}`)
  },
  
  getPokemon: async (id) => {
    return fetchWithAuth(`/pokemons/${id}`)
  },
  
  searchPokemons: async (query, page = 1, limit = 20) => {
    // For now, we'll fetch all and filter client-side
    // In a real app, you'd want server-side search
    const offset = (page - 1) * limit
    return fetchWithAuth(`/pokemons?page=${page}&limit=${limit}&offset=${offset}`)
  },
}

