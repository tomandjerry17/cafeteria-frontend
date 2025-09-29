import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AccountPage from "./pages/Logout";
import Home from "./pages/Home";
import Verify from "./pages/Verify";
import ForgotPassword from "./pages/Forgot";
import ResetPassword from "./pages/Reset";
import AuthPage from "./pages/auth-page";

// staff pages
import AdminPage from "./pages/admin-page";
import HomePage from "./pages/home-page";
// import OrderManagement from "./pages/order-management";
// import PreparingPage from "./pages/preparing-page.tsx";
import NotFound from "./pages/not-found";

import { AuthProvider } from "./hooks/use-auth";
import RequireAuth from "./components/RequireAuth"; // ✅ new

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Landing page */}
          <Route path="/" element={<Splash />} />

          {/* Auth pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/logout" element={<AccountPage />} />
          <Route path="/auth-page" element={<AuthPage />} />

          {/* Student app pages */}
          <Route path="/home" element={<Home />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/forgot" element={<ForgotPassword />} />
          <Route path="/reset/:token" element={<ResetPassword />} />

          {/* Staff/Admin pages (protected)*/}
          <Route path="/admin" element={<RequireAuth allowedRoles={["admin"]}> <AdminPage /> </RequireAuth>} />
          <Route path="/home-page" element={ <RequireAuth allowedRoles={["staff", "admin"]}> <HomePage /> </RequireAuth>} />
          
          {/*
          <Route
            path="/orders"
            element={
              <RequireAuth allowedRoles={["staff", "admin"]}>
                <OrderManagement />
              </RequireAuth>
            }
          />
          <Route
            path="/preparing"
            element={
              <RequireAuth allowedRoles={["staff", "admin"]}>
                <PreparingPage />
              </RequireAuth>
            }
          />
          */}

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
