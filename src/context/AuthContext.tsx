import { createContext, useContext, useState } from 'react';
import type { ReactNode, FC } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (callback: () => void) => void;
  logout: (callback: () => void) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (callback: () => void) => {
    setIsAuthenticated(true);
    callback(); // Jalankan callback setelah login berhasil
  };

  const logout = (callback: () => void) => {
    setIsAuthenticated(false);
    callback(); // Jalankan callback setelah logout berhasil
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};