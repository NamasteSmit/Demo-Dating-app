// contexts/AuthContext.tsx
import { storage } from "@/lib/storage";
import axios from "axios";
import { decode as atob } from "base-64";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

/* ================= TYPES ================= */

export type UserProfile = {
  _id: string;
  name: string;
  age: number;
  bio: string;
  city?: string;
  pronouns: string[];
  photos: { url: string }[];
};

type DecodedToken = Record<string, any> | null;

type AuthContextType = {
  token: string | null;
  user: UserProfile | null;
  decodedToken: DecodedToken;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  isLoading: boolean;
};

/* ================= CONTEXT ================= */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* ================= JWT DECODE ================= */

function decodeJWT(token: string): DecodedToken {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch (err) {
    console.warn("JWT decode error:", err);
    return null;
  }
}

/* ================= PROVIDER ================= */

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [decodedToken, setDecodedToken] = useState<DecodedToken>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /* ===== Load token + user on app start ===== */
  useEffect(() => {
    const loadAuth = async () => {
      try {
        const savedToken = await storage.getItem("userToken");

        if (!savedToken) return;

        setToken(savedToken);
        const decoded = decodeJWT(savedToken);
        setDecodedToken(decoded);

        const res = await axios.get(
          "http://localhost:4000/api/users/me",
          {
            headers: {
              Authorization: `Bearer ${savedToken}`,
            },
          }
        );

        setUser(res.data.user);
        (global as any)._currentToken = savedToken;
      } catch (error) {
        console.warn("Auth load failed:", error);
        await storage.removeItem("userToken");
      } finally {
        setIsLoading(false);
      }
    };

    loadAuth();
  }, []);

  /* ===== Login ===== */
  const login = async (newToken: string) => {
    try {
      await storage.setItem("userToken", newToken);
      setToken(newToken);

      const decoded = decodeJWT(newToken);
      setDecodedToken(decoded);

      const res = await axios.get(
        "http://localhost:4000/api/users/me",
        {
          headers: {
            Authorization: `Bearer ${newToken}`,
          },
        }
      );

      setUser(res.data.user);
      (global as any)._currentToken = newToken;
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  /* ===== Logout ===== */
  const logout = async () => {
    try {
      await storage.removeItem("userToken");
      setToken(null);
      setDecodedToken(null);
      setUser(null);
      (global as any)._currentToken = null;
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        decodedToken,
        login,
        logout,
        setUser,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
