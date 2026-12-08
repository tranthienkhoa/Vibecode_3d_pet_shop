"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, size: string, color: string) => void;
  updateQuantity: (
    id: string,
    size: string,
    color: string,
    quantity: number
  ) => void;
  getTotal: () => number;
  getItemCount: () => number;
  clearCart: () => void;
  hydrated: boolean;
}

const STORAGE_KEY = "3d_pet_shop_cart";

const CartContext = createContext<CartContextValue | undefined>(undefined);

function isSameItem(a: CartItem, id: string, size: string, color: string) {
  return a.id === id && a.size === size && a.color === color;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage data
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  function addToCart(newItem: CartItem) {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) =>
        isSameItem(item, newItem.id, newItem.size, newItem.color)
      );
      if (existingIndex === -1) {
        return [...prev, newItem];
      }
      return prev.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: item.quantity + newItem.quantity }
          : item
      );
    });
  }

  function removeFromCart(id: string, size: string, color: string) {
    setItems((prev) =>
      prev.filter((item) => !isSameItem(item, id, size, color))
    );
  }

  function updateQuantity(
    id: string,
    size: string,
    color: string,
    quantity: number
  ) {
    if (quantity <= 0) {
      removeFromCart(id, size, color);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        isSameItem(item, id, size, color) ? { ...item, quantity } : item
      )
    );
  }

  function getTotal() {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  function getItemCount() {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }

  function clearCart() {
    setItems([]);
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotal,
        getItemCount,
        clearCart,
        hydrated,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
