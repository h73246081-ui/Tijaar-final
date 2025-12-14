import React, { createContext, useContext, useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";

const WishlistContext = createContext();

// Helper to get wishlist key based on user
const getWishlistKey = (userId) => {
  return userId ? `wishlist_${userId}` : "wishlist_guest";
};

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isMigrating, setIsMigrating] = useState(false);

  // Get current wishlist key based on user
  const currentWishlistKey = getWishlistKey(user?.id);

  // Load wishlist from localStorage when user changes
  useEffect(() => {
    if (isMigrating) return; // Don't load during migration
    
    const wishlistKey = currentWishlistKey;
    const savedWishlist = localStorage.getItem(wishlistKey);
    
    if (savedWishlist) {
      try {
        const parsed = JSON.parse(savedWishlist);
        setWishlistItems(Array.isArray(parsed) ? parsed : []);
      } catch (e) {
        console.error("Error parsing wishlist:", e);
        setWishlistItems([]);
      }
    } else {
      setWishlistItems([]);
    }
  }, [currentWishlistKey, isMigrating]);

  // Migrate guest wishlist to user wishlist when user logs in
  useEffect(() => {
    if (!user?.id || isMigrating) return;
    
    const guestWishlistKey = "wishlist_guest";
    const userWishlistKey = `wishlist_${user.id}`;
    
    const guestWishlist = localStorage.getItem(guestWishlistKey);
    const userWishlist = localStorage.getItem(userWishlistKey);
    
    // Only migrate if guest wishlist exists and has items
    if (guestWishlist) {
      try {
        const guestItems = JSON.parse(guestWishlist);
        
        if (Array.isArray(guestItems) && guestItems.length > 0) {
          setIsMigrating(true);
          
          if (userWishlist) {
            // Merge guest wishlist with existing user wishlist
            const userItems = JSON.parse(userWishlist);
            const merged = [...userItems];
            
            // Add guest items that don't already exist in user wishlist
            guestItems.forEach((guestItem) => {
              const exists = merged.some((item) => item.id === guestItem.id);
              if (!exists) {
                merged.push(guestItem);
              }
            });
            
            setWishlistItems(merged);
            localStorage.setItem(userWishlistKey, JSON.stringify(merged));
          } else {
            // No user wishlist exists, use guest wishlist
            setWishlistItems(guestItems);
            localStorage.setItem(userWishlistKey, JSON.stringify(guestItems));
          }
          
          // Clear guest wishlist after migration
          localStorage.removeItem(guestWishlistKey);
        }
      } catch (e) {
        console.error("Error migrating wishlist:", e);
      } finally {
        setIsMigrating(false);
      }
    } else if (userWishlist) {
      // No guest wishlist, but user wishlist exists - just load it
      // This is handled by the first useEffect, but we ensure it's loaded
      try {
        const userItems = JSON.parse(userWishlist);
        if (Array.isArray(userItems)) {
          setWishlistItems(userItems);
        }
      } catch (e) {
        console.error("Error loading user wishlist:", e);
      }
    }
  }, [user?.id, isMigrating]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    if (isMigrating) return; // Don't save during migration
    
    const wishlistKey = currentWishlistKey;
    if (wishlistItems.length > 0) {
      localStorage.setItem(wishlistKey, JSON.stringify(wishlistItems));
    } else {
      // Remove empty wishlist
      localStorage.removeItem(wishlistKey);
    }
  }, [wishlistItems, currentWishlistKey, isMigrating]);

  const addToWishlist = (product) => {
    if (!wishlistItems.find((item) => item.id === product.id)) {
      setWishlistItems([
        ...wishlistItems,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.image,
          vendor: product.vendor,
        },
      ]);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== productId));
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};

