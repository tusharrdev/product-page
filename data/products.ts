export type Variant = {
  id: string;
  color: string; 
  slug: string;
  priceModifier: number;
};

export type Product = {
  id: string;
  name: string;
  basePrice: number;
  description: string;
  sizes: { id: string; label: string; priceModifier: number }[];
  variants: Variant[];
  images: { base: string }; 
};

const product: Product = {
  id: "tshirt-001",
  name: "Everyday Classic T-Shirt",
  basePrice: 499,
  description: "Soft cotton tee. Choose size & color. Lightweight and comfortable.",
  sizes: [
    { id: "s", label: "S", priceModifier: 0 },
    { id: "m", label: "M", priceModifier: 20 },
    { id: "l", label: "L", priceModifier: 40 },
    { id: "xl", label: "XL", priceModifier: 60 }
  ],
  variants: [
    { id: "v-red", color: "Red", slug: "red", priceModifier: 0 },
    { id: "v-blue", color: "Blue", slug: "blue", priceModifier: 10 },
    { id: "v-green", color: "Green", slug: "green", priceModifier: 5 },
    { id: "v-black", color: "Black", slug: "black", priceModifier: 30 }
  ],
  images: {
    base: "/images/tshirt-base.jpg"
  }
};

export default product;
