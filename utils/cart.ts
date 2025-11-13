export type CartItem = {
  productId: string;
  name: string;
  variant: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
};

const STORAGE_KEY = "npb_cart_v1";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addToCart(item: CartItem) {
  const cart = getCart();

  const idx = cart.findIndex(
    (c) => c.productId === item.productId && c.variant === item.variant && c.size === item.size
  );
  if (idx >= 0) {
    cart[idx].quantity += item.quantity;
  } else {
    cart.push(item);
  }
  saveCart(cart);
}
