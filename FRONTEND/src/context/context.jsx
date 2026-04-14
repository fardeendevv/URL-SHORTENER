import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/auth/user`, {
          credentials: "include",
        });
        if (!response.ok) {
          throw new Error("Failed to load user");
        }
        const data = await response.json();
        setUser(data);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};