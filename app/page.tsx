import Link from "next/link";
import AddToCartButton from "./components/AddToCartButton";
import StoreHeader from "./components/StoreHeader";
import { categories, products } from "./products/products";
import ProductCatalog from "./components/ProductCatalog";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#121316] text-[#fffffe]">
      <StoreHeader />
      <section className="mx-auto w-full sm:px-12 sm:pb-12">
        <div className="-mx-6 mb-12 border-b border-[#2b2d31] px-6 pb-18 text-center sm:-mx-20 sm:px-30 sm:pt-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(18,19,22,.55), rgba(18,19,22,.8)), url('/samples/background.jpg')",
            backgroundPosition: "center 35%",
          }}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#D29B49]">
            Tu hobby store favorita!
          </p>
          <h1 className="text-centertext-5xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-7xl">
            La Ultima Frontera
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-8 text-[#B2B2B2]">
           Encuentra los mejores productos de tcg, juegos de mesa y más en nuestra tienda.
          </p>
        </div>

        <div className="flex flex-row">
            <ProductCatalog />
        </div>
      </section>
      <footer className="px-6 py-7 text-center text-sm text-[#657068] border-t border-[#2b2d31]">
        Sample store built with Next.js and Tailwind CSS.
      </footer>
    </main>
  );
}
