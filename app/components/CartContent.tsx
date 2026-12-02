"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CART_CHANGE_EVENT, readCart, saveCart } from "../cart/cart-data";
import { products } from "../products/products";

export default function CartContent() {
  const [cart, setCart] = useState<ReturnType<typeof readCart> | null>(null);

  useEffect(() => {
    const updateCart = () => setCart(readCart());
    const frame = window.requestAnimationFrame(updateCart);
    window.addEventListener(CART_CHANGE_EVENT, updateCart);
    window.addEventListener("storage", updateCart);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener(CART_CHANGE_EVENT, updateCart);
      window.removeEventListener("storage", updateCart);
    };
  }, []);

  if (cart === null) {
    return <p className="text-[#657068]">Loading your cart…</p>;
  }

  const currentCart = cart;
  const cartProducts = currentCart.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    return product ? [{ ...item, product }] : [];
  });
  const total = cartProducts.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  function updateQuantity(productId: string, quantity: number) {
    const updatedCart =
      quantity > 0
        ? currentCart.map((item) =>
            item.productId === productId ? { ...item, quantity } : item,
          )
        : currentCart.filter((item) => item.productId !== productId);
    saveCart(updatedCart);
    setCart(updatedCart);
  }

  if (cartProducts.length === 0) {
    return (
      <div className="rounded-2xl border border-[#e6e9e3] bg-white p-8 text-center">
        <p className="text-lg font-medium">Your cart is empty.</p>
        <p className="mt-2 text-[#657068]">Find something you love in the shop.</p>
        <Link
          className="mt-6 inline-flex rounded-full bg-[#D29B49] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#9F712B]"
          href="/"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        {cartProducts.map(({ product, quantity }) => (
          <article
            className="flex flex-col gap-5 rounded-2xl border border-[#e6e9e3] bg-white p-5 sm:flex-row sm:items-center"
            key={product.id}
          >
            <div
              className={`flex h-28 w-full shrink-0 items-center justify-center rounded-xl text-5xl sm:w-28 ${product.background}`}
              aria-hidden="true"
            >
  
                              <Image
                              src={product.image}
                              alt={product.name}
                              width={1200}
                              height={1200}
                              className="h-full w-full object-cover"
                />

            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-[#657068]">{product.category}</p>
              <h2 className="mt-1 font-semibold">{product.name}</h2>
              <p className="mt-2 text-sm">${product.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-3">
              <label className="sr-only" htmlFor={`quantity-${product.id}`}>
                Quantity for {product.name}
              </label>
              <input
                className="w-20 rounded-lg border border-[#d9e1d9] px-3 py-2"
                id={`quantity-${product.id}`}
                min="0"
                onChange={(event) =>
                  updateQuantity(product.id, Number(event.target.value))
                }
                type="number"
                value={quantity}
              />
              <button
                className="text-sm text-[#657068] underline hover:text-[#193d2d]"
                onClick={() => updateQuantity(product.id, 0)}
                type="button"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      <aside className="h-fit rounded-2xl border border-[#e6e9e3] bg-white p-6">
        <h2 className="text-lg font-semibold">Order summary</h2>
        <div className="mt-5 flex justify-between border-t border-[#e6e9e3] pt-5">
          <span>Subtotal</span>
          <span className="font-semibold">${total.toFixed(2)}</span>
        </div>
        <p className="mt-3 text-sm leading-6 text-[#657068]">
          Shipping and taxes are not included in this demo.
        </p>
        <Link
          className="mt-6 flex justify-center rounded-full bg-[#193d2d] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#28583f]"
          href="/checkout"
        >
          Continue to checkout
        </Link>
      </aside>
    </div>
  );
}
