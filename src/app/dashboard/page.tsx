"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowDownLeft, ShieldCheck, HelpCircle } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Mock historic price data for charts
const chartData: Record<string, { day: string; value: number }[]> = {
  BTC: [
    { day: "Mon", value: 61200 },
    { day: "Tue", value: 62400 },
    { day: "Wed", value: 61900 },
    { day: "Thu", value: 63800 },
    { day: "Fri", value: 64100 },
    { day: "Sat", value: 63500 },
    { day: "Sun", value: 64250 },
  ],
  ETH: [
    { day: "Mon", value: 3100 },
    { day: "Tue", value: 3250 },
    { day: "Wed", value: 3180 },
    { day: "Thu", value: 3350 },
    { day: "Fri", value: 3410 },
    { day: "Sat", value: 3380 },
    { day: "Sun", value: 3450 },
  ],
  LTC: [
    { day: "Mon", value: 78 },
    { day: "Tue", value: 82 },
    { day: "Wed", value: 81 },
    { day: "Thu", value: 84 },
    { day: "Fri", value: 86 },
    { day: "Sat", value: 83 },
    { day: "Sun", value: 85 },
  ],
};

export default function Dashboard() {
  const [selectedCoin, setSelectedCoin] = useState<"BTC" | "ETH" | "LTC">("BTC");

  const wallets = [
    { name: "Bitcoin", symbol: "BTC", balance: "1000.00", icon: "/assets/images/flag/bitcoin.webp", color: "#f7931a" },
    { name: "Ethereum", symbol: "ETH", balance: "1000.00", icon: "/assets/images/flag/ethereum.webp", color: "#627eea" },
    { name: "Litecoin", symbol: "LTC", balance: "1000.00", icon: "/assets/images/flag/litecoin.webp", color: "#345d9d" },
  ];

  const transactions = [
    { type: "Received", icon: ArrowDownLeft, amount: "0.045 BTC", value: "$2,891.25", date: "Jul 15, 2026", status: "Success" },
    { type: "Sent", icon: ArrowUpRight, amount: "1.25 ETH", value: "$4,312.50", date: "Jul 14, 2026", status: "Success" },
    { type: "Received", icon: ArrowDownLeft, amount: "350.00 USD", value: "$350.00", date: "Jul 12, 2026", status: "Pending" },
    { type: "Sent", icon: ArrowUpRight, amount: "4.5 LTC", value: "$382.50", date: "Jul 09, 2026", status: "Failed" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Currency Wallets</h1>
        <p className="text-gray-400 text-xs mt-1">Overview of your current digital tokens balances and indices.</p>
      </div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {wallets.map((w) => (
          <div
            key={w.symbol}
            onClick={() => setSelectedCoin(w.symbol as "BTC" | "ETH" | "LTC")}
            className={`glass-panel rounded-2xl p-6 border cursor-pointer transition-all duration-300 ${
              selectedCoin === w.symbol
                ? "border-[#29e1b7] bg-[#29e1b7]/5 shadow-lg shadow-[#29e1b7]/5"
                : "border-white/5 hover:border-white/10"
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{w.name}</span>
                <h3 className="text-2xl font-extrabold text-white font-syne flex items-baseline gap-1.5">
                  {w.balance}
                  <span className="text-xs text-[#29e1b7] font-bold">{w.symbol}</span>
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <span className="text-xs font-black text-[#29e1b7] select-none">{w.symbol}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Grid with Chart and Help card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-8 glass-panel rounded-2xl p-6 border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-syne text-lg font-bold text-white">
              {selectedCoin} Market History (7 Days)
            </h3>
            <div className="flex gap-2">
              {(["BTC", "ETH", "LTC"] as const).map((coin) => (
                <button
                  key={coin}
                  onClick={() => setSelectedCoin(coin)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedCoin === coin
                      ? "bg-[#29e1b7] text-[#020b09]"
                      : "bg-white/5 text-gray-400 hover:text-white"
                  }`}
                >
                  {coin}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData[selectedCoin]}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#29e1b7" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#29e1b7" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="day" stroke="#6b7280" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#6b7280"
                  fontSize={11}
                  tickLine={false}
                  domain={["auto", "auto"]}
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#071815",
                    borderColor: "rgba(41, 225, 183, 0.2)",
                    borderRadius: "12px",
                    color: "#ffffff",
                  }}
                  itemStyle={{ color: "#29e1b7" }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#29e1b7"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorPrice)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Support Desk Box */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#071815]/50 to-[#020b09]/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#29e1b7]/5 blur-3xl rounded-full" />
          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20">
              <ShieldCheck className="w-6 h-6 text-[#29e1b7]" />
            </div>
            <h3 className="font-syne text-lg font-bold text-white">Need Help?</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              If you require expert assistance regarding wallet connections, bank settlement, or token verification, please chat with our support team.
            </p>
          </div>
          <div className="pt-6 relative z-10">
            <a
              href="/dashboard/support"
              className="w-full py-3 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-xs block transition-colors shadow-lg shadow-[#29e1b7]/5"
            >
              Get Expert Support
            </a>
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="glass-panel rounded-2xl border border-white/5 p-6">
        <h3 className="font-syne text-lg font-bold text-white mb-6">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead>
              <tr className="border-b border-white/5 text-xs text-gray-500 font-semibold uppercase tracking-wider">
                <th className="pb-3">Type</th>
                <th className="pb-3">Date</th>
                <th className="pb-3">Crypto Amount</th>
                <th className="pb-3">USD Value</th>
                <th className="pb-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map((tx, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                        tx.type === "Received"
                          ? "bg-green-500/10 border-green-500/20 text-green-400"
                          : "bg-red-500/10 border-red-500/20 text-red-400"
                      }`}
                    >
                      <tx.icon className="w-4 h-4" />
                    </div>
                    <span className="text-white font-semibold">{tx.type}</span>
                  </td>
                  <td className="py-4 text-xs font-semibold">{tx.date}</td>
                  <td className="py-4 text-white font-bold">{tx.amount}</td>
                  <td className="py-4 text-xs">{tx.value}</td>
                  <td className="py-4 text-right">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        tx.status === "Success"
                          ? "bg-green-500/15 text-green-400 border border-green-500/20"
                          : tx.status === "Pending"
                          ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20"
                          : "bg-red-500/15 text-red-400 border border-red-500/20"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
