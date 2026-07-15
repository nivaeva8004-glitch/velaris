"use client";

import { useState } from "react";
import { Copy, Plus, CheckCircle2, User, Sparkles, TrendingUp, DollarSign } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface Trader {
  name: string;
  avatar: string;
  roi: number;
  winRate: number;
  risk: "Low" | "Medium" | "High";
  followers: number;
  chart: { v: number }[];
}

interface CopiedContract {
  id: string;
  traderName: string;
  allocated: number;
  profit: number;
  dateStarted: string;
}

export default function CopyTradePage() {
  const [traders, setTraders] = useState<Trader[]>([
    { name: "CryptoKing", avatar: "/assets/images/client/client-1.webp", roi: 145.2, winRate: 92, risk: "Low", followers: 410, chart: [{ v: 100 }, { v: 120 }, { v: 110 }, { v: 135 }, { v: 130 }, { v: 140 }, { v: 145.2 }] },
    { name: "SolanaBull", avatar: "/assets/images/client/client-2.webp", roi: 210.8, winRate: 88, risk: "High", followers: 185, chart: [{ v: 100 }, { v: 140 }, { v: 130 }, { v: 175 }, { v: 165 }, { v: 190 }, { v: 210.8 }] },
    { name: "ETH_Whale", avatar: "/assets/images/client/client-3.webp", roi: 95.6, winRate: 95, risk: "Low", followers: 320, chart: [{ v: 100 }, { v: 102 }, { v: 98 }, { v: 104 }, { v: 101 }, { v: 103 }, { v: 95.6 }] },
    { name: "MemeGod", avatar: "/assets/images/client/client-1.webp", roi: 385.0, winRate: 76, risk: "High", followers: 75, chart: [{ v: 100 }, { v: 180 }, { v: 140 }, { v: 290 }, { v: 230 }, { v: 340 }, { v: 385.0 }] },
  ]);

  const [copiedContracts, setCopiedContracts] = useState<CopiedContract[]>([
    { id: "CP-7812", traderName: "CryptoKing", allocated: 500.0, profit: 34.25, dateStarted: "Jul 10, 2026" },
  ]);

  const [selectedTrader, setSelectedTrader] = useState<Trader | null>(null);
  const [copyAmount, setCopyAmount] = useState("");
  const [takeProfit, setTakeProfit] = useState("50");
  const [stopLoss, setStopLoss] = useState("10");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleConfirmCopy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrader || !copyAmount || Number(copyAmount) <= 0) return;

    const newContract: CopiedContract = {
      id: `CP-${Math.floor(1000 + Math.random() * 9000)}`,
      traderName: selectedTrader.name,
      allocated: Number(copyAmount),
      profit: 0.0,
      dateStarted: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
    };

    setCopiedContracts([newContract, ...copiedContracts]);
    setIsSuccess(true);
    setCopyAmount("");

    setTimeout(() => {
      setIsSuccess(false);
      setSelectedTrader(null);
    }, 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div>
        <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Copy Trading Board</h1>
        <p className="text-gray-400 text-xs mt-1">Copy professional traders automatically. All trades execute in real-time.</p>
      </div>

      {/* Directory of Traders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {traders.map((t) => (
          <div
            key={t.name}
            className="glass-panel rounded-3xl p-5 border border-white/5 space-y-4 hover:border-[#29e1b7]/20 transition-all flex flex-col justify-between"
          >
            {/* Header info */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#29e1b7]/10 border border-[#29e1b7]/35 flex items-center justify-center text-white font-bold text-xs select-none">
                    {t.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <span className="block text-white font-bold text-sm">{t.name}</span>
                    <span className="text-[10px] text-gray-500 font-bold">{t.followers} Followers</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-[9px] text-gray-500 uppercase font-bold">ROI</span>
                  <span className="text-green-400 font-black text-sm flex items-center justify-end gap-0.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    +{t.roi}%
                  </span>
                </div>
              </div>

              {/* Sparkline chart */}
              <div className="h-12 w-full bg-white/[0.01] border border-white/5 rounded-xl p-1">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={t.chart}>
                    <Line type="monotone" dataKey="v" stroke="#4ade80" strokeWidth={1.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-400 border-t border-white/5 pt-3">
                <div>
                  <span className="block text-gray-500 font-semibold uppercase">Win Rate</span>
                  <span className="text-white font-bold">{t.winRate}%</span>
                </div>
                <div className="text-right">
                  <span className="block text-gray-500 font-semibold uppercase">Risk Level</span>
                  <span
                    className={`font-bold ${
                      t.risk === "Low" ? "text-green-400" : t.risk === "Medium" ? "text-blue-400" : "text-red-400"
                    }`}
                  >
                    {t.risk}
                  </span>
                </div>
              </div>
            </div>

            {/* Copy button */}
            <div className="pt-2">
              <button
                onClick={() => setSelectedTrader(t)}
                className="w-full py-2 bg-[#29e1b7]/10 hover:bg-[#29e1b7] text-[#29e1b7] hover:text-[#020b09] font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Trader</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Copy Contracts Log */}
      <div className="glass-panel rounded-3xl border border-white/5 p-6">
        <h3 className="font-syne text-lg font-bold text-white mb-6">Active Copy Positions</h3>
        {copiedContracts.length === 0 ? (
          <div className="py-6 text-center text-xs text-gray-500 font-semibold">No active copy contracts.</div>
        ) : (
          <div className="overflow-x-auto text-xs text-gray-400">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] text-gray-500 uppercase tracking-wider pb-2">
                  <th className="pb-2">Position ID</th>
                  <th className="pb-2">Trader</th>
                  <th className="pb-2">Allocated USDT</th>
                  <th className="pb-2">Profit / Yield</th>
                  <th className="pb-2 text-right">Start Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {copiedContracts.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 font-mono text-[#29e1b7]">{c.id}</td>
                    <td className="py-3 text-white font-bold">{c.traderName}</td>
                    <td className="py-3 text-white font-bold">${c.allocated.toFixed(2)}</td>
                    <td className="py-3 font-bold text-green-400">${c.profit.toFixed(2)}</td>
                    <td className="py-3 text-right">{c.dateStarted}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* COPY TRADER SETTINGS MODAL */}
      {selectedTrader && (
        <div className="fixed inset-0 bg-[#020b09]/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-panel rounded-3xl border border-[#29e1b7]/20 max-w-sm w-full p-6 space-y-6">
            <h4 className="font-syne text-lg font-bold text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-[#29e1b7]" />
              <span>Copy {selectedTrader.name}</span>
            </h4>

            {isSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#29e1b7] mx-auto animate-bounce" />
                <h4 className="text-white font-bold text-sm">Copy Setup Active!</h4>
                <p className="text-[10px] text-gray-400">
                  Your funds are allocated. Open spot positions will replicate dynamically.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConfirmCopy} className="space-y-4">
                {/* Principal Allocation */}
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                    Allocation Amount (USDT)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      required
                      value={copyAmount}
                      onChange={(e) => setCopyAmount(e.target.value)}
                      placeholder="Min 100 USDT"
                      className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-[#29e1b7]"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500">
                      USDT
                    </span>
                  </div>
                </div>

                {/* Sizing Parameters */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Take Profit (%)
                    </label>
                    <input
                      type="number"
                      value={takeProfit}
                      onChange={(e) => setTakeProfit(e.target.value)}
                      className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Stop Loss (%)
                    </label>
                    <input
                      type="number"
                      value={stopLoss}
                      onChange={(e) => setStopLoss(e.target.value)}
                      className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTrader(null)}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-gray-400 hover:text-white transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#29e1b7] hover:bg-[#1cd4aa] rounded-xl text-xs font-bold text-[#020b09] transition-all"
                  >
                    Confirm Copy
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
