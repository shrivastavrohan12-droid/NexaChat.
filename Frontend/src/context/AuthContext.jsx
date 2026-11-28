import { useState, useEffect, useCallback } from "react";
import { AuthContext } from "./authContext.js";
import { api, getToken, setToken, removeToken } from "../services/api.js";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(getToken());
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    removeToken();
    setTokenState(null);
    setUser(null);
  }, []);

  const loadCurrentUser = useCallback(async () => {
    const existingToken = getToken();
    if (!existingToken) {
      setLoading(false);
      return;
    }

    try {
      const data = await api.auth.getMe();
      setUser(data.user);
    } catch (err) {
      console.warn("Auth token invalid or expired:", err.message);
      logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    loadCurrentUser();

    const handleExpired = () => logout();
    window.addEventListener("nexachat:auth_expired", handleExpired);
    return () => window.removeEventListener("nexachat:auth_expired", handleExpired);
  }, [loadCurrentUser, logout]);

  const login = async (email, password) => {
    const data = await api.auth.login(email, password);
    setToken(data.token);
    setTokenState(data.token);
    setUser(data.user);
    return data;
  };

  const register = async (name, email, password) => {
    const data = await api.auth.register(name, email, password);
    setToken(data.token);
    setTokenState(data.token);
    setUser(data.user);
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
