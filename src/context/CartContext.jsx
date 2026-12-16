import { createContext, useContext, useState } from "react";

export const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
};

const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  const addToCart = ({ id, name, price, img }) => {
    setCart((prev) => {
      const exists = prev.some((item) => item.id === id);
      if (exists) {
        return prev.map((item) =>
          item.id === id ? { ...item, count: item.count + 1 } : item
        );
      }
      return [...prev, { id, name, price, img, count: 1 }];
    });
  };

  const increaseCount = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const decreaseCount = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + item.price * item.count, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, increaseCount, decreaseCount, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
