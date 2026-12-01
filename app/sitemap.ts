import type {MetadataRoute} from 'next';

type Product = {
    id:number;
    slug:string;
}

export default async function sitemap():Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://ezyshop-beige.vercel.app'
    const response = await fetch('https://dummyjson.com/products?limit=194&skip=0');
    const data: { products: Product[] } = await response.json();
    const productUrls: MetadataRoute.Sitemap = data.products.map((product) => ({
        url: `${baseUrl}/products/${product.id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
    }));
    const staticUrls: MetadataRoute.Sitemap =[
            {
             url: `${baseUrl}/`,
             lastModified: new Date(),
             changeFrequency: 'daily',
             priority: 1.0,
            },
           {
             url: `${baseUrl}/products`,
             lastModified: new Date(),
             changeFrequency: 'daily',
             priority: 0.9,
            },
            {
             url: `${baseUrl}/contact`,
             lastModified: new Date(),
             changeFrequency: 'daily',
             priority: 0.5,
            },
        ]
    return [...productUrls, ...staticUrls];
}