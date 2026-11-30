export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    brand: string;
    rating: number;
    thumbnail: string;
    image: string[];
    reviews: { rating: number; comment: string; date: string; reviewerName: number; reviewerEmail: string }[];
    stock: number;
    category: string;
}

export interface Props {
  product: Product;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  cartCount: number;
  cartTotal: number;
}

export type ProductListProps = {
    products: Product[];
    limit: number;
    query: string;
};