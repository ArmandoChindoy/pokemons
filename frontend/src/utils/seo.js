// SEO utility functions
export const updatePageTitle = (title) => {
  document.title = title ? `${title} - Pokémon App` : 'Pokémon App'
}

export const updateMetaDescription = (description) => {
  let meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }
  meta.content = description || 'Discover and explore Pokémon with detailed information about abilities, moves, and forms'
}

