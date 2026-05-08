"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api, ApiUser } from "./api";
import { mockUsers } from "./mock-data";

interface AuthState {
  user: ApiUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const me = await api.me();
      setUser(me);
    } catch {
      // Fallback to mock user if API is unavailable
      const saved = localStorage.getItem("github_user");
      if (saved) {
        try {
          setUser(JSON.parse(saved));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    refreshUser().finally(() => setIsLoading(false));
  }, [refreshUser]);

  const login = async (username: string, password: string) => {
    try {
      const response = await api.login(username, password);
      api.setToken(response.token);
      setUser(response.user);
      localStorage.setItem("github_user", JSON.stringify(response.user));
    } catch {
      // Fallback to mock login
      const mockUser = mockUsers.find((u) => u.username === username);
      if (!mockUser) {
        throw new Error("Invalid username or password");
      }
      const user: ApiUser = {
        id: mockUser.id,
        username: mockUser.username,
        email: mockUser.email,
        avatar: mockUser.avatar,
        bio: mockUser.bio,
      };
      const token = `mock-token-${mockUser.id}`;
      api.setToken(token);
      setUser(user);
      localStorage.setItem("github_user", JSON.stringify(user));
    }
  };

  const register = async (username: string, email: string, password: string) => {
    try {
      const response = await api.register(username, email, password);
      api.setToken(response.token);
      setUser(response.user);
      localStorage.setItem("github_user", JSON.stringify(response.user));
    } catch {
      // Fallback: create a mock user
      const newUser: ApiUser = {
        id: `mock-${Date.now()}`,
        username,
        email,
        avatar: `https://avatars.githubusercontent.com/u/${Date.now()}?v=4`,
      };
      const token = `mock-token-${newUser.id}`;
      api.setToken(token);
      setUser(newUser);
      localStorage.setItem("github_user", JSON.stringify(newUser));
    }
  };

  const logout = useCallback(() => {
    api.clearToken();
    localStorage.removeItem("github_user");
    setUser(null);
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
      }}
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
