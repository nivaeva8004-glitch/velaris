"use client";

import { useState } from "react";
import CustomSelect from "@/components/CustomSelect";
import { Send, CheckCircle, Wallet } from "lucide-react";

export default function TransferMoney() {
  const [selectedCoin, setSelectedCoin] = useState("BTC");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const balances: Record<string, string> = {
    BTC: "1000.00",
    ETH: "1000.00",
    LTC: "1000.00",
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientAddress || !amount || Number(amount) <= 0) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setRecipientAddress("");
      setAmount("");
    }, 4000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Transfer Money</h1>
        <p className="text-gray-400 text-xs mt-1">Send digital assets to external blockchain wallet addresses instantly.</p>
      </div>

      {/* Form Card */}
      <div className="glass-panel rounded-3xl border border-[#29e1b7]/10 p-6 relative overflow-hidden">
        {isSuccess ? (
          <div className="py-12 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white font-syne">Transfer Initialized!</h3>
            <p className="text-gray-400 text-xs max-w-sm mx-auto">
              Your transfer has been broadcasted to the blockchain. View tracking logs in the transaction tab.
            </p>
          </div>
        ) : (
          <form onSubmit={handleTransfer} className="space-y-6">
            {/* Asset Selection & Current Balance */}
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-[#29e1b7] mb-1.5 uppercase tracking-wide">
                  Select Asset
                </label>
                <CustomSelect
                  value={selectedCoin}
                  onChange={(val) => setSelectedCoin(val)}
                  options={[
                    { value: "BTC", label: "Bitcoin (BTC)" },
                    { value: "ETH", label: "Ethereum (ETH)" },
                    { value: "LTC", label: "Litecoin (LTC)" },
                  ]}
                />
              </div>

              <div className="glass-panel rounded-xl px-4 py-2 border border-white/5 flex items-center gap-3 w-full sm:w-auto shrink-0 h-[46px] justify-between">
                <Wallet className="w-4 h-4 text-[#29e1b7]" />
                <div className="text-right">
                  <span className="block text-[10px] text-gray-500 uppercase">Available</span>
                  <span className="text-xs font-bold text-white">
                    {balances[selectedCoin]} {selectedCoin}
                  </span>
                </div>
              </div>
            </div>

            {/* Recipient Address */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Recipient Wallet Address
              </label>
              <input
                type="text"
                required
                value={recipientAddress}
                onChange={(e) => setRecipientAddress(e.target.value)}
                placeholder="Ex: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
                className="w-full h-[50px] bg-[#020b09]/60 border border-white/10 rounded-xl px-4 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Amount to Transfer
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full h-[50px] bg-[#020b09]/60 border border-white/10 rounded-xl pl-4 pr-16 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#29e1b7]">
                  {selectedCoin}
                </span>
              </div>
            </div>

            {/* Fee Warning */}
            {amount && Number(amount) > 0 && (
              <div className="glass-panel rounded-2xl p-4 border border-white/5 flex justify-between text-xs text-gray-400">
                <span>Estimated Blockchain Gas Cost:</span>
                <span className="font-semibold text-white">0.0001 {selectedCoin}</span>
              </div>
            )}

            {/* Confirm button */}
            <div>
              <button
                type="submit"
                className="w-full py-4 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm transition-colors shadow-lg shadow-[#29e1b7]/10 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Assets</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
