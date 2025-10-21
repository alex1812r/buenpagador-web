"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { TUser } from "../types/user.types";

export type TAuthContextType = {
  user: TUser | null;
  login: (email: string, password: string) => void;
  logout: () => void;
  isLoggedIn: boolean;
};

const AuthContext = createContext<TAuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<TUser | null>(null);
  const router = useRouter();

  useEffect(() => {
    // TODO: IMPLEMENT AUTH STATE CHANGED
  }, []);

  const login = (email: string, password: string) => {
    // TODO: Implement login
  };

  const logout = () => {
    // TODO: Implement logout
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isLoggedIn: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
