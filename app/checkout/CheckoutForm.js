"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/app/components/CartProvider";

export default function CheckoutForm() {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [apartment, setApartment] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderMessage, setOrderMessage] = useState("");

  const totalAmount = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);

  const handlePlaceOrder = async () => {
    setOrderError("");
    setOrderMessage("");

    if (cart.length === 0) {
      setOrderError("Your cart is empty. Add products before placing an order.");
      return;
    }

    if (!name.trim() || !apartment.trim() || !phone.trim() || !email.trim()) {
      setOrderError("Please complete all delivery fields before placing your order.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: name,
          apartment,
          phone,
          email,
          items: cart,
          total: totalAmount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setOrderError(data?.error || "Could not place the order. Please try again.");
        return;
      }

      setOrderMessage("Thank you! Your order has been placed successfully.");
      alert("Thank you! Your order has been placed.");
      clearCart();
      setName("");
      setApartment("");
      setPhone("");
      setEmail("");
    } catch (error) {
      console.error("Order submission failed", error);
      setOrderError("Unable to place your order at this time. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <section className="rounded-4xl bg-slate-950 px-8 py-10 text-white shadow-lg">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h1 className="text-5xl font-bold text-white">Checkout</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                Confirm your delivery details and complete the order for fast society delivery in Noida.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-white/10 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-200">Quick checkout</p>
              <p className="mt-4 text-sm text-slate-200 leading-7">
                Add your details, verify your order, and place it in just a few clicks.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-10 grid gap-8 xl:grid-cols-[1.5fr_0.9fr]">
          <section className="rounded-4xl bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Delivery Information</h2>
                <p className="mt-2 text-sm text-slate-500">Fill in where to deliver your society order.</p>
              </div>
              <span className="rounded-full border border-sky-500/20 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
                Step 1 of 2
              </span>
            </div>

            {orderError && (
              <div className="mt-6 rounded-3xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700">
                {orderError}
              </div>
            )}

            {orderMessage && (
              <div className="mt-6 rounded-3xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-700">
                {orderMessage}
              </div>
            )}

            <div className="mt-8 space-y-5">
              {[
                { label: "Name", placeholder: "Your name", value: name, setValue: setName, type: "text" },
                {
                  label: "Apartment / Block",
                  placeholder: "e.g. Block A, Flat 101",
                  value: apartment,
                  setValue: setApartment,
                  type: "text",
                },
                { label: "Phone", placeholder: "Phone number", value: phone, setValue: setPhone, type: "tel" },
                { label: "Email", placeholder: "Your email address", value: email, setValue: setEmail, type: "email" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-sm font-medium text-slate-700">{field.label}</label>
                  <input
                    type={field.type}
                    value={field.value}
                    onChange={(event) => field.setValue(event.target.value)}
                    placeholder={field.placeholder}
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-4 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-4xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Order Summary</h2>
            <div className="mt-6 space-y-5 text-slate-700">
              <div className="rounded-[1.75rem] bg-slate-50 p-5">
                <p className="font-semibold text-slate-900">Items in cart</p>
                <p className="mt-2 text-sm text-slate-500">
                  {cart.length} item{cart.length === 1 ? "" : "s"} ready for checkout.
                </p>
              </div>
              <div className="space-y-3 rounded-[1.75rem] border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Subtotal</span>
                  <strong className="text-slate-900">₹{totalAmount}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Delivery fee</span>
                  <strong className="text-slate-900">₹99</strong>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="text-base font-semibold text-slate-900">Total</span>
                  <strong className="text-xl font-bold text-slate-900">₹{totalAmount + 99}</strong>
                </div>
              </div>
            </div>
            <button
              onClick={handlePlaceOrder}
              disabled={isSubmitting || cart.length === 0}
              className="mt-8 w-full rounded-3xl bg-sky-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isSubmitting ? "Placing order..." : "Place Order"}
            </button>
            <Link
              href="/"
              className="mt-4 inline-flex w-full justify-center rounded-3xl border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Continue Shopping
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
