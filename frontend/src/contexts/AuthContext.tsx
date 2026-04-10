import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import api from '../api/axios';
import {jwtDecode} from 'jwt-decode';

interface User {
  _id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'department_admin';
  departmentId?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = (token: string, userData: User) => {
    localStorage.setItem('token', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Decode just to check expiration locally if needed, but going to /me is better
          const decoded: any = jwtDecode(token);
          if (decoded.exp * 1000 < Date.now()) {
            logout();
          } else {
            const res = await api.get('/auth/me');
            setUser(res.data);
          }
        } catch (error) {
          console.error('Token validation failed', error);
          logout();
        }
      }
      setLoading(false);
    };
    verifyToken();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
