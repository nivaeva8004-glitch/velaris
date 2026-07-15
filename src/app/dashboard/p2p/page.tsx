"use client";

import { useState, useEffect } from "react";
import { Users, Search, DollarSign, ArrowLeftRight, MessageSquare, Send, CheckCircle2, Clock, Landmark, Smartphone } from "lucide-react";

interface P2PAd {
  merchant: string;
  orders: number;
  completion: string;
  price: number;
  available: string;
  limitMin: number;
  limitMax: number;
  payments: string[];
}

export default function P2PPage() {
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [selectedCoin, setSelectedCoin] = useState("USDT");
  const [activeOrder, setActiveOrder] = useState<P2PAd | null>(null);
  const [amountInput, setAmountInput] = useState("");
  const [showEscrowModal, setShowEscrowModal] = useState(false);

  // Escrow States
  const [timer, setTimer] = useState(900); // 15:00 minutes
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "merchant"; text: string; time: string }[]>([]);
  const [escrowStatus, setEscrowStatus] = useState<"payment_pending" | "released">("payment_pending");

  // Timer countdown hook
  useEffect(() => {
    if (!showEscrowModal || timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [showEscrowModal, timer]);

  // Format timer
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${rs.toString().padStart(2, "0")}`;
  };

  const ads: Record<string, P2PAd[]> = {
    USDT: [
      { merchant: "Bhai-Bhai Exchange", orders: 245, completion: "98.8%", price: 120.45, available: "4,500.00 USDT", limitMin: 2000, limitMax: 50000, payments: ["bKash", "Nagad"] },
      { merchant: "CryptoDhk Store", orders: 182, completion: "97.5%", price: 120.50, available: "12,400.00 USDT", limitMin: 5000, limitMax: 150000, payments: ["bKash", "Bank Transfer"] },
      { merchant: "Nagad_Broker_01", orders: 94, completion: "100.0%", price: 120.55, available: "850.00 USDT", limitMin: 1000, limitMax: 20000, payments: ["Nagad"] },
    ],
    BTC: [
      { merchant: "RoyalTraders", orders: 412, completion: "99.1%", price: 7710000, available: "0.245 BTC", limitMin: 10000, limitMax: 500000, payments: ["Bank Transfer"] },
      { merchant: "BTC_Hustler", orders: 67, completion: "95.0%", price: 7712000, available: "0.085 BTC", limitMin: 5000, limitMax: 100000, payments: ["bKash", "Nagad"] },
    ],
    ETH: [
      { merchant: "Alpha_Giga", orders: 320, completion: "98.0%", price: 414000, available: "4.5 ETH", limitMin: 8000, limitMax: 200000, payments: ["bKash", "Bank Transfer"] },
    ],
  };

  // Open Trade Escrow Setup
  const handleOpenTrade = (ad: P2PAd) => {
    setActiveOrder(ad);
    setTimer(900);
    setEscrowStatus("payment_pending");
    setChatMessages([
      {
        sender: "merchant",
        text: `Assalamu Alaikum. Please send exactly BDT ${(Number(amountInput) * ad.price).toLocaleString()} as 'Send Money' to my bKash/Nagad personal wallet: 01712-345678. Reference note: P2P-Order-${Math.floor(100 + Math.random() * 900)}. Provide trrx ID here when done.`,
        time: "Just now",
      },
    ]);
    setShowEscrowModal(true);
  };

  // Send message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsgs = [...chatMessages, { sender: "user" as const, text: chatInput, time: "Just now" }];
    setChatMessages(newMsgs);
    setChatInput("");

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: "merchant",
          text: "Copy that. Once you complete the bKash/Nagad transaction, please click 'I have transferred funds, notify seller' so that the escrow release window triggers.",
          time: "Just now",
        },
      ]);
    }, 1500);
  };

  // Notify Transfer / Escrow Release
  const handleNotifyTransfer = () => {
    setEscrowStatus("released");
    setChatMessages((prev) => [
      ...prev,
      {
        sender: "merchant",
        text: "Checking bKash ledger... Payment detected! BDT received. Releasing USDT from secure P2P escrow vault now. Please check your wallet dashboard balance.",
        time: "Just now",
      },
    ]);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div>
        <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">P2P Trading Desk</h1>
        <p className="text-gray-400 text-xs mt-1">Buy or Sell digital tokens locally using regional payment networks (Bkash, Nagad, Bank Wires).</p>
      </div>

      {/* Selector Tabs */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex bg-[#020b09]/80 rounded-xl p-1 border border-white/5 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab("buy")}
            className={`flex-1 sm:flex-initial px-6 py-2 font-bold text-xs rounded-lg transition-all ${
              activeTab === "buy" ? "bg-green-500 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => setActiveTab("sell")}
            className={`flex-1 sm:flex-initial px-6 py-2 font-bold text-xs rounded-lg transition-all ${
              activeTab === "sell" ? "bg-red-500 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            Sell
          </button>
        </div>

        {/* Currency select tabs */}
        <div className="flex gap-2 w-full sm:w-auto">
          {["USDT", "BTC", "ETH"].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCoin(c)}
              className={`flex-1 sm:flex-initial px-4 py-2 font-bold text-xs rounded-xl transition-all ${
                selectedCoin === c
                  ? "bg-[#29e1b7] text-[#020b09]"
                  : "bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Ads Listing Table */}
      <div className="glass-panel rounded-3xl border border-white/5 p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead>
              <tr className="border-b border-white/5 text-xs text-gray-500 font-semibold uppercase tracking-wider pb-3">
                <th className="pb-3">Advertiser (Merchant)</th>
                <th className="pb-3">Price / Rate</th>
                <th className="pb-3">Available / Limits</th>
                <th className="pb-3">Payment Methods</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(ads[selectedCoin] || []).map((ad, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-sm block">{ad.merchant}</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-semibold">
                      {ad.orders} Orders | {ad.completion} completion rate
                    </span>
                  </td>
                  <td className="py-4 text-white font-black text-sm">
                    {ad.price.toLocaleString()} BDT
                  </td>
                  <td className="py-4 text-xs">
                    <div className="space-y-0.5">
                      <span className="block text-gray-400 font-semibold">Available: {ad.available}</span>
                      <span className="block text-gray-500">
                        Limit: {ad.limitMin.toLocaleString()} - {ad.limitMax.toLocaleString()} BDT
                      </span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex flex-wrap gap-1">
                      {ad.payments.map((p, pIdx) => (
                        <span
                          key={pIdx}
                          className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                            p === "bKash"
                              ? "bg-pink-500/10 text-pink-400 border border-pink-500/20"
                              : p === "Nagad"
                              ? "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                              : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          }`}
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <input
                        type="number"
                        placeholder="Qty"
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="w-16 bg-[#020b09]/80 border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-[#29e1b7]"
                      />
                      <button
                        onClick={() => handleOpenTrade(ad)}
                        className={`px-4 py-1.5 font-bold text-xs rounded-lg text-white transition-all ${
                          activeTab === "buy" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
                        }`}
                      >
                        {activeTab === "buy" ? "Buy" : "Sell"} {selectedCoin}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ESCROW TRADE MODAL OVERLAY */}
      {showEscrowModal && activeOrder && (
        <div className="fixed inset-0 bg-[#020b09]/85 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-panel rounded-3xl border border-[#29e1b7]/20 max-w-4xl w-full h-[90vh] md:h-[550px] flex flex-col md:flex-row overflow-hidden shadow-2xl">
            {/* Left side: Escrow payment details */}
            <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-white/5 space-y-6 overflow-y-auto min-h-[220px]">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h4 className="font-syne text-base font-bold text-white">P2P Escrow Order</h4>
                <div className="flex items-center gap-1.5 text-xs text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatTime(timer)}</span>
                </div>
              </div>

              {escrowStatus === "payment_pending" ? (
                <div className="space-y-4 text-xs">
                  <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                    <h5 className="text-white font-bold text-sm">Payment Instructions</h5>
                    <p className="text-gray-400 leading-relaxed">
                      Please send funds using personal mobile banking. Do not use merchant checkouts or payment codes.
                    </p>
                  </div>

                  <div className="space-y-3 font-semibold text-gray-400">
                    <div className="flex justify-between">
                      <span>USDT Purchase Qty</span>
                      <span className="text-white font-bold">{amountInput || "1.00"} {selectedCoin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Merchant Rate</span>
                      <span className="text-white font-bold">{activeOrder.price} BDT</span>
                    </div>
                    <div className="flex justify-between border-t border-white/5 pt-2 text-sm text-white font-bold">
                      <span>Total Payment BDT</span>
                      <span className="text-[#29e1b7]">
                        BDT {(Number(amountInput || 1) * activeOrder.price).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <button
                      onClick={handleNotifyTransfer}
                      className="w-full py-3.5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl text-center text-xs transition-colors shadow-lg"
                    >
                      I have transferred funds, notify seller
                    </button>
                    <button
                      onClick={() => setShowEscrowModal(false)}
                      className="w-full py-3 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white font-bold rounded-xl text-center text-xs transition-colors"
                    >
                      Cancel Order
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-[#29e1b7] mx-auto animate-bounce" />
                  <h4 className="text-xl font-bold text-white font-syne">Crypto Released!</h4>
                  <p className="text-gray-400 text-xs max-w-sm mx-auto leading-relaxed">
                    Merchant confirmed payment receipt and released {amountInput} {selectedCoin} from the P2P Vault.
                  </p>
                  <button
                    onClick={() => {
                      setShowEscrowModal(false);
                      setAmountInput("");
                    }}
                    className="px-6 py-2.5 bg-[#29e1b7] text-[#020b09] font-bold rounded-xl text-xs"
                  >
                    Return to Board
                  </button>
                </div>
              )}
            </div>

            {/* Right side: Live Chat panel */}
            <div className="flex-1 md:flex-initial w-full md:w-80 flex flex-col p-4 bg-[#020b09]/40 min-h-[220px]">
              <h4 className="font-syne text-xs font-bold text-white border-b border-white/5 pb-2 flex items-center gap-1.5 uppercase tracking-wide">
                <MessageSquare className="w-4 h-4 text-[#29e1b7]" />
                <span>Trade Live Chat</span>
              </h4>

              {/* Chat history */}
              <div className="flex-1 overflow-y-auto space-y-3 py-4 my-2 pr-1 text-xs">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col max-w-[80%] space-y-0.5 ${
                      msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <div
                      className={`px-3 py-2 rounded-2xl ${
                        msg.sender === "user"
                          ? "bg-[#29e1b7] text-[#020b09] font-semibold rounded-tr-none"
                          : "bg-white/5 border border-white/10 text-white rounded-tl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-gray-500 px-1">{msg.time}</span>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              {escrowStatus === "payment_pending" && (
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Message merchant..."
                    className="flex-1 bg-[#020b09]/80 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#29e1b7]"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-[#29e1b7] text-[#020b09] rounded-lg hover:bg-[#1cd4aa]"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
