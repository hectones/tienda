"use client";

import { useState } from "react";
import Image from "next/image";
import { categories, products } from "../products/products";
import AddToCartButton from "./AddToCartButton";
import Link from "next/dist/client/link";

export default function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("name-asc");
  const filteredProducts = products
  .filter(
    (product) =>
      selectedCategory === "All" || product.category === selectedCategory
  )
  .filter((product) => {
    const query = searchTerm.trim().toLowerCase();
    return `${product.name} ${product.category} ${product.description}`
      .toLowerCase()
      .includes(query);
  })
  .sort((a, b) => {
    if (sortOrder === "name-asc") return a.name.localeCompare(b.name, "es");
    if (sortOrder === "name-desc") return b.name.localeCompare(a.name, "es");
    if (sortOrder === "price-asc") return a.price - b.price;
    return b.price - a.price;
  });

  return (
    <>
    <div className="flex w-full flex-col">
      <div className="border border-[#2b2d31] p-6 sm:mb-6 flex gap-4">
      <nav
        aria-label="Filtrar por categoría"
        className="flex w-full gap-3 overflow-x-auto"
      >
        <button
         aria-pressed={selectedCategory === "All"}
         className={`flex shrink-0 cursor-pointer flex-col items-center border p-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#D29B49] ${
         selectedCategory === "All"
         ? "border-[#D29B49] bg-[#2a2115] text-[#D29B49]"
         : "border-[#2b2d31] hover:border-[#D29B49] hover:bg-[#1b1b1b]"
          }`}
         onClick={() => setSelectedCategory("All")}
         type="button"
        >
          <span className="flex h-16 items-center text-sm font-semibold p-4">
            Todos
          </span>
        </button>

        {categories.map((category) => (
          <button
            className={`flex shrink-0 cursor-pointer flex-col items-center border p-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#D29B49] ${
              selectedCategory === category.id
                ? "border-[#D29B49] bg-[#2a2115] text-[#D29B49]"
                : "border-[#2b2d31] hover:border-[#D29B49] hover:bg-[#1b1b1b]"
            }`}
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            type="button"
          >
            <Image
              alt={category.name}
              className="h-10 w-24 object-contain"
              height={40}
              src={category.image}
              width={96}
            />
            <span className="mt-1 text-xs">{category.name}</span>
          </button>
        ))}
      </nav>
      <div className="mb-4 flex flex-wrap items-center justify-end gap-2">
  <input
    aria-label="Buscar productos"
    className="w-full border border-[#2b2d31] bg-[#090a0b] px-3 py-2 text-sm text-white placeholder:text-[#777980] sm:w-52"
    placeholder="Buscar productos..."
    type="search"
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
  />
</div>
       </div>
       
                                                 {/* products grid */}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-[#2b2d31] p-6 gap-6">

        {filteredProducts.map((product) => (
          <article key={product.id} className="border border-[#2b2d31] gap-px p-6">
            
            <Link
                aria-label={`View ${product.name}`}
                className={`flex aspect-[4/3] items-center justify-center ${product.background}`}
                href={`/products/${product.id}`}
                role="img"
              >
                <Image
                src={product.image}
                alt={product.name}
                width={1200}
                height={1200}
                className="h-full w-full object-cover"
  />
              </Link>
              <div className="full-width sm:pt-2">
                <p className="text-sm text-[#D29B49]">{categories.find((category) => category.id === product.category)?.name ??
                 product.category}</p>
                <div className="mt-1 flex items-start justify-between gap-3">
                  <h2 className="font-semibold">
                    <Link
                      className="transition hover:text-[#438465]"
                      href={`/products/${product.id}`}
                    >
                      {product.name}
                    </Link>
                  </h2>
                  <p className="shrink-0 font-medium">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#657068]">
                  {product.description}
                </p>
                <div className="mt-auto pt-10">
                  <AddToCartButton productId={product.id} />
                </div>
              </div>
          </article>
        ))}
      </div>
      </div>
    </>
  );
}