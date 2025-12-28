'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import api from '../app/api';
import { getAccessToken, removeTokens, setTokens } from '../app/jwt';

interface AuthContextType {
  user: any;
  loading: boolean;
  loginWithGoogle: (googleToken: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Load user on mount if token exists
  useEffect(() => {
    const initAuth = async () => {
      const token = getAccessToken();
      if (token) {
        try {
          // Added /api/ prefix to match your Django URL structure
          const res = await api.get('/users/profile/');
          setUser(res.data);
        } catch (err) {
          console.error("Profile fetch failed:", err);
          removeTokens();
        }
      }
      setLoading(false); // Stop loading regardless of success or failure
    };
    initAuth();
  }, []);

  const loginWithGoogle = async (googleToken: string) => {
    setLoading(true); // Start loading when login begins
    try {
      // Added /api/ prefix to fix the 404 error
      const res = await api.post('/users/google/', { token: googleToken });
      
      setTokens(res.data.access, res.data.refresh);
      setUser(res.data.user);
      setLoading(false); // CRITICAL: Stop loading so the UI can render
    } catch (err) {
      setLoading(false); // Stop loading even if login fails
      console.error("Google Login Error:", err);
      throw err;
    }
  };

  const logout = () => {
    removeTokens();
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout }}>
      {/* If loading is true, we display nothing (or a spinner). 
          This prevents the app from rendering "user-only" content too early.
      */}
      {!loading ? children : (
        <div className="flex items-center justify-center min-h-screen bg-white">
          <p className="text-gray-500">Loading Ahoum...</p>
        </div>
      )}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};