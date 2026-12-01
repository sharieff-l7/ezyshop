import CartPage from "../../features/cart/components/cartPage";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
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