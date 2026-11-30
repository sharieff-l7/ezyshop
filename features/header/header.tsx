"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/features/cart/components/cartContext"

export default function Header() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const { cartCount } = useCart();
    function handleSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const searchQuery = query.trim().toLowerCase();
        if (searchQuery) {
            router.push(`/products?q=${searchQuery}`);
        }
    }
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
            <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between px-5 py-3 sm:flex-nowrap sm:px-8 sm:py-0">
                <Link
                    href="/"
                    className="group flex items-center gap-3 rounded-xl outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
                >
                    <img
                        src="/ezy-shop-logo.png"
                        alt="EzyShop Logo"
                        width={55}
                        height={55}
                        className="h-12 w-12 rounded-xl object-contain transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-105"
                    />
                    <span className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                        EzyShop
                    </span>
                </Link>
                <form
                    role="search"
                    onSubmit={handleSearch}
                    className="order-3 mt-3 flex w-full items-center sm:order-none sm:mx-4 sm:mt-0 sm:max-w-md"
                >
                    <label htmlFor="header-search" className="sr-only">
                        Search products
                    </label>
                    <input
                        id="header-search"
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search products..."
                        className="h-11 w-full rounded-l-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                    <button
                        type="submit"
                        aria-label="Submit search"
                        className="flex h-11 items-center justify-center rounded-r-lg bg-blue-900 px-4 text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-5 w-5"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-3.5-3.5" />
                        </svg>
                    </button>
                </form>
                <nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-6">
                    <Link
                        href="/"
                        className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:text-base"
                        onClick={()=>setQuery("")}
                    >
                        Home
                    </Link>
                    <Link
                        href="/products"
                        className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:text-base"
                        onClick={()=>setQuery("")}
                    >
                        Products
                    </Link>
                    <Link
                        href="/contact"
                        className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:text-base"
                        onClick={()=>setQuery("")}
                    >
                        Contact
                    </Link>
                    <Link
                        href="/cart"
                        className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:text-base"
                        onClick={()=>setQuery("")}
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-5 w-5"
                        >
                            <circle cx="9" cy="20" r="1" />
                            <circle cx="18" cy="20" r="1" />
                            <path d="M3 3h2l2.7 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6" />
                        </svg>
                        Cart
                        {cartCount > 0 && (
                            <span className=" -right-3 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </nav>
            </div>
        </header>
    );
}
