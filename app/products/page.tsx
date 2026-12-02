import ProductList from "@/features/products/components/productList";
import { Product } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Products",
  description: "Browse EzyShop products, filter by price and rating, and find the right deal.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Shop Products | EzyShop",
    description: "Browse EzyShop products, filter by price and rating, and find the right deal.",
  },
};

export const revalidate = 30;

const LIMIT = 12;

async function getProducts(q?: string) {
    const url = q ? `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}&limit=${LIMIT}&skip=0`
                  : `https://dummyjson.com/products?limit=${LIMIT}&skip=0`;
    const response = await fetch(url, {next: { revalidate: 30, tags: ["products"] }});
    const data = await response.json();
    return {
        products: data.products as Product[],
        limit: data.limit
    };
}

// async function getProducts(q?: string) {
//     const searchQuery = q || "";
//     const response = await fetch('https://dummyjson.com/products/search?limit=12&skip=0',
//         { next: { revalidate: 30, tags: ['products'] } }
//     );
//     const data = await response.json();
//     const filteredProducts = searchQuery
//         ? data.products.filter((product: Product) => {
//             const query = searchQuery.toLowerCase();
//             return [
//                 product.title,
//                 product.description,
//                 product.brand,
//                 product.category
//             ].some(value => String(value ?? '').toLowerCase().includes(query))
//         })
//         : data.products;
//     return filteredProducts;
// }

export default async function Products({searchParams}:{searchParams:Promise<{q?:string;}>}) {
    const { q } = await searchParams;
    const data = await getProducts(q);
    return (
        <>
          <h1 className="sr-only">
            {q ? `Search results for ${q}` : "Shop all products"}
          </h1>
          <ProductList
            products={data.products}
            limit={data.limit}
            query={q || ""}
        />
        </>
    )
}
