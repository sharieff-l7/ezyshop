import type {MetadataRoute} from 'next';

type Product = {
    id:number;
}

export default async function sitemap():Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://ezyshop-beige.vercel.app'
    const response = await fetch('https://dummyjson.com/products?limit=194&skip=0');
    if(!response.ok){
        throw new Error("Failed to fetch products for sitemap");
    }
    const data: { products: Product[] } = await response.json();
    const productUrls: MetadataRoute.Sitemap = data.products.map((product) => ({
        url: `${baseUrl}/products/${product.id}`,
        changeFrequency: 'weekly',
        priority: 0.8,
    }));
    const staticUrls: MetadataRoute.Sitemap =[
            {
             url: `${baseUrl}/`,
             changeFrequency: 'daily',
             priority: 1.0,
            },
           {
             url: `${baseUrl}/products`,
             changeFrequency: 'daily',
             priority: 0.9,
            },
            {
             url: `${baseUrl}/contact`,
             changeFrequency: 'daily',
             priority: 0.5,
            },
        ]
    return [...productUrls, ...staticUrls];
}