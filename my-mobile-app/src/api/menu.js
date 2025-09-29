import api from "./client";

// Fetch all categories with items
export const getMenu = () => api.get("/menu");

// Fetch items in a specific category
export const getMenuByCategory = (categoryId) =>
  api.get(`/menu/category/${categoryId}`);

// Fetch single menu item
export const getMenuItem = (itemId) =>
  api.get(`/menu/${itemId}`);
