"use client";

import Link from "next/link";
import { useCart } from "../components/CartProvider";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const totalAmount = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0);
  const formattedTotal = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(totalAmount);

  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 rounded-4xl bg-white p-8 shadow-lg">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900">Your Cart</h1>
              <p className="mt-2 text-slate-600">Easily review your selected items and continue to fast checkout.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-3xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Continue shopping
              </Link>
              <button
                onClick={clearCart}
                className="rounded-3xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
              >
                Clear cart
              </button>
            </div>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-4xl border border-slate-200 bg-white p-12 text-center text-slate-700 shadow-sm">
            <h2 className="text-3xl font-semibold text-slate-900">Your cart is empty</h2>
            <p className="mt-4 text-slate-500">
              Browse the shop and add items to your cart. Everything is ready for Noida society delivery.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex rounded-3xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
            >
              Shop products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 xl:grid-cols-[1.6fr_0.9fr]">
            <div className="rounded-4xl bg-white p-6 shadow-sm">
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item._id} className="rounded-[1.75rem] border border-slate-200 p-5 shadow-sm">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-28 w-28 overflow-hidden rounded-3xl bg-slate-100">
                          {item.image ? (
                            <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                          ) : (
                            <div className="flex h-full items-center justify-center text-slate-400">No image</div>
                          )}
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                          <p className="mt-2 text-sm text-slate-500">{item.category || "General"}</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-start gap-3 md:items-end">
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-slate-500 min-w-[40px]">Qty</span>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item._id, e.target.value)}
                            className="w-20 rounded-2xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none"
                          />
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-500">Price</p>
                          <p className="text-lg font-semibold text-slate-900">₹{item.price}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="rounded-3xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-4xl bg-white p-8 shadow-lg">
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Order total</p>
                  <p className="mt-2 text-4xl font-bold text-slate-900">{formattedTotal}</p>
                </div>
                <div className="rounded-[1.75rem] bg-slate-50 p-5">
                  <p className="text-sm font-semibold text-slate-700">Estimated delivery</p>
                  <p className="mt-2 text-sm text-slate-500">Local society delivery within 2-3 days.</p>
                </div>
                <Link
                  href="/checkout"
                  className="block rounded-3xl bg-sky-600 px-6 py-4 text-center text-base font-semibold text-white transition hover:bg-sky-500"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
