"use client";

import Image from "next/image";
import { useCart } from "./cartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartTotal,
  } = useCart();
  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  if (cart.length === 0) {
    return (
      <main className="min-h-[70vh] bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900">
            Your Cart is Empty
          </h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
      {new Date().toLocaleTimeString()}
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
              Shopping Cart
            </h1>
          </div>
        </div>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="flex h-32 w-full shrink-0 items-center justify-center rounded-xl bg-gray-50 p-3 sm:w-32">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    width={120}
                    height={120}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    {product.brand || "Featured Brand"}
                  </p>
                  <h2 className="mt-2 font-bold text-gray-900">
                    {product.title}
                  </h2>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <div className="flex items-center rounded-lg border border-gray-200">
                      <button
                        onClick={() =>
                          updateQuantity(
                            product.id,
                            quantity - 1
                          )
                        }
                        disabled={quantity <= 1}
                        className="px-3 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                      >
                        −
                      </button>
                      <span className="min-w-10 text-center text-sm font-semibold">
                        {quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            product.id,
                            quantity + 1
                          )
                        }
                        disabled={quantity >= product.stock}
                        className="px-3 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() =>
                        removeFromCart(product.id)
                      }
                      className="text-sm font-semibold text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-gray-400">
                    Each Item
                  </p>
                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <aside className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-900">
              Order Summary
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Items ({cartCount})</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">
                  Free
                </span>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">
                    Total Amount
                  </span>
                  <span className="text-2xl font-extrabold text-gray-900">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>
            </div>
            <button
              disabled
              className="mt-7 w-full cursor-not-allowed rounded-xl bg-indigo-600 px-5 py-4 font-semibold text-white opacity-60"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
