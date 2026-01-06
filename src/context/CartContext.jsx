import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem("cart_items");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart_items", JSON.stringify(items));
    } catch (e) {}
  }, [items]);

  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        // increase quantity but cap at 5
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: Math.min((p.quantity || 1) + 1, 5) } : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((p) => p.id !== productId);
      return prev.map((p) => (p.id === productId ? { ...p, quantity: Math.max(1, Math.min(quantity, 5)) } : p));
    });
  };

  const increaseQuantity = (productId) => {
    setItems((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, quantity: Math.min((p.quantity || 1) + 1, 5) } : p))
    );
  };

  const decreaseQuantity = (productId) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === productId);
      if (!found) return prev;
      const newQty = (found.quantity || 1) - 1;
      if (newQty <= 0) return prev.filter((p) => p.id !== productId);
      return prev.map((p) => (p.id === productId ? { ...p, quantity: newQty } : p));
    });
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((p) => p.id !== productId));
  };

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, updateQuantity, increaseQuantity, decreaseQuantity }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

export default CartContext;
