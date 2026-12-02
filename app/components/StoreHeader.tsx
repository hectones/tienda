"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CART_CHANGE_EVENT, readCart } from "../cart/cart-data";
import { text } from "stream/consumers";
import Image from "next/image";

export default function StoreHeader() {
  const [itemCount, setItemCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      setItemCount(readCart().reduce((total, item) => total + item.quantity, 0));
    };

    updateCount();
    window.addEventListener(CART_CHANGE_EVENT, updateCount);
    window.addEventListener("storage", updateCount);
    return () => {
      window.removeEventListener(CART_CHANGE_EVENT, updateCount);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  return (
    <header className="w-full border-b border-[#2b2d31]">
  <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
   
  <Link href="/" aria-label="Inicio"
  className="flex h-18 w-18 items-center justify-center rounded-full bg-[#121316]">
  <Image
    src="/logo.png"
    alt="La Ultima Frontera Logo"
    width={52}
    height={52}
    priority
    className="h-14 w-14 object-contain"
  />
</Link>
      <nav aria-label="Main navigation" className="flex items-center gap-5">
          <a
  href="https://www.instagram.com/laultimafronteravzla/"
  target="_blank"
  rel="noopener noreferrer"
  className="text-sm font-medium text-[#D29B49] transition hover:text-[#fffffe]"
>
   <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className="h-5 w-5"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
  </svg>
</a>
        <Link
          className="text-center font-medium text-[#D29B49] transition hover:text-[#fffffe]"
          href="/"
        >
          Shop
        </Link>
        <Link
          className="inline-flex items-center gap-1 rounded-full text-sm font-medium transition hover:border-[#438465] hover:text-[#D29B49]"
          href="/cart"
        >
         <svg
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth={2}
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <circle cx="9" cy="21" r="1"></circle>
  <circle cx="20" cy="21" r="1"></circle>
  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
</svg>{itemCount > 0 ? ` (${itemCount})` : ""}
        </Link>
      </nav>
        </div>
    </header>
  );
}
