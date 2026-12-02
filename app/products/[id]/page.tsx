import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "../../components/AddToCartButton";
import StoreHeader from "../../components/StoreHeader";
import { products } from "../products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f7f7f2] text-[#17211c]">
      <StoreHeader />
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-10">
        <Link className="text-sm text-[#657068] hover:text-[#193d2d]" href="/">
          ← Back to shop
        </Link>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
          <div
            className={`flex aspect-square items-center justify-center rounded-[2rem] text-8xl ${product.background}`}
            aria-label={`${product.name} product illustration`}
            role="img"
          >
            {product.image}
          </div>
          <div>
            <p className="text-sm font-medium text-[#438465]">
              {product.category}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 text-2xl font-medium">${product.price.toFixed(2)}</p>
            <p className="mt-5 leading-7 text-[#5b665f]">
              {product.description}
            </p>
            <div className="mt-8 max-w-sm">
              <AddToCartButton productId={product.id} />
            </div>
            <p className="mt-4 text-sm text-[#657068]">
              Sample product for learning. No real inventory is connected.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
