import { CheckCircle2, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-14 h-14 text-emerald-500" />
                </div>

                <h1 className="text-4xl font-black text-emerald-900 mb-3">
                    Order Completed!
                </h1>
                <p className="text-emerald-700/70 text-lg mb-8">
                    Thank you for your purchase. Your Premium Coffee is being prepared with love.
                </p>

                <div className="bg-white rounded-2xl border border-emerald-200 p-6 mb-8 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-emerald-600 text-sm">Item</span>
                        <span className="text-emerald-900 font-semibold">
                            Premium Coffee
                        </span>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-emerald-600 text-sm">Amount</span>
                        <span className="text-emerald-900 font-semibold">30,000 VND</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-emerald-600 text-sm">Payment</span>
                        <span className="text-emerald-900 font-semibold flex items-center gap-1">
                            TransCredit
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        </span>
                    </div>
                </div>

                <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
                >
                    <ShoppingBag className="w-5 h-5" />
                    Continue Shopping
                    <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-emerald-400 text-xs mt-6">
                    Demo Shop — Powered by TransCredit
                </p>
            </div>
        </div>
    );
}
