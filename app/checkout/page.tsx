import Link from "next/link";
import CheckoutForm from "../components/CheckoutForm";
import StoreHeader from "../components/StoreHeader";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f2] text-[#17211c]">
      <StoreHeader />
      <section className="mx-auto max-w-3xl px-6 pb-20 pt-10 sm:px-10">
        <Link className="text-sm text-[#657068] hover:text-[#193d2d]" href="/cart">
          ← Back to cart
        </Link>
        <h1 className="mb-3 mt-5 text-4xl font-semibold tracking-tight">
          Checkout
        </h1>
        <p className="mb-8 text-[#657068]">
          Enter your delivery details to preview the checkout experience.
        </p>
        <CheckoutForm />
      </section>
    </main>
  );
}
