import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'rider';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'customer' | 'rider') => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>({
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
    role: 'rider', // Default role - change to 'rider' to test rider mode
  });

  const login = (email: string, password: string, role: 'customer' | 'rider') => {
    // Mock login - in production, this would call your API
    setUser({
      id: Math.random().toString(),
      name: email.split('@')[0],
      email,
      role,
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
