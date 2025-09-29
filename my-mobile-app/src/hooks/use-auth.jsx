// src/hooks/use-auth.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { useToast } from "./use-toast";
import { useNavigate } from "react-router-dom";

// Staff-specific auth endpoints
import { loginStaff, logout, registerStaff, getCurrentUser } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Staff login
  const loginMutation = {
    mutate: async ({ email, password }) => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await loginStaff(email, password); // ✅ staff-only login
        setUser(response.data.user);
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user)); // ✅ store user

        toast({
          title: "Welcome back!",
          description: "You have been successfully signed in.",
        });

        if (response.data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/home-page");
      } // ✅ redirect after login
      } catch (err) {
        console.error("Login error:", err);
        const message = err.response?.data?.error || "Login failed";

        toast({
          title: "Login Failed",
          description: message,
          variant: "destructive",
        });

        setError(err);
      } finally {
        setIsLoading(false);
      }
    },
    isPending: isLoading,
  };

  // Staff register
  const registerMutation = {
    mutate: async (userData) => {
      setIsLoading(true);
      try {
        const res = await registerStaff(userData);
        setUser(res.data.user);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user)); // ✅ store user
        toast({
          title: "Account Created!",
          description: "Your staff account has been successfully created.",
        });

        navigate("/auth-page");
      } catch (err) {
        console.error("Register error:", err);
        toast({
          title: "Registration failed",
          description: err.response?.data?.error || "Please try again",
        });
      } finally {
        setIsLoading(false);
      }
    },
    isPending: isLoading,
  };

  // Logout
  const logoutMutation = {
    mutate: async () => {
      try {
        await logout();
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user"); // ✅ clear user too

        toast({
          title: "Logged out",
          description: "You have been successfully logged out.",
        });

        navigate("/");
      } catch (err) {
        console.error("Logout error:", err);
        toast({
          title: "Logout failed",
          description: err.response?.data?.message || err.message,
          variant: "destructive",
        });
      }
    },
    isPending: false,
  };

  // Load session when app starts
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getCurrentUser();
        setUser(response.data.user);
      } catch {
        console.log("No active session");
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error,
        loginMutation,
        logoutMutation,
        registerMutation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
