import Image from "next/image";
import AddToCartButton from "@/components/molecules/addToCartButton";
import { Suspense } from "react";
import ProductJsonLd from "@/components/ProductJsonLd";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import { cache } from "react";

export const revalidate = 30;
//for pregenerated pages
// export async function generateStaticParams() {
//     const response = await fetch('https://dummyjson.com/products?limit=0');
//     const data = await response.json();
//     return data.products.map(
//         (product: { id: number }) => ({
//             productId: product.id.toString(),
//         })
//     );
// }

const getProductDetails = cache(async (productId: string) => {
    const response = await fetch(`https://dummyjson.com/products/${productId}`,
        {next: {revalidate: 30,tags: [`product-${productId}`],},}
    );
    if (!response.ok) {
        throw new Error('Failed to fetch product');
    }
    return response.json();
});

export async function generateMetadata({
    params,
}: {
    params: Promise<{ productId: string }>;
}): Promise<Metadata> {
    const { productId } = await params;

    try {
        const product = await getProductDetails(productId);

        return {
            title: product.title,
            description: product.description,
            alternates: {
                canonical: `/products/${productId}`,
            },
            openGraph: {
                type: "website",
                title: product.title,
                description: product.description,
                url: `${siteUrl}/products/${productId}`,
                images: [
                    {
                        url: product.thumbnail,
                        alt: product.title,
                    },
                ],
            },
            twitter: {
                card: "summary_large_image",
                title: product.title,
                description: product.description,
                images: [product.thumbnail],
            },
        };
    } catch {
        return {
            alternates: {
                canonical: `/products/${productId}`,
            },
        };
    }
}

async function ProductContent({ params, }: {params:{productId:string}}) {
    const { productId } = await params;
    let product = await getProductDetails(productId);
    return (
        <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
            <ProductJsonLd
                id={product.id}
                title={product.title}
                description={product.description}
                image={product.thumbnail}
                price={product.price}
                brand={product.brand}
                inStock={product.stock > 0}
                url={`${siteUrl}/products/${productId}`}
                rating={product.rating}
                reviewCount={product.reviews?.length}
            />
            <div className="mx-auto max-w-7xl">
                <div className="space-y-4">
                    <div className="flex h-[420px] items-center justify-center rounded-2xl bg-gray-50 p-6">
                        <Image
                            src={product.thumbnail}
                            alt={product.title}
                            width={500}
                            height={500}
                            unoptimized
                            className="h-full w-full object-contain"
                            priority
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                        {product.images.slice(0, 4).map((image: string, index: number) => (
                            <div key={index} className="flex h-24 items-center justify-center rounded-xl border-gray-200 bg-gray-50 p-2">
                                <img
                                    src={image}
                                    alt={`${product.title} ${index + 1}`}
                                    className="h-full w-full object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col justify-center">
                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-indigo-600">
                        {product.brand || "Featured Brand"}
                    </p>
                    <h1 className="text-3xl font-extrabold text-gray-900">
                        {product.title}
                    </h1>
                    <div className="mt-4 flex items-center gap-3">
                        <span className="font-semibold tetxt-gray-700">
                            {product.rating.toFixed(1)}
                        </span>
                        <span className="text-sm text-gray-500">
                            ({product.reviews.length} reviews)
                        </span>
                    </div>
                    <div className="my-6 border-y border-gray-100 py-5">
                        <p className="text-3xl font-extrabold text-gray-500">
                            ${product.price.toFixed(2)}
                        </p>
                        <p className="mt-2 text-sm text-green-600">
                            {product.stock > 0 ? `In Stock - ${product.stock} available` : "Currently Out of Stock"}
                        </p>
                    </div>
                    <div className="space-y-2">
                        <h2 className="text-lg font-bold text-gray-900">
                            Product Description
                        </h2>
                        <p className="text-sm leading-7 text-gray-600">
                            {product.description}
                        </p>
                    </div>
                    <div>
                        <p className="mt-3 text-sm font-bold">
                            {`Warranty - ${product.warrantyInformation || 'N/A'}`}
                        </p>
                    </div>
                    <div className="mb-6">
                        <p className="mt-3 text-sm font-bold">
                            {`Return Policy - ${product.returnPolicy}`}
                        </p>
                    </div>
                    <div className="mb-6">
                        <p className="mt-3 text-sm font-bold">
                            {`Weight - ${product.weight}kg`}
                        </p>
                    </div>
                    <AddToCartButton product={product} />
                </div>
            </div>
        </main>
    )
}

export default async function ProductDetails({ params, }: {params:{productId:string}}) {
  return (
      <Suspense fallback={<div>Loading...</div>}>
        <ProductContent params={params} />
      </Suspense>
  )
}
