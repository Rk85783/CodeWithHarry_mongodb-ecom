"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "./components/CartProvider";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [searchError, setSearchError] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const handleSearch = async () => {
    setSearchError("");
    setIsSearching(true);

    try {
      const res = await fetch("/api/ai-search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("AI search failed", data);
        setSearchError(data?.error || "Search failed. Showing all products.");
        return;
      }

      if (!Array.isArray(data)) {
        console.error("Unexpected search response", data);
        setSearchError("Search returned no products. Showing all products.");
        return;
      }

      setProducts(data);
    } catch (error) {
      console.error("Search request failed", error);
      setSearchError("Unable to search right now. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-600">Loading products...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-4 inline-flex rounded-full bg-sky-500/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">
                Noida society shopping
              </p>
              <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                One marketplace for everything your society needs.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Discover products for home, office, grocery, fitness, fashion, and local delivery — all built for
                residents of Noida society.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  onClick={() => setQuery("")}
                  className="inline-flex items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
                >
                  Shop now
                </button>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-3xl border border-white/15 bg-white/10 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/20"
                >
                  About the market
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Why members love it</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Fast local delivery",
                  "Curated everyday essentials",
                  "Simple cart and checkout",
                  "Responsive mobile-friendly UI",
                ].map((feature) => (
                  <div key={feature} className="rounded-3xl bg-slate-950/70 p-5">
                    <p className="text-sm text-slate-300">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Search products</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">Find what your society needs today</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-[350px]">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="text"
                  placeholder="Search products by name, category, or use case"
                  className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-4 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none"
                />
                {isSearching && (
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-slate-500">
                    Searching...
                  </div>
                )}
              </div>
              <button
                className="rounded-3xl bg-sky-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-400"
                onClick={handleSearch}
                disabled={isSearching}
              >
                {isSearching ? "Searching..." : "Search"}
              </button>
            </div>
          </div>

          {searchError && (
            <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
              {searchError}
            </div>
          )}

          {isSearching && (
            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 shadow-sm">
              <strong>Loading results…</strong> Please wait while we find the best products for your query.
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Showing products</p>
            <h2 className="text-3xl font-bold text-slate-900">Browse all items</h2>
          </div>
          <p className="text-sm text-slate-600">{products.length} products available for your society.</p>
        </div>

        {products.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500 shadow-sm">
            <p className="text-xl font-semibold">No products found</p>
            <p className="mt-2 text-sm">Try a different keyword or clear the search to see everything.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <div
                key={product._id}
                className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-64 overflow-hidden bg-slate-100 transition duration-300 group-hover:scale-[1.01]">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">No image</div>
                  )}
                </div>
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                      {product.category}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">Fast delivery</span>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900 line-clamp-2">{product.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600 line-clamp-3">{product.description}</p>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-500">Price</p>
                      <p className="text-2xl font-bold text-slate-900">₹{product.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => addToCart(product)}
                        className="rounded-3xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
                      >
                        Add to Cart
                      </button>
                      <Link
                        href={`/product/${product._id}`}
                        className="rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
