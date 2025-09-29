import api from "./client";

// Add item to favorites
export const addFavorite = (itemId) =>
  api.post("/favorites", { itemId });

// Remove item from favorites
export const removeFavorite = (favoriteId) =>
  api.delete(`/favorites/${favoriteId}`);

// Get all favorites for logged-in user
export const getFavorites = () => api.get("/favorites");
