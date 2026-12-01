"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product, CartItem, CartContextType } from "@/lib/types";

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("ezyshop-cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch {
      localStorage.removeItem("ezyshop-cart");
    } finally {
      setHydrated(true);
    }
  }, []);
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("ezyshop-cart", JSON.stringify(cart));
    }
  }, [cart, hydrated]);
  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.product.id === product.id
      );
      if (existingItem) {
        return previousCart.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock
                ),
              }
            : item
        );
      }
      return [
        ...previousCart,
        {
          product,
          quantity: 1,
        },
      ];
    });
  };
  const removeFromCart = (productId: number) => {
    setCart((previousCart) =>previousCart.filter((item) => item.product.id !== productId)
    );
  };
  const updateQuantity = (
    productId: number,
    quantity: number
  ) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: Math.min(
                Math.max(1, quantity),
                item.product.stock
              ),
            }
          : item
      )
    );
  };
  const cartCount = cart.reduce((total, item) => total + item.quantity,0);
  const cartTotal = cart.reduce((total, item) =>total + item.product.price * item.quantity,0);
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
//   if (!context) {
//     throw new Error(
//       "useCart must be used inside CartProvider"
//     );
//   }
  return context;
}
