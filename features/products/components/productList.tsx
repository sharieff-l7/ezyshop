// 'use client'
// import Productcard from '@/components/molecules/productCard';
// import { Product } from "@/lib/types";
// import { Suspense, useState } from "react";
// import Filter from "@/features/products/components/filter"

// const PAGE_SIZE = 12;

// export default function ProductList({ products }: { products: Product[] }) {
//     const [productsList, setProductsList] = useState<Product[]>(products);
//     const filterProducts = (price: Array<number>, rating: number) => {
//         setProductsList(products.filter((product: Product) =>
//             product.price <= price[1] && product.price >= price[0] && product.rating >= rating
//         ));
//     }
//     return (
//         <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
//             <Filter filter={filterProducts}></Filter>
//             <Suspense fallback={<div>Loading...</div>}>
//                 <div className="mx-auto max-w-7xl">
//                     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//                         {productsList && productsList.map((product: Product) => (
//                             <Productcard key={product.id} product={product} />
//                         ))}
//                     </div>
//                 </div>
//             </Suspense>
//         </section>
//     )
// }

"use client";

import Productcard from "@/components/molecules/productCard";
import { Product, ProductListProps } from "@/lib/types";
import { useState, useEffect, useRef, useCallback } from "react";
import Filter from "@/features/products/components/filter";

export default function ProductList({ products, limit, query }: ProductListProps) {
    const [productsList, setProductsList] = useState<Product[]>(products);
    const skipRef = useRef(products.length);
    const loadingRef = useRef(false);
    const observerRef = useRef<HTMLDivElement | null>(null);
    const filterProducts = (price: Array<number>, rating: number) => {
        setProductsList(products.filter((product: Product) =>
            product.price <= price[1] && product.price >= price[0] && product.rating >= rating
        ));
        console.log(productsList, 3.5 >= rating)
    }
    const fetchNextPage = useCallback(async () => {
        if (loadingRef.current) return;
        loadingRef.current = true;
        const url = query
            ? `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skipRef.current}`
            : `https://dummyjson.com/products?limit=${limit}&skip=${skipRef.current}`;

        const response = await fetch(url);
        const data = await response.json();
        setProductsList(prev => [...prev, ...data.products]);
        skipRef.current += data.products.length;
        loadingRef.current = false;
    }, [query, limit]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting) {
                    fetchNextPage();
                }
            },
            {
                root: null,
                rootMargin: "200px",
                threshold: 0
            }
        );
        if (observerRef.current) {
            observer.observe(observerRef.current);
        }
        return () => observer.disconnect();
    }, [fetchNextPage]);

    return (
        <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
            <Filter filter={filterProducts} />
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {productsList.map(product => (
                        <Productcard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
                <div ref={observerRef}></div>
            </div>
        </section>
    );
}
