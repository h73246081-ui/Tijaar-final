import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as authService from "../services/authService";
import { snackbarBus } from "./SnackbarContext";

const noop = () => {};

let externalHandlers = {
  handleUnauthorized: noop
};

export const authBus = {
  handleUnauthorized: () => externalHandlers.handleUnauthorized?.()
};

export const AuthContext = createContext(null);

const USER_COOKIE_KEY = "multivendoruser";

// Cookie helper functions
const setCookie = (name, value, days = 30) => {
  if (typeof document === "undefined") return;
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
};

const getCookie = (name) => {
  if (typeof document === "undefined") return null;
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) {
      try {
        return JSON.parse(decodeURIComponent(c.substring(nameEQ.length, c.length)));
      } catch (e) {
        return null;
      }
    }
  }
  return null;
};

const deleteCookie = (name) => {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

// Helper to check if auth token exists in cookies
const hasAuthCookie = () => {
  if (typeof document === "undefined") return false;
  const cookies = document.cookie;
  if (!cookies || cookies.trim() === "") return false;
  
  const cookieList = cookies.split(";");
  // Check for common Laravel/Sanctum cookie names
  // Laravel Sanctum typically sets cookies automatically with withCredentials: true
  return cookieList.some(
    (cookie) => {
      const trimmed = cookie.trim().toLowerCase();
      return (
        trimmed.startsWith("laravel_session") ||
        trimmed.startsWith("xsrf-token") ||
        trimmed.startsWith("sanctum_token") ||
        trimmed.startsWith("token=") ||
        trimmed.startsWith("session=")
      );
    }
  );
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = useCallback(async () => {
    try {
      const response = await authService.me();
      const userData = response?.data || null;
      setUser(userData);
      // Update cookie with fresh user data, preserving full response structure if exists
      if (userData) {
        const existingCookie = getCookie(USER_COOKIE_KEY);
        const updatedData = existingCookie 
          ? { ...existingCookie, user: userData } // Preserve full response structure
          : { user: userData }; // Fallback if no existing cookie
        setCookie(USER_COOKIE_KEY, updatedData);
      }
      return userData;
    } catch (error) {
      setUser(null);
      deleteCookie(USER_COOKIE_KEY);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    externalHandlers.handleUnauthorized = () => {
      setUser(null);
      deleteCookie(USER_COOKIE_KEY);
      setLoading(false);
    };
    
    // First, try to load user from cookie
    const cachedData = getCookie(USER_COOKIE_KEY);
    if (cachedData) {
      // Extract user from cached data (could be full response or just user object)
      const cachedUser = cachedData?.user || cachedData;
      setUser(cachedUser);
      setLoading(false);
      // Don't call /me if we have cached data - use it directly
      return;
    }
    
    // Only call /me if no cached data exists AND auth cookies exist
    if (hasAuthCookie()) {
      fetchCurrentUser().catch(() => {
        setLoading(false);
      });
    } else {
      setLoading(false);
    }

    return () => {
      externalHandlers.handleUnauthorized = noop;
    };
  }, [fetchCurrentUser]);

  const login = useCallback(
    async (credentials) => {
      const response = await authService.login(credentials);
      const data = response?.data;
      
      // Show success message
      if (data?.message) {
        snackbarBus.showSuccess(data.message);
      }
      
      // Save entire login response (message, user, token) to cookie immediately
      if (data) {
        setUser(data.user);
        setCookie(USER_COOKIE_KEY, data); // Save full response: { message, user, token }
      }
      
      // Don't call /me - use login response data directly
      setLoading(false);
      
      return data;
    },
    []
  );

  const register = useCallback(
    async (payload) => {
      const response = await authService.register(payload);
      const data = response?.data;
      
      // Show success message
      if (data?.message) {
        snackbarBus.showSuccess(data.message || "Registration successful");
      }
      
      // Save entire register response to cookie if available
      if (data) {
        setUser(data.user);
        setCookie(USER_COOKIE_KEY, data); // Save full response
      }
      
      // Don't call /me - use register response data directly
      setLoading(false);
      
      return data;
    },
    []
  );

  const logout = useCallback(async () => {
    // Get token from cookie before clearing
    const cachedData = getCookie(USER_COOKIE_KEY);
    const token = cachedData?.token || null;
    
    try {
      // Call logout API with token
      const response = await authService.logout(token);
      const data = response?.data;
      
      // Only clear state and cookies after successful logout
      setUser(null);
      deleteCookie(USER_COOKIE_KEY);
      
      // Show success message if available
      if (data?.message) {
        snackbarBus.showSuccess(data.message);
      } else {
        snackbarBus.showSuccess("Logged out successfully");
      }
      
      return { success: true, data };
    } catch (error) {
      // Even if API fails, clear local state
      // But don't show error - logout should always succeed locally
      setUser(null);
      deleteCookie(USER_COOKIE_KEY);
      
      // Show success message (user is logged out locally)
      snackbarBus.showSuccess("Logged out successfully");
      
      return { success: true, error };
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      refresh: fetchCurrentUser,
      getCurrentUser: () => user
    }),
    [user, loading, login, register, logout, fetchCurrentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};

