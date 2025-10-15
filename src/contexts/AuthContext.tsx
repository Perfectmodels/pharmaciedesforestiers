import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ApiUser, authApi, setToken, getToken } from "@/lib/api";

export type AuthContextValue = {
  user: ApiUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string, otp?: string) => Promise<void>;
  register: (payload: { email: string; password: string; firstName: string; lastName: string; role: ApiUser["role"] }) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null);
  const [token, setTokenState] = useState<string | null>(getToken());
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const boot = async () => {
      try {
        if (token) {
          const me = await authApi.me();
          setUser(me);
        }
      } catch {
        setToken(null);
        setTokenState(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    boot();
  }, []);

  const login = async (email: string, password: string, otp?: string) => {
    const { token } = await authApi.login(email, password, otp);
    setToken(token);
    setTokenState(token);
    const me = await authApi.me();
    setUser(me);
  };

  const register = async (payload: { email: string; password: string; firstName: string; lastName: string; role: ApiUser["role"] }) => {
    await authApi.register(payload);
  };

  const logout = () => {
    setToken(null);
    setTokenState(null);
    setUser(null);
  };

  const value = useMemo(() => ({ user, token, loading, login, register, logout }), [user, token, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
