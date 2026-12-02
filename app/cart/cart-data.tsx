export type CartItem = {
  productId: string;
  quantity: number;
};

const CART_STORAGE_KEY = "your-store-cart";
export const CART_CHANGE_EVENT = "your-store-cart-change";

export function readCart(): CartItem[] {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);
  if (!savedCart) return [];

  const parsed: unknown = JSON.parse(savedCart);
  if (!Array.isArray(parsed)) return [];

  return parsed.filter(
    (item): item is CartItem =>
      typeof item === "object" &&
      item !== null &&
      "productId" in item &&
      typeof item.productId === "string" &&
      "quantity" in item &&
      typeof item.quantity === "number" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0,
  );
}

export function saveCart(cart: CartItem[]) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event(CART_CHANGE_EVENT));
}
