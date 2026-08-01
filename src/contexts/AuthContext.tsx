import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { login as loginRequest } from "../services/authService";

interface AuthContextData {
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext({} as AuthContextData);

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("@token"),
  );

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem("@token");

    if (storedToken) {
      setToken(storedToken);
    }

    setLoading(false);
  }, []);

  async function login(email: string, senha: string) {
    const response = await loginRequest(email, senha);

    localStorage.setItem("@token", response.token);

    setToken(response.token);
  }

  function logout() {
    localStorage.removeItem("@token");
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: !!token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
