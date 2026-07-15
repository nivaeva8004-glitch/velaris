"use client";

import { useState, useEffect } from "react";
import { ArrowLeftRight, TrendingUp, TrendingDown, Clock, ShieldCheck, CheckCircle } from "lucide-react";

interface OrderBookRow {
  price: number;
  size: number;
  total: number;
}

export default function SpotTrade() {
  const [activeCoin, setActiveCoin] = useState<"BTC" | "ETH" | "SOL">("BTC");
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy");
  const [tradeMode, setTradeMode] = useState<"limit" | "market">("limit");
  const [limitPrice, setLimitPrice] = useState("");
  const [tradeAmount, setTradeAmount] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeBottomTab, setActiveBottomTab] = useState<"open" | "history">("open");

  // Mock initial balances
  const balances = {
    USDT: 12540.85,
    BTC: 0.145,
    ETH: 2.34,
    SOL: 15.4,
  };

  // Target prices
  const currentPrices = {
    BTC: 64250.0,
    ETH: 3450.0,
    SOL: 145.2,
  };

  // Sparklines/24h details
  const stats = {
    BTC: { price: 64250.0, chg: "+2.4%", high: 64800, low: 62900, vol: "14.2K BTC" },
    ETH: { price: 3450.0, chg: "+1.8%", high: 3510, low: 3380, vol: "98.5K ETH" },
    SOL: { price: 145.2, chg: "+5.2%", high: 148.5, low: 136.2, vol: "245.8K SOL" },
  };

  // Set default limit price when switching coin
  useEffect(() => {
    setLimitPrice(currentPrices[activeCoin].toString());
  }, [activeCoin]);

  // Simulated Order Book State
  const [asks, setAsks] = useState<OrderBookRow[]>([]);
  const [bids, setBids] = useState<OrderBookRow[]>([]);

  useEffect(() => {
    // Generate initial order book
    const basePrice = currentPrices[activeCoin];
    const generateBook = () => {
      const askList: OrderBookRow[] = [];
      const bidList: OrderBookRow[] = [];
      let totalAsk = 0;
      let totalBid = 0;

      for (let i = 5; i > 0; i--) {
        const p = basePrice + i * (basePrice * 0.0005);
        const s = Math.random() * 0.8 + 0.05;
        totalAsk += s;
        askList.push({ price: Number(p.toFixed(2)), size: Number(s.toFixed(4)), total: Number(totalAsk.toFixed(4)) });
      }

      for (let i = 1; i <= 5; i++) {
        const p = basePrice - i * (basePrice * 0.0005);
        const s = Math.random() * 0.8 + 0.05;
        totalBid += s;
        bidList.push({ price: Number(p.toFixed(2)), size: Number(s.toFixed(4)), total: Number(totalBid.toFixed(4)) });
      }

      setAsks(askList);
      setBids(bidList);
    };

    generateBook();

    // Tick/update sizing randomly every 1.5s
    const timer = setInterval(() => {
      setAsks((prev) =>
        prev.map((row) => {
          const delta = (Math.random() - 0.5) * 0.05;
          const newSize = Math.max(0.01, row.size + delta);
          return { ...row, size: Number(newSize.toFixed(4)) };
        })
      );
      setBids((prev) =>
        prev.map((row) => {
          const delta = (Math.random() - 0.5) * 0.05;
          const newSize = Math.max(0.01, row.size + delta);
          return { ...row, size: Number(newSize.toFixed(4)) };
        })
      );
    }, 1500);

    return () => clearInterval(timer);
  }, [activeCoin]);

  // Order Submission State
  const [openOrders, setOpenOrders] = useState([
    { id: "ORD-9023", coin: "BTC", type: "Buy", mode: "Limit", price: 63500.0, amount: 0.05, total: "$3,175.00", date: "Jul 15, 2026" },
  ]);

  const [orderHistory, setOrderHistory] = useState([
    { id: "ORD-8712", coin: "ETH", type: "Sell", mode: "Market", price: 3410.0, amount: 0.5, total: "$1,705.00", date: "Jul 14, 2026" },
  ]);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(tradeAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    const price = tradeMode === "limit" ? Number(limitPrice) : currentPrices[activeCoin];
    const totalCost = parsedAmount * price;

    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      coin: activeCoin,
      type: orderType === "buy" ? "Buy" : "Sell",
      mode: tradeMode === "limit" ? "Limit" : "Market",
      price: price,
      amount: parsedAmount,
      total: `$${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
    };

    if (tradeMode === "limit") {
      setOpenOrders([newOrder, ...openOrders]);
    } else {
      setOrderHistory([newOrder, ...orderHistory]);
    }

    setIsSuccess(true);
    setTradeAmount("");
    setTimeout(() => {
      setIsSuccess(false);
    }, 2500);
  };

  const handlePercentSelect = (percent: number) => {
    const rate = currentPrices[activeCoin];
    if (orderType === "buy") {
      const budget = balances.USDT * percent;
      const amount = budget / rate;
      setTradeAmount(amount.toFixed(4));
    } else {
      const hold = balances[activeCoin] * percent;
      setTradeAmount(hold.toFixed(4));
    }
  };

  // Embedded Chart Symbol
  const tradingViewSymbol =
    activeCoin === "BTC"
      ? "BINANCE%3ABTCUSDT"
      : activeCoin === "ETH"
      ? "BINANCE%3AETHUSDT"
      : "BINANCE%3ASOLUSDT";

  const chartUrl = `https://s.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=${tradingViewSymbol}&interval=D&hidesidetoolbar=1&symboledit=1&saveimage=1&toolbarbg=f1f3f6&studies=%5B%5D&theme=dark&style=1&timezone=Etc%2FUTC&studies_overrides=%7B%7D&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en`;

  return (
    <div className="space-y-6">
      {/* Redesigned Trading Info Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-white/5 flex flex-wrap gap-6 items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {(["BTC", "ETH", "SOL"] as const).map((coin) => (
              <button
                key={coin}
                onClick={() => setActiveCoin(coin)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeCoin === coin
                    ? "bg-[#29e1b7] text-[#020b09]"
                    : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {coin}/USDT
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-6 text-xs text-gray-400">
          <div>
            <span className="block text-[10px] text-gray-500 uppercase">Live Price</span>
            <span className="text-white font-bold text-sm">
              ${stats[activeCoin].price.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="block text-[10px] text-gray-500 uppercase">24H Change</span>
            <span className="text-green-400 font-bold text-sm">{stats[activeCoin].chg}</span>
          </div>
          <div>
            <span className="block text-[10px] text-gray-500 uppercase">24H High</span>
            <span className="text-white font-bold">${stats[activeCoin].high}</span>
          </div>
          <div>
            <span className="block text-[10px] text-gray-500 uppercase">24H Low</span>
            <span className="text-white font-bold">${stats[activeCoin].low}</span>
          </div>
          <div className="hidden sm:block">
            <span className="block text-[10px] text-gray-500 uppercase">24H Volume</span>
            <span className="text-white font-bold">{stats[activeCoin].vol}</span>
          </div>
        </div>
      </div>

      {/* Main Terminal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Trade Desk Forms */}
        <div className="lg:col-span-3">
          <div className="glass-panel rounded-2xl p-4 border border-white/5 h-full space-y-6">
            {/* Toggles */}
            <div className="flex bg-[#020b09]/80 rounded-xl p-1 border border-white/5">
              <button
                type="button"
                onClick={() => setOrderType("buy")}
                className={`flex-1 text-center py-2 font-bold text-xs rounded-lg transition-all ${
                  orderType === "buy" ? "bg-green-500 text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                Buy
              </button>
              <button
                type="button"
                onClick={() => setOrderType("sell")}
                className={`flex-1 text-center py-2 font-bold text-xs rounded-lg transition-all ${
                  orderType === "sell" ? "bg-red-500 text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                Sell
              </button>
            </div>

            {/* Mode selection limit vs market */}
            <div className="flex border-b border-white/5 pb-2 gap-4 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setTradeMode("limit")}
                className={`pb-1 border-b-2 transition-all ${
                  tradeMode === "limit" ? "text-[#29e1b7] border-[#29e1b7]" : "text-gray-400 border-transparent"
                }`}
              >
                Limit
              </button>
              <button
                type="button"
                onClick={() => setTradeMode("market")}
                className={`pb-1 border-b-2 transition-all ${
                  tradeMode === "market" ? "text-[#29e1b7] border-[#29e1b7]" : "text-gray-400 border-transparent"
                }`}
              >
                Market
              </button>
            </div>

            {isSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle className="w-8 h-8 text-green-400 mx-auto" />
                <h4 className="text-white font-bold text-sm">Order Placed</h4>
                <p className="text-[10px] text-gray-400">Your spot order has been added to logs.</p>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="space-y-4">
                {/* Available Balance */}
                <div className="flex justify-between text-[10px] text-gray-500 font-bold uppercase">
                  <span>Available</span>
                  <span>
                    {orderType === "buy"
                      ? `${balances.USDT.toLocaleString()} USDT`
                      : `${balances[activeCoin]} ${activeCoin}`}
                  </span>
                </div>

                {/* Limit price input */}
                {tradeMode === "limit" && (
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase mb-1">
                      Limit Price (USDT)
                    </label>
                    <input
                      type="text"
                      required
                      value={limitPrice}
                      onChange={(e) => setLimitPrice(e.target.value)}
                      className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#29e1b7]"
                    />
                  </div>
                )}

                {/* Amount input */}
                <div>
                  <label className="block text-[10px] font-semibold text-gray-500 uppercase mb-1">
                    Amount ({activeCoin})
                  </label>
                  <input
                    type="text"
                    required
                    value={tradeAmount}
                    onChange={(e) => setTradeAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#29e1b7]"
                  />
                </div>

                {/* Percentage sliders */}
                <div className="flex gap-1.5 pt-1">
                  {[0.25, 0.5, 0.75, 1.0].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handlePercentSelect(p)}
                      className="flex-1 py-1 text-[10px] font-bold bg-white/5 border border-white/5 hover:border-[#29e1b7]/20 rounded text-gray-400 hover:text-white transition-all"
                    >
                      {p * 100}%
                    </button>
                  ))}
                </div>

                {/* Total estimation */}
                {tradeAmount && (
                  <div className="flex justify-between text-[10px] text-gray-400 border-t border-white/5 pt-3">
                    <span>Est. Total:</span>
                    <span className="font-bold text-white">
                      $
                      {(
                        Number(tradeAmount) *
                        (tradeMode === "limit" ? Number(limitPrice) : currentPrices[activeCoin])
                      ).toLocaleString(undefined, { minimumFractionDigits: 2 })}{" "}
                      USD
                    </span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  className={`w-full py-3 rounded-xl font-bold text-xs text-[#020b09] shadow-lg transition-all ${
                    orderType === "buy"
                      ? "bg-green-400 hover:bg-green-500 shadow-green-500/5"
                      : "bg-red-400 hover:bg-red-500 shadow-red-500/5"
                  }`}
                >
                  {orderType === "buy" ? "Buy" : "Sell"} {activeCoin}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Center: Live Candlestick Charts */}
        <div className="lg:col-span-6 h-[450px]">
          <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden h-full">
            <iframe src={chartUrl} className="w-full h-full border-0" allowFullScreen />
          </div>
        </div>

        {/* Right Side: Live Order Book */}
        <div className="lg:col-span-3">
          <div className="glass-panel rounded-2xl p-4 border border-white/5 h-full space-y-3">
            <h3 className="font-syne text-xs font-bold text-white border-b border-white/5 pb-2 uppercase tracking-wide">
              Live Order Book
            </h3>

            {/* Asks (Sell Orders - Red) */}
            <div className="space-y-1.5">
              <div className="grid grid-cols-3 text-[10px] text-gray-500 font-bold uppercase">
                <span>Price (USDT)</span>
                <span className="text-right">Size ({activeCoin})</span>
                <span className="text-right">Total</span>
              </div>
              <div className="space-y-1">
                {asks.map((ask, idx) => (
                  <div key={idx} className="grid grid-cols-3 text-[11px] font-semibold">
                    <span className="text-red-400 font-bold">{ask.price.toLocaleString()}</span>
                    <span className="text-right text-gray-400">{ask.size}</span>
                    <span className="text-right text-gray-500">{ask.total}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle Live Spread */}
            <div className="py-2 border-y border-white/5 text-center bg-white/[0.01]">
              <span className="text-xs font-black text-[#29e1b7] block">
                ${currentPrices[activeCoin].toLocaleString()} USD
              </span>
              <span className="text-[9px] text-gray-500 font-semibold uppercase tracking-wider">
                Current Fair Market Spread
              </span>
            </div>

            {/* Bids (Buy Orders - Green) */}
            <div className="space-y-1 pt-1">
              {bids.map((bid, idx) => (
                <div key={idx} className="grid grid-cols-3 text-[11px] font-semibold">
                  <span className="text-green-400 font-bold">{bid.price.toLocaleString()}</span>
                  <span className="text-right text-gray-400">{bid.size}</span>
                  <span className="text-right text-gray-500">{bid.total}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Panel: Open orders / Order history */}
      <div className="glass-panel rounded-2xl border border-white/5 p-6">
        <div className="flex border-b border-white/5 pb-2 gap-6 text-sm font-semibold mb-4">
          <button
            onClick={() => setActiveBottomTab("open")}
            className={`pb-2 relative ${activeBottomTab === "open" ? "text-[#29e1b7]" : "text-gray-400 hover:text-white"}`}
          >
            Open Limit Orders ({openOrders.length})
            {activeBottomTab === "open" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#29e1b7] rounded-full" />}
          </button>
          <button
            onClick={() => setActiveBottomTab("history")}
            className={`pb-2 relative ${activeBottomTab === "history" ? "text-[#29e1b7]" : "text-gray-400 hover:text-white"}`}
          >
            Trade History ({orderHistory.length})
            {activeBottomTab === "history" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#29e1b7] rounded-full" />}
          </button>
        </div>

        {activeBottomTab === "open" ? (
          openOrders.length === 0 ? (
            <div className="py-6 text-center text-xs text-gray-500 font-semibold">No open limit orders.</div>
          ) : (
            <div className="overflow-x-auto text-xs text-gray-400">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 text-[10px] text-gray-500 uppercase tracking-wider pb-2">
                    <th className="pb-2">Order ID</th>
                    <th className="pb-2">Pair</th>
                    <th className="pb-2">Type</th>
                    <th className="pb-2">Mode</th>
                    <th className="pb-2">Limit Price</th>
                    <th className="pb-2">Amount</th>
                    <th className="pb-2">Total Value</th>
                    <th className="pb-2 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {openOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 font-mono text-[#29e1b7]">{ord.id}</td>
                      <td className="py-3 text-white font-bold">{ord.coin}/USDT</td>
                      <td className={`py-3 font-bold ${ord.type === "Buy" ? "text-green-400" : "text-red-400"}`}>
                        {ord.type}
                      </td>
                      <td className="py-3">{ord.mode}</td>
                      <td className="py-3 text-white font-bold">${ord.price.toLocaleString()}</td>
                      <td className="py-3 text-white font-bold">{ord.amount}</td>
                      <td className="py-3">{ord.total}</td>
                      <td className="py-3 text-right">{ord.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : orderHistory.length === 0 ? (
          <div className="py-6 text-center text-xs text-gray-500 font-semibold">No trade history logged.</div>
        ) : (
          <div className="overflow-x-auto text-xs text-gray-400">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] text-gray-500 uppercase tracking-wider pb-2">
                  <th className="pb-2">Order ID</th>
                  <th className="pb-2">Pair</th>
                  <th className="pb-2">Type</th>
                  <th className="pb-2">Mode</th>
                  <th className="pb-2">Execution Price</th>
                  <th className="pb-2">Amount</th>
                  <th className="pb-2">Total Settled</th>
                  <th className="pb-2 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orderHistory.map((ord) => (
                  <tr key={ord.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 font-mono text-[#29e1b7]">{ord.id}</td>
                    <td className="py-3 text-white font-bold">{ord.coin}/USDT</td>
                    <td className={`py-3 font-bold ${ord.type === "Buy" ? "text-green-400" : "text-red-400"}`}>
                      {ord.type}
                    </td>
                    <td className="py-3">{ord.mode}</td>
                    <td className="py-3 text-white font-bold">${ord.price.toLocaleString()}</td>
                    <td className="py-3 text-white font-bold">{ord.amount}</td>
                    <td className="py-3">{ord.total}</td>
                    <td className="py-3 text-right">{ord.date}</td>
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
