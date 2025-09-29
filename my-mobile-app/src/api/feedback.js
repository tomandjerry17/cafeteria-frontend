import api from "./client";

// Submit feedback for an item
export const submitFeedback = (itemId, rating, comment) =>
  api.post("/feedback", { itemId, rating, comment });

// Get feedback for an item
export const getFeedbackForItem = (itemId) =>
  api.get(`/feedback/item/${itemId}`);

// Get feedback by user (optional)
export const getUserFeedback = () => api.get("/feedback/me");
