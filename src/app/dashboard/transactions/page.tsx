"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowDownLeft, Search } from "lucide-react";

export default function Transactions() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const transactions = [
    { id: "TX-902341", type: "Received", amount: "0.045 BTC", value: "$2,891.25", date: "Jul 15, 2026", time: "03:30 PM", status: "Success" },
    { id: "TX-891048", type: "Sent", amount: "1.25 ETH", value: "$4,312.50", date: "Jul 14, 2026", time: "11:20 AM", status: "Success" },
    { id: "TX-781034", type: "Received", amount: "350.00 USD", value: "$350.00", date: "Jul 12, 2026", time: "08:15 AM", status: "Pending" },
    { id: "TX-621045", type: "Sent", amount: "4.5 LTC", value: "$382.50", date: "Jul 09, 2026", time: "04:50 PM", status: "Failed" },
    { id: "TX-512034", type: "Received", amount: "0.12 BTC", value: "$7,710.00", date: "Jul 05, 2026", time: "01:10 PM", status: "Success" },
    { id: "TX-401948", type: "Sent", amount: "150.00 USD", value: "$150.00", date: "Jul 01, 2026", time: "09:45 AM", status: "Success" },
  ];

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.id.toLowerCase().includes(search.toLowerCase()) ||
      tx.amount.toLowerCase().includes(search.toLowerCase()) ||
      tx.type.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || tx.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Transactions History</h1>
          <p className="text-gray-400 text-xs mt-1">Audit log of your deposits, trades, and payouts.</p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by TXID or asset..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#29e1b7]"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex border-b border-white/5 pb-2 gap-4">
        {["All", "Success", "Pending", "Failed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`pb-2 px-1 text-sm font-semibold transition-all relative ${
              filter === status ? "text-[#29e1b7]" : "text-gray-400 hover:text-white"
            }`}
          >
            {status}
            {filter === status && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#29e1b7] rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Table Card */}
      <div className="glass-panel rounded-2xl border border-white/5 p-6">
        {filteredTransactions.length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-sm">
            No matching transactions found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
              <thead>
                <tr className="border-b border-white/5 text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  <th className="pb-3">Transaction ID</th>
                  <th className="pb-3">Type</th>
                  <th className="pb-3">Date & Time</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">USD Value</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 text-xs font-mono text-[#29e1b7]">{tx.id}</td>
                    <td className="py-4 flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center border ${
                          tx.type === "Received"
                            ? "bg-green-500/10 border-green-500/20 text-green-400"
                            : "bg-red-500/10 border-red-500/20 text-red-400"
                        }`}
                      >
                        {tx.type === "Received" ? (
                          <ArrowDownLeft className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <span className="text-white font-semibold text-xs">{tx.type}</span>
                    </td>
                    <td className="py-4 text-xs">
                      <span className="block text-white font-semibold">{tx.date}</span>
                      <span className="text-[10px] text-gray-500">{tx.time}</span>
                    </td>
                    <td className="py-4 text-white font-bold text-xs">{tx.amount}</td>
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
        )}
      </div>
    </div>
  );
}
