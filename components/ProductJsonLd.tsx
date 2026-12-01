type ProductJsonLdProps = {
    id:number;
    title:string;
    description:string;
    image:string;
    price:number;
    brand?:string;
    inStock:boolean;
    url:string;
};

export default function ProductJsonLd({
id,
title,
description,
image,
price,
brand,
inStock,
url
}: ProductJsonLdProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": title,
        "description": description,
        "image": [image],
        "offers": {
            "@type": "Offer",
            "priceCurrency": "USD",
            "price": price,
            "availability": inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
        },
        "brand": brand,
        "url": url
    };

    return (
        <script 
         type="application/ld+json"
         dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/"/g, '\u003c') }}
         />
    );
}