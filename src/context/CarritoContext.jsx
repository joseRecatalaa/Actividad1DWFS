import { createContext, useCallback, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const CarritoContext = createContext(null);

export function CarritoProvider({ children }) {
  const [items, setItems] = useLocalStorage("carrito", []);
  const [isCarritoOpen, setIsCarritoOpen] = useState(false);

  // useCallback mantiene la misma función entre renders, así se puede usar
  // como dependencia de un useEffect (ver Layout)
  const openCarrito = useCallback(() => setIsCarritoOpen(true), []);
  const closeCarrito = useCallback(() => setIsCarritoOpen(false), []);

  const addToCarrito = (book) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === book.id);

      if (!existing) {
        return [...current, { ...book, quantity: 1 }];
      }

      // Los digitales no tienen límite
      if (book.stock !== null && existing.quantity >= book.stock) {
        return current;
      }

      return current.map((item) =>
        item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item,
      );
    });

    openCarrito();
  };

  const removeFromCarrito = (bookId) => {
    setItems((current) => current.filter((item) => item.id !== bookId));
  };

  const clearCarrito = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.precio * item.quantity,
    0,
  );

  return (
    <CarritoContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        addToCarrito,
        removeFromCarrito,
        clearCarrito,
        isCarritoOpen,
        openCarrito,
        closeCarrito,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}

export const useCarrito = () => useContext(CarritoContext);
