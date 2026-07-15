"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, TrendingUp, TrendingDown } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface CoinMarket {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: string;
  cap: string;
  sparkline: { v: number }[];
  logo: string;
}

export default function MarketsPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "gainers" | "losers">("all");

  const coins: CoinMarket[] = [
    { symbol: "BTC", name: "Bitcoin", price: 64250.0, change24h: 2.4, high24h: 64800, low24h: 62900, volume24h: "$24.5B", cap: "$1.26T", sparkline: [{ v: 62000 }, { v: 62500 }, { v: 61900 }, { v: 63800 }, { v: 63100 }, { v: 63500 }, { v: 64250 }], logo: "/assets/images/flag/bitcoin.webp" },
    { symbol: "ETH", name: "Ethereum", price: 3450.0, change24h: 1.8, high24h: 3510, low24h: 3380, volume24h: "$12.8B", cap: "$415.2B", sparkline: [{ v: 3300 }, { v: 3350 }, { v: 3280 }, { v: 3410 }, { v: 3360 }, { v: 3390 }, { v: 3450 }], logo: "/assets/images/flag/ethereum.webp" },
    { symbol: "SOL", name: "Solana", price: 145.2, change24h: 5.2, high24h: 148.5, low24h: 136.2, volume24h: "$3.4B", cap: "$67.8B", sparkline: [{ v: 135 }, { v: 139 }, { v: 136 }, { v: 144 }, { v: 141 }, { v: 143 }, { v: 145.2 }], logo: "/assets/images/flag/litecoin.webp" },
    { symbol: "BNB", name: "Binance Coin", price: 580.6, change24h: -0.4, high24h: 589.0, low24h: 575.5, volume24h: "$1.9B", cap: "$89.5B", sparkline: [{ v: 585 }, { v: 589 }, { v: 582 }, { v: 588 }, { v: 584 }, { v: 582 }, { v: 580.6 }], logo: "/assets/images/flag/bitcoin.webp" },
    { symbol: "ADA", name: "Cardano", price: 0.38, change24h: 0.9, high24h: 0.39, low24h: 0.37, volume24h: "$450M", cap: "$13.5B", sparkline: [{ v: 0.36 }, { v: 0.37 }, { v: 0.36 }, { v: 0.38 }, { v: 0.37 }, { v: 0.37 }, { v: 0.38 }], logo: "/assets/images/flag/ethereum.webp" },
    { symbol: "LTC", name: "Litecoin", price: 85.0, change24h: -1.2, high24h: 87.5, low24h: 83.2, volume24h: "$380M", cap: "$6.3B", sparkline: [{ v: 86 }, { v: 87 }, { v: 85 }, { v: 86 }, { v: 84 }, { v: 84 }, { v: 85 }], logo: "/assets/images/flag/litecoin.webp" },
    { symbol: "DOT", name: "Polkadot", price: 6.25, change24h: 3.1, high24h: 6.35, low24h: 5.95, volume24h: "$210M", cap: "$8.9B", sparkline: [{ v: 5.95 }, { v: 6.1 }, { v: 6.05 }, { v: 6.2 }, { v: 6.15 }, { v: 6.22 }, { v: 6.25 }], logo: "/assets/images/flag/bitcoin.webp" },
    { symbol: "AVAX", name: "Avalanche", price: 28.4, change24h: -2.8, high24h: 29.8, low24h: 27.9, volume24h: "$480M", cap: "$11.2B", sparkline: [{ v: 29.5 }, { v: 29.8 }, { v: 29.0 }, { v: 28.5 }, { v: 28.2 }, { v: 28.6 }, { v: 28.4 }], logo: "/assets/images/flag/ethereum.webp" },
  ];

  // Filtering Logic
  const filteredCoins = coins.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.symbol.toLowerCase().includes(search.toLowerCase());
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "gainers" && c.change24h > 0) ||
      (activeTab === "losers" && c.change24h < 0);
    return matchesSearch && matchesTab;
  });

  // Heatmap styling helper based on price changes magnitude
  const getHeatmapBg = (change: number) => {
    if (change >= 4) return "bg-green-500/35 border-green-400/50 hover:bg-green-500/45 text-green-200";
    if (change > 0) return "bg-green-500/15 border-green-500/20 hover:bg-green-500/25 text-green-300";
    if (change <= -4) return "bg-red-500/35 border-red-400/50 hover:bg-red-500/45 text-red-200";
    return "bg-red-500/15 border-red-500/20 hover:bg-red-500/25 text-red-300";
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Spot Markets</h1>
          <p className="text-gray-400 text-xs mt-1">Live exchange indexes, performance trackers, and visual maps.</p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search markets..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#29e1b7]"
          />
        </div>
      </div>

      {/* NEW: Price Action Heatmap Section */}
      <div className="space-y-4">
        <h3 className="font-syne text-xs font-bold text-white uppercase tracking-wider">Market Price Heatmap</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
          {coins.map((c) => (
            <div
              key={c.symbol}
              onClick={() => setSearch(c.symbol)}
              className={`glass-panel border rounded-xl p-4 cursor-pointer text-center space-y-1 transition-all duration-300 ${getHeatmapBg(
                c.change24h
              )}`}
            >
              <span className="block text-xs font-black tracking-wider uppercase">{c.symbol}</span>
              <span className="block text-xs font-bold">${c.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
              <span className="block text-[9px] font-bold">
                {c.change24h >= 0 ? "+" : ""}
                {c.change24h}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex border-b border-white/5 pb-2 gap-4">
        {["all", "gainers", "losers"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-2 px-1 text-sm font-semibold transition-all relative capitalize ${
              activeTab === tab ? "text-[#29e1b7]" : "text-gray-400 hover:text-white"
            }`}
          >
            {tab === "all" ? "All Markets" : tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#29e1b7] rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Table view */}
      <div className="glass-panel rounded-3xl border border-white/5 p-6">
        {filteredCoins.length === 0 ? (
          <div className="py-12 text-center text-gray-500 text-sm font-semibold">
            No matching markets found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
              <thead>
                <tr className="border-b border-white/5 text-xs text-gray-500 font-semibold uppercase tracking-wider pb-3">
                  <th className="pb-3">Market</th>
                  <th className="pb-3">Price</th>
                  <th className="pb-3">24H Change</th>
                  <th className="pb-3">24H High / Low</th>
                  <th className="pb-3">Market Cap</th>
                  <th className="pb-3">7D Sparkline</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredCoins.map((row) => (
                  <tr key={row.symbol} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#29e1b7]/10 border border-[#29e1b7]/20 flex items-center justify-center text-[10px] font-black text-[#29e1b7] select-none">
                        {row.symbol.substring(0, 2)}
                      </div>
                      <div>
                        <span className="block text-white font-bold text-sm">{row.name}</span>
                        <span className="text-[10px] text-gray-500 font-bold uppercase">{row.symbol}/USDT</span>
                      </div>
                    </td>
                    <td className="py-4 font-bold text-white text-sm">
                      ${row.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-4 font-bold text-xs">
                      <span
                        className={`flex items-center gap-1 ${
                          row.change24h >= 0 ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {row.change24h >= 0 ? (
                          <TrendingUp className="w-3.5 h-3.5" />
                        ) : (
                          <TrendingDown className="w-3.5 h-3.5" />
                        )}
                        {row.change24h >= 0 ? "+" : ""}
                        {row.change24h}%
                      </span>
                    </td>
                    <td className="py-4 text-xs font-semibold">
                      <span className="block text-white">${row.high24h.toLocaleString()}</span>
                      <span className="text-[10px] text-gray-500">${row.low24h.toLocaleString()}</span>
                    </td>
                    <td className="py-4 text-xs font-bold text-white">{row.cap}</td>
                    <td className="py-4">
                      <div className="w-20 h-6">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={row.sparkline}>
                            <Line
                              type="monotone"
                              dataKey="v"
                              stroke={row.change24h >= 0 ? "#4ade80" : "#f87171"}
                              strokeWidth={1.2}
                              dot={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <Link
                        href="/dashboard/trade"
                        onClick={() => {
                          // Normally would set states
                        }}
                        className="px-4 py-1.5 bg-[#29e1b7]/10 hover:bg-[#29e1b7] text-[#29e1b7] hover:text-[#020b09] font-bold text-xs rounded-lg transition-all inline-block"
                      >
                        Trade
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
