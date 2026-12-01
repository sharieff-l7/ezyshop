import type {MetadataRoute} from 'next';

export default function robots():MetadataRoute.Robots {
    return {
        rules:{
            userAgent:"*",
            allow:[
                '/',
                '/products',
                '/products/',
                '/contact',
            ],
            disallow:[
                '/cart'
            ]
        },
        sitemap:'https://ezyshop-beige.vercel.app/sitemap.xml',
    }
}