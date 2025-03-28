Rails.application.routes.draw do
  root "home#index"           # Página principal -> /
  get "/about", to: "about#index"  # Ruta para /about
  match "/contact", to: "contact#index", via: [:get, :post]  # Ruta para /contact con formulario POST
end
