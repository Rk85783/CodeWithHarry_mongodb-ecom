"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function ProductDetail({ product }) {
  const { addToCart } = useCart();

  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6 rounded-[2rem] bg-white p-6 shadow-lg md:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="rounded-[1.75rem] bg-slate-100 p-4 shadow-inner md:p-6">
              <div className="relative h-96 overflow-hidden rounded-[1.5rem] bg-slate-200">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">No image available</div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
                    {product.category || "General"}
                  </span>
                  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                    Perfect for Noida residents
                  </span>
                </div>
                <h1 className="text-5xl font-bold text-slate-900">{product.title}</h1>
                <p className="mt-6 text-lg leading-8 text-slate-700">{product.description}</p>
              </div>

              <div className="space-y-6">
                <div className="rounded-[1.75rem] bg-slate-50 p-6 shadow-sm">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Price</p>
                      <p className="mt-2 text-4xl font-semibold text-slate-900">₹{product.price}</p>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="rounded-3xl bg-sky-600 px-8 py-4 text-base font-semibold text-white transition hover:bg-sky-500"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-3xl border border-slate-300 px-6 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Back to shop
                  </Link>
                  <Link
                    href="/cart"
                    className="inline-flex items-center justify-center rounded-3xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    View Cart
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
