
import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

type Product = {
  id: number;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteUrl;

  let productUrls: MetadataRoute.Sitemap = [];

  try {
    const response = await fetch(
      'https://dummyjson.com/products?limit=194&skip=0',
      {
        next: { revalidate: 3600 },
      }
    );

    if (response.ok) {
      const data: { products: Product[] } = await response.json();

      productUrls = data.products.map((product) => ({
        url: `${baseUrl}/products/${product.id}`,
        changeFrequency: 'weekly',
        priority: 0.8,
      }));
    } else {
      console.error('Product API failed:', response.status);
    }
  } catch (error) {
    console.error('Sitemap product fetch failed:', error);
  }

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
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
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  return [...staticUrls, ...productUrls];
}
