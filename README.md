# Pokémon App

A full-stack Pokémon application with authentication, search, pagination, and detailed Pokémon information.

## Project Structure

```
pokemons/
├── backend/          # Rails API backend
│   ├── app/
│   ├── config/
│   └── ...
└── frontend/         # React frontend
    ├── src/
    └── ...
```

## Features

- **Authentication**: Secure login with username/password (admin/admin)
- **Protected Routes**: Automatic redirection based on authentication status
- **Pokémon List**: Browse Pokémon with pagination (20 per page)
- **Search**: Real-time search by name or number
- **Sorting**: Sort by name or number (ascending/descending)
- **Detail View**: Comprehensive Pokémon information including:
  - Abilities (with hidden ability indicators)
  - Moves
  - Forms
  - Stats (height, weight, base experience)
  - Types
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **SEO Optimized**: Dynamic meta tags and page titles

## Prerequisites

Before you begin, ensure you have the following installed:

- **Ruby** 2.7.8 or compatible version
- **Rails** 6.0.6 or compatible version
- **Node.js** 16+ and npm/yarn
- **Bundler** (Ruby gem manager)

## Getting Started

### 1. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install Ruby dependencies:

```bash
bundle install
```

Start the Rails server:

```bash
rails server
```

The backend API will be available at `http://localhost:3001`

**Note**: The backend uses the PokeAPI (https://pokeapi.co) to fetch Pokémon data. No database setup is required as this is an API-only Rails application.

### 2. Frontend Setup

Open a new terminal window and navigate to the frontend directory:

```bash
cd frontend
```

Install Node.js dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend application will be available at `http://localhost:3000`

### 3. Access the Application

1. Open your browser and navigate to `http://localhost:3000`
2. You'll be redirected to the login page
3. Use the following credentials:
   - **Username**: `admin`
   - **Password**: `admin`
4. After logging in, you'll see the Pokémon list page