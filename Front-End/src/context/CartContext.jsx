import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Load from local storage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      return [];
    }
  });

  // Save to local storage on cart change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const productId = product._id || product.id;
    setCart((prevCart) => {
      const existing = prevCart.find((item) => (item._id || item.id) === productId);
      if (existing) {
        // Increment quantity if it already exists
        return prevCart.map((item) =>
          (item._id || item.id) === productId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      // Add new item with quantity 1
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty < 1) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        (item._id || item.id) === id ? { ...item, qty } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => (item._id || item.id) !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const count = cart.reduce((totalQty, item) => totalQty + item.qty, 0);
  const total = cart.reduce((totalPrice, item) => totalPrice + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, count, total, addToCart, updateQty, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);