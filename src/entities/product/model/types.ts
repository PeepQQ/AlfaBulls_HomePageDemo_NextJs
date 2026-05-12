export interface ProductData extends Product {
  variants: ProductVariant[];
}

export interface Product {
  id: number;
  name: string;
  slug: string;
}

export interface ProductVariant {
  id: number;
  weight: string;
  price: number;
  oldprice: number | null;
  stock: number;
  image: string;
}
