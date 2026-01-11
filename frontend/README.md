# Pokémon App - Frontend

A modern React application for browsing and exploring Pokémon with authentication, search, pagination, and detailed views.

## Features

- **Authentication**: Secure login with username/password validation
- **Protected Routes**: Automatic redirection for authenticated/unauthenticated users
- **Pokémon List**: Browse Pokémon with pagination
- **Search**: Real-time search by name or number
- **Sorting**: Sort by name or number (ascending/descending)
- **Detail View**: Comprehensive Pokémon information including:
  - Abilities
  - Moves
  - Forms
  - Stats (height, weight, base experience)
  - Types
- **Responsive Design**: Mobile-first design that adapts to all screen sizes
- **SEO Optimized**: Dynamic meta tags and page titles

## Tech Stack

- **React 18**: Modern React with hooks
- **React Router 6**: Client-side routing
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Context API**: State management for authentication

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── LoadingSpinner.jsx
│   ├── Pagination.jsx
│   ├── PokemonCard.jsx
│   ├── ProtectedRoute.jsx
│   ├── SearchBar.jsx
│   └── SortControls.jsx
├── contexts/            # React contexts
│   └── AuthContext.jsx
├── pages/               # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   └── PokemonDetail.jsx
├── services/            # API services
│   └── api.js
├── utils/               # Utility functions
│   └── seo.js
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Backend server running on port 3001 (or configure via environment variables)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional):
```env
VITE_API_URL=http://localhost:3001
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Environment Variables

- `VITE_API_URL`: Backend API URL (default: `http://localhost:3001`)

## Authentication

- **Username**: `admin`
- **Password**: `admin`

The app uses localStorage to persist authentication state. Users remain logged in until they explicitly log out.

## Architecture Decisions

### State Management
- **Context API** for authentication state (simple, no external dependencies)
- **Local state** for component-specific data
- **useMemo** for expensive computations (filtering, sorting)

### Routing
- **Protected Routes**: Wrapper component that checks authentication
- **Automatic Redirects**: Logged-in users redirected from login page, unauthenticated users redirected to login

### API Integration
- Centralized API service with authentication headers
- Automatic token injection
- Error handling with user-friendly messages

### Performance
- **Lazy loading images**: Images load as user scrolls
- **Memoization**: Expensive operations cached with useMemo
- **Pagination**: Only loads current page of Pokémon
- **Client-side search**: Fast filtering of already-loaded data

### SEO
- Dynamic page titles
- Meta descriptions
- Semantic HTML structure
- Accessible components

## Future Enhancements

The architecture is designed to be extensible. Potential additions:

- Redux/Zustand for complex state management
- React Query for advanced data fetching and caching
- Unit and integration tests
- Error boundaries
- Dark mode
- Favorites/bookmarks
- Advanced filtering (by type, generation, etc.)
- Comparison tool
- Team builder

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
