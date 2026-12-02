"use client";

import { useState } from "react";
import { readCart, saveCart } from "../cart/cart-data";

export default function AddToCartButton({
  productId,
}: {
  productId: string;
}) {
  const [added, setAdded] = useState(false);

  function addToCart() {
    const cart = readCart();
    const existingItem = cart.find((item) => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ productId, quantity: 1 });
    }

    saveCart(cart);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      className="w-full bg-[#fffffe] px-5 py-3 text-sm font-medium text-black transition hover:bg-[#D29B49]"
      onClick={addToCart}
      type="button"
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
