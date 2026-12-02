"use client";

import { useState } from "react";

export default function CheckoutForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      className="rounded-2xl border border-[#e6e9e3] bg-white p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <p className="mb-6 rounded-xl bg-[#f7f7f2] p-4 text-sm leading-6 text-[#657068]">
        Demo checkout only. This form does not submit your information or process
        a payment.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          First name
          <input
            autoComplete="given-name"
            className="mt-2 w-full rounded-lg border border-[#d9e1d9] px-3 py-2.5 font-normal"
            name="firstName"
            required
          />
        </label>
        <label className="text-sm font-medium">
          Last name
          <input
            autoComplete="family-name"
            className="mt-2 w-full rounded-lg border border-[#d9e1d9] px-3 py-2.5 font-normal"
            name="lastName"
            required
          />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Email
          <input
            autoComplete="email"
            className="mt-2 w-full rounded-lg border border-[#d9e1d9] px-3 py-2.5 font-normal"
            name="email"
            required
            type="email"
          />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Street address
          <input
            autoComplete="street-address"
            className="mt-2 w-full rounded-lg border border-[#d9e1d9] px-3 py-2.5 font-normal"
            name="address"
            required
          />
        </label>
        <label className="text-sm font-medium">
          City
          <input
            autoComplete="address-level2"
            className="mt-2 w-full rounded-lg border border-[#d9e1d9] px-3 py-2.5 font-normal"
            name="city"
            required
          />
        </label>
        <label className="text-sm font-medium">
          Postal code
          <input
            autoComplete="postal-code"
            className="mt-2 w-full rounded-lg border border-[#d9e1d9] px-3 py-2.5 font-normal"
            name="postalCode"
            required
          />
        </label>
      </div>

      <button
        className="mt-7 w-full rounded-full bg-[#193d2d] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#28583f]"
        type="submit"
      >
        Place demo order
      </button>

      {submitted && (
        <p className="mt-4 rounded-xl bg-[#e7eee7] p-4 text-sm text-[#38684e]" role="status">
          Demo order received. No payment has been processed.
        </p>
      )}
    </form>
  );
}
