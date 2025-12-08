import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Dummy credentials
const DUMMY_CREDENTIALS = {
  customer: [
    { email: "customer@demo.com", password: "customer123", name: "John Customer", phone: "+971 50 123 4567" },
    { email: "user@demo.com", password: "user123", name: "Sarah User", phone: "+971 50 987 6543" },
  ],
  vendor: [
    { email: "vendor@demo.com", password: "vendor123", name: "TechStore Pro", phone: "+971 50 111 2222", storeName: "TechStore Pro Official" },
    { email: "seller@demo.com", password: "seller123", name: "Fashion Hub", phone: "+971 50 333 4444", storeName: "Fashion Hub Store" },
  ],
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Check customer credentials
    const customer = DUMMY_CREDENTIALS.customer.find(
      (c) => c.email === email && c.password === password
    );
    if (customer) {
      const userData = {
        ...customer,
        role: "customer",
        id: `customer_${Date.now()}`,
      };
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return { success: true, user: userData };
    }

    // Check vendor credentials
    const vendor = DUMMY_CREDENTIALS.vendor.find(
      (v) => v.email === email && v.password === password
    );
    if (vendor) {
      const userData = {
        ...vendor,
        role: "vendor",
        id: `vendor_${Date.now()}`,
      };
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return { success: true, user: userData };
    }

    return { success: false, error: "Invalid email or password" };
  };

  const register = (formData) => {
    const { email, password, fullName, phone, role } = formData;
    
    // Check if email already exists
    const existingCustomer = DUMMY_CREDENTIALS.customer.find((c) => c.email === email);
    const existingVendor = DUMMY_CREDENTIALS.vendor.find((v) => v.email === email);
    
    if (existingCustomer || existingVendor) {
      return { success: false, error: "Email already registered" };
    }

    // Create new user
    const userData = {
      email,
      password,
      name: fullName,
      phone,
      role,
      id: `${role}_${Date.now()}`,
      ...(role === "vendor" && { storeName: formData.storeName || fullName }),
    };

    // Add to dummy credentials (in real app, this would be saved to backend)
    if (role === "customer") {
      DUMMY_CREDENTIALS.customer.push(userData);
    } else {
      DUMMY_CREDENTIALS.vendor.push(userData);
    }

    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    return { success: true, user: userData };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
    isCustomer: user?.role === "customer",
    isVendor: user?.role === "vendor",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

