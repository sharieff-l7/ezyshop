
"use client";

import { Product, Props } from "@/lib/types";
import { useCart } from "@/features/cart/components/cartContext";

export default function AddToCartButton({ product }: Props) {
  const {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const cartItem = cart.find((item) => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleIncrement = () => {
    if (quantity < product.stock) {
      addToCart(product);
    }
  };

  const handleDecrement = () => {
    if (quantity === 1) {
      removeFromCart(product.id);
    } else {
      updateQuantity(product.id, quantity - 1);
    }
  };

  if (quantity === 0) {
    return (
      <button
        onClick={() => addToCart(product)}
        disabled={product.stock <= 0}
        className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:bg-gray-300"
      >
        {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
      </button>
    );
  }
  return (
    <div className="flex w-full items-center justify-between overflow-hidden rounded-xl border border-indigo-600">
      <button
        onClick={handleDecrement}
        className="flex h-12 w-14 items-center justify-center bg-indigo-50 text-xl font-bold text-indigo-600 hover:bg-indigo-100"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="text-lg font-bold text-gray-900">
        {quantity}
      </span>
      <button
        onClick={handleIncrement}
        disabled={quantity >= product.stock}
        className="flex h-12 w-14 items-center justify-center bg-indigo-600 text-xl font-bold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
