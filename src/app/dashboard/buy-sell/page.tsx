"use client";

import { useState, useEffect } from "react";
import CustomSelect from "@/components/CustomSelect";
import { ArrowLeftRight, HelpCircle, CheckCircle } from "lucide-react";

export default function BuySell() {
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [selectedCoin, setSelectedCoin] = useState("BTC");
  const [fiatCurrency, setFiatCurrency] = useState("USD");
  const [coinAmount, setCoinAmount] = useState<string>("");
  const [fiatAmount, setFiatAmount] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Conversion rates (USD value)
  const rates: Record<string, number> = {
    BTC: 64250.0,
    ETH: 3450.0,
    LTC: 85.0,
  };

  useEffect(() => {
    if (coinAmount === "") {
      setFiatAmount("");
      return;
    }
    const coinVal = Number(coinAmount);
    if (isNaN(coinVal)) return;

    const rate = rates[selectedCoin] || 0;
    const computed = coinVal * rate;
    setFiatAmount(computed.toFixed(2));
  }, [coinAmount, selectedCoin]);

  const handleFiatChange = (valStr: string) => {
    setFiatAmount(valStr);
    const fiatVal = Number(valStr);
    if (isNaN(fiatVal) || valStr === "") {
      setCoinAmount("");
      return;
    }
    const rate = rates[selectedCoin] || 0;
    if (rate > 0) {
      const computed = fiatVal / rate;
      setCoinAmount(computed.toFixed(6));
    }
  };

  const handleTrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coinAmount || Number(coinAmount) <= 0) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setCoinAmount("");
      setFiatAmount("");
    }, 4000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Buy & Sell Crypto</h1>
        <p className="text-gray-400 text-xs mt-1">Convert fiat currencies to digital tokens instantly.</p>
      </div>

      {/* Main Trade Card */}
      <div className="glass-panel rounded-3xl border border-[#29e1b7]/10 p-6 relative overflow-hidden">
        {/* Toggles */}
        <div className="flex border-b border-white/5 pb-4 mb-6">
          <button
            onClick={() => {
              setActiveTab("buy");
              setCoinAmount("");
              setFiatAmount("");
            }}
            className={`flex-1 py-2.5 font-bold rounded-xl text-sm transition-all ${
              activeTab === "buy"
                ? "bg-[#29e1b7] text-[#020b09] shadow-md shadow-[#29e1b7]/10"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Buy Crypto
          </button>
          <button
            onClick={() => {
              setActiveTab("sell");
              setCoinAmount("");
              setFiatAmount("");
            }}
            className={`flex-1 py-2.5 font-bold rounded-xl text-sm transition-all ${
              activeTab === "sell"
                ? "bg-[#29e1b7] text-[#020b09] shadow-md shadow-[#29e1b7]/10"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Sell Crypto
          </button>
        </div>

        {isSuccess ? (
          <div className="py-12 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white font-syne">Trade Executed Successfully!</h3>
            <p className="text-gray-400 text-xs max-w-sm mx-auto">
              Your wallet balance will be updated momentarily once the blockchain transaction is confirmed on-chain.
            </p>
          </div>
        ) : (
          <form onSubmit={handleTrade} className="space-y-6">
            {/* Coin Choice */}
            <div>
              <label className="block text-xs font-semibold text-[#29e1b7] mb-1.5 uppercase tracking-wide">
                Select Asset
              </label>
              <CustomSelect
                value={selectedCoin}
                onChange={(val) => {
                  setSelectedCoin(val);
                  setCoinAmount("");
                  setFiatAmount("");
                }}
                options={[
                  { value: "BTC", label: `Bitcoin (BTC) - $${rates.BTC.toLocaleString()}` },
                  { value: "ETH", label: `Ethereum (ETH) - $${rates.ETH.toLocaleString()}` },
                  { value: "LTC", label: `Litecoin (LTC) - $${rates.LTC.toLocaleString()}` },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Crypto input */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                  {activeTab === "buy" ? "Receive Amount" : "Sell Amount"}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={coinAmount}
                    onChange={(e) => setCoinAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full h-[50px] bg-[#020b09]/60 border border-white/10 rounded-xl pl-4 pr-16 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#29e1b7]">
                    {selectedCoin}
                  </span>
                </div>
              </div>

              {/* Fiat Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                  {activeTab === "buy" ? "Spend Value" : "Return Value"}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={fiatAmount}
                    onChange={(e) => handleFiatChange(e.target.value)}
                    placeholder="0.00"
                    className="w-full h-[50px] bg-[#020b09]/60 border border-white/10 rounded-xl pl-4 pr-16 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">
                    {fiatCurrency}
                  </span>
                </div>
              </div>
            </div>

            {/* Calculations Breakdown */}
            {coinAmount && Number(coinAmount) > 0 && (
              <div className="glass-panel rounded-2xl p-4 border border-white/5 space-y-2 text-xs">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${Number(fiatAmount).toLocaleString()} USD</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Processing Fee (0.5%)</span>
                  <span>${(Number(fiatAmount) * 0.005).toFixed(2)} USD</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Network Gas Cost</span>
                  <span>$2.50 USD</span>
                </div>
                <div className="border-t border-white/5 pt-2 flex justify-between font-bold text-white text-sm">
                  <span>{activeTab === "buy" ? "Total Payment" : "Total Net Return"}</span>
                  <span className="text-[#29e1b7]">
                    $
                    {activeTab === "buy"
                      ? (Number(fiatAmount) * 1.005 + 2.5).toFixed(2)
                      : (Number(fiatAmount) * 0.995 - 2.5).toFixed(2)}
                  </span>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div>
              <button
                type="submit"
                className="w-full py-4 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm transition-colors shadow-lg shadow-[#29e1b7]/10 flex items-center justify-center gap-2"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>Confirm {activeTab === "buy" ? "Purchase" : "Sale"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
