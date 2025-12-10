'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  avatarUrl: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USER: User = {
  name: 'Pengguna Demo',
  email: 'demo@example.com',
  avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100',
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    try {
      const storedUser = localStorage.getItem('fin-track-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Could not access localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = () => {
    setLoading(true);
    setTimeout(() => {
      try {
        localStorage.setItem('fin-track-user', JSON.stringify(MOCK_USER));
        setUser(MOCK_USER);
      } catch (error) {
        console.error("Could not access localStorage", error);
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  const logout = () => {
    setLoading(true);
    setTimeout(() => {
      try {
        localStorage.removeItem('fin-track-user');
        setUser(null);
      } catch (error) {
        console.error("Could not access localStorage", error);
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  const value = { user, loading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
