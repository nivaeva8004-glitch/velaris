"use client";

import { useState } from "react";
import CustomSelect from "@/components/CustomSelect";
import { CreditCard, Landmark, Coins, CheckCircle, ArrowRight } from "lucide-react";

export default function AddMoney() {
  const [method, setMethod] = useState("card");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [isSuccess, setIsSuccess] = useState(false);

  const paymentMethods = [
    { id: "card", name: "Credit / Debit Card", icon: CreditCard, desc: "Instant clearance. Support Visa, Mastercard." },
    { id: "wire", name: "Bank Wire Transfer", icon: Landmark, desc: "Settles in 1-3 business days. Free transfers." },
    { id: "crypto", name: "Stablecoin Deposit", icon: Coins, desc: "Instant clearance. Support USDT, USDC." },
  ];

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setAmount("");
    }, 4000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Add Money</h1>
        <p className="text-gray-400 text-xs mt-1">Deposit fiat or stablecoins to fund your cryptocurrency trades.</p>
      </div>

      {isSuccess ? (
        <div className="glass-panel rounded-3xl border border-[#29e1b7]/10 p-8 text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white font-syne">Deposit Request Logged!</h3>
          <p className="text-gray-400 text-xs max-w-sm mx-auto">
            Your transaction is currently being processed. Once verified, the fiat balance will reflect in your account profile.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Methods Selector */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-syne text-lg font-bold text-white">Select Payment Method</h3>
            <div className="space-y-3">
              {paymentMethods.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`glass-panel rounded-2xl p-4 border cursor-pointer flex items-start gap-4 transition-all ${
                    method === m.id
                      ? "border-[#29e1b7] bg-[#29e1b7]/5"
                      : "border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 shrink-0 mt-0.5">
                    <m.icon className={`w-5 h-5 ${method === m.id ? "text-[#29e1b7]" : "text-gray-400"}`} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{m.name}</h4>
                    <p className="text-gray-400 text-xs mt-1">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Amount Form */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 border border-[#29e1b7]/15 space-y-6">
              <h3 className="font-syne text-lg font-bold text-white">Deposit Details</h3>
              <form onSubmit={handleDeposit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                    Amount to Deposit
                  </label>
                  <div className="grid grid-cols-[1fr_96px] gap-3 w-full">
                    <input
                      type="text"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full h-[50px] bg-[#020b09]/60 border border-white/10 rounded-xl px-4 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
                    />
                    <CustomSelect
                      value={currency}
                      onChange={(val) => setCurrency(val)}
                      options={[
                        { value: "USD", label: "USD" },
                        { value: "EUR", label: "EUR" },
                        { value: "GBP", label: "GBP" },
                      ]}
                      className="w-24 shrink-0"
                    />
                  </div>
                </div>

                {amount && Number(amount) > 0 && (
                  <div className="space-y-2 text-xs text-gray-400 border-t border-white/5 pt-3">
                    <div className="flex justify-between">
                      <span>Gateway Fee:</span>
                      <span>{method === "wire" ? "Free" : `$${(Number(amount) * 0.02).toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between font-bold text-white">
                      <span>Total Charge:</span>
                      <span>
                        $
                        {method === "wire"
                          ? Number(amount).toFixed(2)
                          : (Number(amount) * 1.02).toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm transition-colors shadow-lg shadow-[#29e1b7]/10 flex items-center justify-center gap-1.5"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
