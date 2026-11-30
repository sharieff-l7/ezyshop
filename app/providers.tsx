"use client";

import { ReactNode } from "react";
import { CartProvider } from "@/features/cart/components/cartContext";

export default function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <CartProvider>
      {children}
    </CartProvider>
  );
}
