import React, { createContext, useContext, useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";

const CartContext = createContext();

// Helper to get cart key based on user
const getCartKey = (userId) => {
  return userId ? `cart_${userId}` : "cart_guest";
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMigrating, setIsMigrating] = useState(false);

  // Get current cart key based on user
  const currentCartKey = getCartKey(user?.id);

  // Load cart from localStorage when user changes
  useEffect(() => {
    if (isMigrating) return; // Don't load during migration
    
    const cartKey = currentCartKey;
    const savedCart = localStorage.getItem(cartKey);
    
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        setCartItems(Array.isArray(parsed) ? parsed : []);
      } catch (e) {
        console.error("Error parsing cart:", e);
        setCartItems([]);
      }
    } else {
      setCartItems([]);
    }
  }, [currentCartKey, isMigrating]);

  // Migrate guest cart to user cart when user logs in
  useEffect(() => {
    if (!user?.id || isMigrating) return;
    
    const guestCartKey = "cart_guest";
    const userCartKey = `cart_${user.id}`;
    
    const guestCart = localStorage.getItem(guestCartKey);
    const userCart = localStorage.getItem(userCartKey);
    
    // Only migrate if guest cart exists and has items
    if (guestCart) {
      try {
        const guestItems = JSON.parse(guestCart);
        
        if (Array.isArray(guestItems) && guestItems.length > 0) {
          setIsMigrating(true);
          
          if (userCart) {
            // Merge guest cart with existing user cart
            const userItems = JSON.parse(userCart);
            const merged = [...userItems];
            
            // Add guest items that don't already exist in user cart
            guestItems.forEach((guestItem) => {
              const exists = merged.some(
                (item) =>
                  item.id === guestItem.id &&
                  JSON.stringify(item.variants) === JSON.stringify(guestItem.variants || {})
              );
              if (!exists) {
                merged.push(guestItem);
              }
            });
            
            setCartItems(merged);
            localStorage.setItem(userCartKey, JSON.stringify(merged));
          } else {
            // No user cart exists, use guest cart
            setCartItems(guestItems);
            localStorage.setItem(userCartKey, JSON.stringify(guestItems));
          }
          
          // Clear guest cart after migration
          localStorage.removeItem(guestCartKey);
        }
      } catch (e) {
        console.error("Error migrating cart:", e);
      } finally {
        setIsMigrating(false);
      }
    } else if (userCart) {
      // No guest cart, but user cart exists - just load it
      // This is handled by the first useEffect, but we ensure it's loaded
      try {
        const userItems = JSON.parse(userCart);
        if (Array.isArray(userItems)) {
          setCartItems(userItems);
        }
      } catch (e) {
        console.error("Error loading user cart:", e);
      }
    }
  }, [user?.id, isMigrating]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isMigrating) return; // Don't save during migration
    
    const cartKey = currentCartKey;
    if (cartItems.length > 0) {
      localStorage.setItem(cartKey, JSON.stringify(cartItems));
    } else {
      // Remove empty cart
      localStorage.removeItem(cartKey);
    }
  }, [cartItems, currentCartKey, isMigrating]);

  const addToCart = (product, quantity = 1, variants = {}) => {
    const existingItem = cartItems.find(
      (item) =>
        item.id === product.id &&
        JSON.stringify(item.variants) === JSON.stringify(variants)
    );

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id &&
          JSON.stringify(item.variants) === JSON.stringify(variants)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.image,
          vendor: product.vendor,
          quantity,
          variants,
        },
      ]);
    }
  };

  const removeFromCart = (itemId, variants = {}) => {
    setCartItems(
      cartItems.filter(
        (item) =>
          !(item.id === itemId && JSON.stringify(item.variants) === JSON.stringify(variants))
      )
    );
  };

  const updateQuantity = (itemId, quantity, variants = {}) => {
    if (quantity <= 0) {
      removeFromCart(itemId, variants);
      return;
    }

    setCartItems(
      cartItems.map((item) =>
        item.id === itemId &&
        JSON.stringify(item.variants) === JSON.stringify(variants)
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    isCartOpen,
    setIsCartOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

