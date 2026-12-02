type ProductJsonLdProps = {
    id:number;
    title:string;
    description:string;
    image:string;
    price:number;
    brand?:string;
    inStock:boolean;
    url:string;
    rating?: number;
    reviewCount?: number;
};

export default function ProductJsonLd({
id,
title,
description,
image,
price,
brand,
inStock,
url,
rating,
reviewCount,
}: ProductJsonLdProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": `${url}#product`,
        "name": title,
        "description": description,
        "image": [image],
        "sku": String(id),
        "offers": {
            "@type": "Offer",
            "@id": `${url}#offer`,
            "priceCurrency": "USD",
            "price": price,
            "availability": inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            "itemCondition": "https://schema.org/NewCondition",
            "url": url,
        },
        "brand": brand ? {
            "@type": "Brand",
            "name": brand,
        } : undefined,
        "aggregateRating": rating && reviewCount
            ? {
                "@type": "AggregateRating",
                "ratingValue": rating,
                "reviewCount": reviewCount,
            }
            : undefined,
        "url": url,
    };

    return (
        <script 
         type="application/ld+json"
         dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
         }}
         />
    );
}