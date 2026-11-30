import CartPage from "../../features/cart/components/cartPage";
import { Suspense } from "react";

export default function Cart() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CartPage/>
    </Suspense>
  )
}