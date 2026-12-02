import Link from "next/link";
import StoreHeader from "../components/StoreHeader";
import CartContent from "../components/CartContent";

export default function CartPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f2] text-[#17211c]">
      <StoreHeader />
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-10">
        <Link className="text-sm text-[#657068] hover:text-[#193d2d]" href="/">
          ← Continue shopping
        </Link>
        <h1 className="mb-8 mt-5 text-4xl font-semibold tracking-tight">
          Your cart
        </h1>
        <CartContent />
      </section>
    </main>
  );
}
