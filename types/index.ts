export type Currency = "COP" | "USD";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  description: string;
  price: number; // en la unidad menor de la moneda (centavos para COP/USD)
  currency: Currency;
  images: ProductImage[];
  category: string;
  tags?: string[];
  stock: number;
  featured?: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
  cover?: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  currency: Currency;
  image: string;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  zip?: string;
}
