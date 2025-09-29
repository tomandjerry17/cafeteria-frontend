import api from "./client";

// Student Login
export const login = (email, password) =>
  api.post("/auth/login", { email, password });

// Student Signup
export const register = (payload) => api.post("/auth/register", payload);

// 🔹 Staff login
export const loginStaff = (email, password) =>
  api.post("/auth/login-staff", { email, password });

// Staff register
export const registerStaff = (payload) =>
  api.post("/auth/register-staff", payload);

// Send verification code to email
export const sendCode = (email) =>
  api.post("/auth/send-code", { email });

// Verify account with code
export const verifyCode = (email, code) =>
  api.post("/auth/verify-code", { email, code });

// Forgot password (send reset link/token)
export const forgotPassword = (email) =>
  api.post("/auth/forgot", { email });

// Reset password
export const resetPassword = (token, newPassword) =>
  api.post(`/auth/reset/${token}`, { newPassword });

// Logout
export const logout = () => api.post("/auth/logout");

export const getCurrentUser = () => api.get("/auth/me");
