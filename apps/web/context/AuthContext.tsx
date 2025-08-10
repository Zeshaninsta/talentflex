"use client";
import React, { createContext, useState, useEffect, ReactNode } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("userInfo");
    if (token) {
      try {
        const decoded = jwt.decode(token) as User;
        if (decoded) {
          setUser(decoded);
        }
      } catch {
        setUser(null);
      }
    }
  }, []);

  const login = (userInfoToken: string) => {
    const decoded = jwt.decode(userInfoToken) as User;
    if (decoded) {
      setUser(decoded);
      // Redirect by role
      if (decoded.role.toLowerCase() === "admin") {
        router.push("/feed");
      } else if (decoded.role.toLowerCase() === "employer") {
        router.push("/news");
      } else {
        router.push("/home");
      }
    }
  };

  const logout = async () => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/logout`, {
      method: "POST",
      credentials: "include",
    });
    Cookies.remove("userInfo");
    setUser(null);
    router.push("/auth/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
