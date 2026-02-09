// context/AuthProvider.tsx
import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { getToken, removeToken, saveToken } from "../../utils/authStorage";

const API_URL = "http://192.168.29.110:4000";

interface AuthContextType {
  loading: boolean;
  isLoggedIn: boolean;
  token: string | null;
  user: any;
  setUser: React.Dispatch<React.SetStateAction<any>>;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const storedToken = await getToken();

      if (storedToken) {
        setToken(storedToken);
        setIsLoggedIn(true);
        await fetchUser(storedToken);
      }

      setLoading(false);
    };

    init();
  }, []);

  const fetchUser = async (jwt: string) => {
    try {
      const res = await axios.get(`${API_URL}/api/users/me`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      setUser(res.data.user);
    } catch (err) {
      console.log("Failed to fetch user", err);
    }
  };

  const login = async (newToken: string) => {
    await saveToken(newToken);
    setToken(newToken);
    setIsLoggedIn(true);
    await fetchUser(newToken);
  };

  const logout = async () => {
    await removeToken();
    setToken(null);
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        loading,
        isLoggedIn,
        token,
        user,
        setUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
