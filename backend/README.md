# Ballastlane Pokemon API

A lightweight Ruby on Rails backend API that provides Pokemon information using the PokeAPI as a source of truth.

## Features

- **Authentication**: Simple login endpoint with admin/admin credentials
- **Pokemon List**: Paginated list of all pokemons
- **Pokemon Details**: Detailed information for a specific pokemon by ID

## Requirements

- Ruby 2.7.8 or higher
- Bundler

## Setup

1. Install dependencies:
```bash
bundle install
```

2. Start the server:
```bash
bundle exec rails server
```

The API will be available at `http://localhost:3000`

**Note**: If you encounter logger compatibility issues, the application includes a workaround in `bin/rails`. Use `bundle exec rails` commands as shown above.

## API Endpoints

### POST /login
Authenticate with admin credentials.

**Request:**
```json
{
  "username": "admin",
  "password": "admin"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "authenticated"
}
```

### GET /pokemons
Get a paginated list of all pokemons.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)

**Response:**
```json
{
  "count": 1302,
  "next": "https://pokeapi.co/api/v2/pokemon?offset=20&limit=20",
  "previous": null,
  "results": [...]
}
```

### GET /pokemons/:id
Get detailed information about a specific pokemon.

**Response:**
Returns the full pokemon object from PokeAPI with all details including stats, abilities, types, etc.

## Authentication

All endpoints except `/login` require authentication. You can use either:

1. **Token-based authentication**: After logging in, include the token in the Authorization header:
   ```
   Authorization: Bearer authenticated
   ```

2. **HTTP Basic Authentication**:
   - Username: `admin`
   - Password: `admin`

## Technologies

- Ruby on Rails 6.0
- HTTParty for API requests
- Rack-CORS for cross-origin requests
- SQLite3 database

## Example Usage

### Login
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin"}'
```

### Get Pokemons (with pagination)
```bash
curl -X GET "http://localhost:3000/pokemons?page=1&limit=20" \
  -H "Authorization: Bearer authenticated"
```

### Get Pokemon Details
```bash
curl -X GET http://localhost:3000/pokemons/1 \
  -H "Authorization: Bearer authenticated"
```

Or using HTTP Basic Auth:
```bash
curl -X GET http://localhost:3000/pokemons/1 \
  -u admin:admin
```

