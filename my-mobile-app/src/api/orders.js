import api from "./client";

// Place an order
export const placeOrder = (orderData) =>
  api.post("/orders", orderData);
/*
  orderData example:
  {
    pickupType: "dine_in",
    pickupTime: "2025-09-23T15:00:00Z",
    items: [
      { itemId: "uuid-1", quantity: 2 },
      { itemId: "uuid-2", quantity: 1 }
    ]
  }
*/

// Get all orders for logged-in user
export const getOrders = () => api.get("/orders");

// Get single order by ID
export const getOrderById = (orderId) =>
  api.get(`/orders/${orderId}`);
