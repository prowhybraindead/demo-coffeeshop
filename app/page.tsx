"use client";

import { useState } from "react";
import { Coffee, CreditCard, ShoppingBag, Loader2, Star, Shield } from "lucide-react";

const CORE_API_URL = process.env.NEXT_PUBLIC_CORE_API_URL || "http://localhost:3000";
const RETURN_URL = process.env.NEXT_PUBLIC_RETURN_URL || "http://localhost:3001/success";

export default function ShopHome() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${CORE_API_URL}/api/external/transaction`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: 30000,
          orderInfo: "Premium Coffee — Demo Shop",
          returnUrl: RETURN_URL,
          apiKey: "TRANS_KEY_V1",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Payment request failed");
      }

      // Redirect to TransCredit payment page
      window.location.href = data.paymentUrl;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Navbar */}
      <nav className="border-b border-amber-200/50 bg-white/60 backdrop-blur-lg">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-amber-700" />
            <span className="text-xl font-bold text-amber-900">Demo Shop</span>
          </div>
          <div className="flex items-center gap-1 bg-amber-100 rounded-full px-3 py-1">
            <Shield className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-xs text-amber-700 font-medium">
              TransCredit Integrated
            </span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Product Info */}
          <div>
            <div className="inline-flex items-center gap-1 bg-amber-100 rounded-full px-3 py-1 mb-4">
              <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
              <span className="text-xs text-amber-700 font-medium">
                Best Seller
              </span>
            </div>

            <h1 className="text-5xl font-black text-amber-950 mb-4 leading-tight">
              Premium<br />Coffee
            </h1>

            <p className="text-amber-800/70 text-lg mb-6 leading-relaxed">
              Hand-picked single-origin beans roasted to perfection. Experience
              the rich, smooth flavor of our artisan coffee blend.
            </p>

            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-4xl font-black text-amber-900">
                30,000
              </span>
              <span className="text-xl text-amber-600 font-medium">VND</span>
            </div>

            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handlePayment}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 disabled:opacity-50 flex items-center gap-3 text-lg"
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <CreditCard className="w-6 h-6" />
              )}
              {loading ? "Processing..." : "Pay with TransCredit"}
            </button>

            <p className="text-amber-600/50 text-xs mt-3">
              You will be redirected to TransCredit secure payment page
            </p>
          </div>

          {/* Product Illustration */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 rounded-full bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center shadow-2xl shadow-amber-500/20">
                <Coffee className="w-32 h-32 text-amber-800" strokeWidth={1.5} />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-3 shadow-lg border border-amber-100">
                <p className="text-xs text-amber-600 font-medium">Origin</p>
                <p className="text-sm text-amber-900 font-bold">Vietnam 🇻🇳</p>
              </div>
              <div className="absolute -top-4 -left-4 bg-white rounded-xl p-3 shadow-lg border border-amber-100">
                <p className="text-xs text-amber-600 font-medium">Type</p>
                <p className="text-sm text-amber-900 font-bold">Arabica</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-200/50 bg-white/30 mt-16">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-amber-600/50 text-sm">
          Demo Shop — A TransCredit Integration Example
        </div>
      </footer>
    </div>
  );
}
