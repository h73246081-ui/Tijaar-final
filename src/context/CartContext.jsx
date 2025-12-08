import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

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

