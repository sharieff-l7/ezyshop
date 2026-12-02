import CartPage from "../../features/cart/components/cartPage";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review the products and quantities in your EzyShop shopping cart.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Cart() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CartPage/>
    </Suspense>
  )
}