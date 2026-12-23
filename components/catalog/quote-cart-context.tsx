"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { X, Trash2, ShoppingCart, CheckCircle2, ArrowRight } from "lucide-react";

export type QuoteCartItem = {
  slug: string;
  modelNo: string;
  name: string;
  dnSize: string;
  image: string;
  quantity: number;
};

type QuoteCartContextType = {
  items: QuoteCartItem[];
  totalCount: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<QuoteCartItem, "quantity">, qty?: number) => void;
  updateQty: (slug: string, qty: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
};

const STORAGE_KEY = "sf6couplings_quote_cart_v1";

const QuoteCartContext = createContext<QuoteCartContextType | null>(null);

export function QuoteCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteCartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, hydrated]);

  const addItem = (item: Omit<QuoteCartItem, "quantity">, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === item.slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === item.slug ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { ...item, quantity: qty }];
    });
    setIsOpen(true);
  };

  const updateQty = (slug: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.slug !== slug));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, quantity: qty } : i))
    );
  };

  const removeItem = (slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  };

  const clearCart = () => setItems([]);

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <QuoteCartContext.Provider
      value={{
        items,
        totalCount,
        isOpen,
        setIsOpen,
        addItem,
        updateQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
      <QuoteCartDrawer />
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart() {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) {
    throw new Error("useQuoteCart must be used within QuoteCartProvider");
  }
  return ctx;
}

function QuoteCartDrawer() {
  const { items, isOpen, setIsOpen, updateQty, removeItem, clearCart } = useQuoteCart();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-[#006837]" />
            <h2 className="text-sm font-bold text-gray-900">
              Quote Cart ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setSubmitted(false);
            }}
            className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            aria-label="Close quote cart"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#006837]" />
              <h3 className="mt-3 text-base font-bold text-gray-900">
                RFQ Submitted Successfully
              </h3>
              <p className="mt-2 text-xs leading-5 text-gray-600">
                Your quote request has been recorded. We will follow up at{" "}
                <span className="font-semibold">{email || "your email"}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setSubmitted(false);
                  setIsOpen(false);
                }}
                className="mt-6 rounded bg-[#006837] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00522b]"
              >
                Done &amp; Clear Cart
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-14 text-center">
              <p className="text-sm font-medium text-gray-700">
                Your quote cart is currently empty.
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Browse self-sealing couplings, OEM adapters, or kits to add parts for pricing &amp; lead time.
              </p>
              <Link
                href="/catalog"
                onClick={() => setIsOpen(false)}
                className="mt-5 inline-flex items-center gap-1.5 rounded bg-[#006837] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00522b]"
              >
                Browse All 79 Parts <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <ul className="divide-y divide-gray-200 border border-gray-200 rounded">
                {items.map((item) => (
                  <li key={item.slug} className="flex items-center gap-3 p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.modelNo}
                      className="h-12 w-12 shrink-0 rounded border border-gray-200 bg-white object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="block truncate text-xs font-bold text-[#006837] hover:underline"
                      >
                        {item.modelNo}
                      </Link>
                      <p className="truncate text-xs text-gray-700">{item.name}</p>
                      <p className="text-[11px] text-gray-500">{item.dnSize}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input
                        id={`quote-qty-${item.slug}`}
                        name={`qty_${item.slug}`}
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => updateQty(item.slug, Number(e.target.value))}
                        className="w-14 rounded border border-gray-300 px-2 py-1 text-center text-xs"
                        aria-label={`Quantity for ${item.modelNo}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug)}
                        className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Remove ${item.modelNo}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-gray-800">
                  Request Formal Quotation
                </h3>
                <div>
                  <label
                    htmlFor="quote-email"
                    className="mb-1 block text-xs font-medium text-gray-700"
                  >
                    Work Email *
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@company.com"
                    className="w-full rounded border border-gray-300 px-3 py-1.5 text-xs focus:border-[#006837] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-company"
                    className="mb-1 block text-xs font-medium text-gray-700"
                  >
                    Company / Utility
                  </label>
                  <input
                    id="quote-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company name"
                    className="w-full rounded border border-gray-300 px-3 py-1.5 text-xs focus:border-[#006837] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-notes"
                    className="mb-1 block text-xs font-medium text-gray-700"
                  >
                    Thread / Delivery Notes
                  </label>
                  <textarea
                    id="quote-notes"
                    name="notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Thread details, required quantity, or delivery notes"
                    className="w-full rounded border border-gray-300 px-3 py-1.5 text-xs focus:border-[#006837] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded bg-[#006837] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#00522b]"
                >
                  Submit Quote Request
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
