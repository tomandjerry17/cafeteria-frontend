// src/components/RequireAuth.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/use-auth";

export default function RequireAuth({ children, allowedRoles }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p>Loading...</p>; // or a spinner
  }

  if (!user) {
    // not logged in → go to staff login
    return <Navigate to="/auth-page" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // logged in but wrong role → also go back to staff login
    return <Navigate to="/auth-not-found" replace />;
  }

  return children;
}
