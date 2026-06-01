"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Navbar() {
  const { cart } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-slate-950 text-white sticky top-0 z-50 shadow-lg shadow-slate-900/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:flex-nowrap">
        <Link href="/" className="flex items-center gap-3 text-white transition hover:text-sky-300">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500 text-lg font-bold shadow-sm shadow-sky-500/20">
            N
          </span>
          <div>
            <div className="text-lg font-semibold">Noida Society Market</div>
            <p className="text-xs text-slate-300">Fast, friendly local shopping</p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-3 text-sm font-medium">
          <Link
            href="/"
            className="rounded-2xl px-4 py-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="rounded-2xl px-4 py-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
          >
            About
          </Link>
          <Link
            href="/cart"
            className="rounded-2xl px-4 py-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
          >
            Cart{itemCount > 0 ? ` (${itemCount})` : ""}
          </Link>
          <Link href="/checkout" className="rounded-2xl bg-sky-500 px-4 py-2 text-white transition hover:bg-sky-400">
            Checkout
          </Link>
        </nav>
      </div>
    </header>
  );
}
