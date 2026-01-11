Rails.application.routes.draw do
  post '/login', to: 'auth#login'
  get '/pokemons', to: 'pokemons#index'
  get '/pokemons/:id', to: 'pokemons#show'
end

