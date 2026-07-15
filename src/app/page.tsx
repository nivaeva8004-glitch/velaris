"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Headset,
  CheckCircle2,
  Lock,
  Percent,
  Calendar,
  ChevronDown,
  HelpCircle,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import CustomSelect from "@/components/CustomSelect";

// Mock historic data for sparkline charts
const sparklineData = {
  BTC: [{ v: 62000 }, { v: 62500 }, { v: 61900 }, { v: 63800 }, { v: 63100 }, { v: 63500 }, { v: 64250 }],
  ETH: [{ v: 3300 }, { v: 3350 }, { v: 3280 }, { v: 3410 }, { v: 3360 }, { v: 3390 }, { v: 3450 }],
  SOL: [{ v: 135 }, { v: 139 }, { v: 136 }, { v: 144 }, { v: 141 }, { v: 143 }, { v: 145.2 }],
  BNB: [{ v: 585 }, { v: 589 }, { v: 582 }, { v: 588 }, { v: 584 }, { v: 582 }, { v: 580.6 }],
  ADA: [{ v: 0.36 }, { v: 0.37 }, { v: 0.36 }, { v: 0.38 }, { v: 0.37 }, { v: 0.37 }, { v: 0.38 }]
};

export default function Home() {
  // Calculator States
  const [calcType, setCalcType] = useState<"buy" | "sell">("buy");
  const [cryptoType, setCryptoType] = useState("BTC");
  const [fiatType, setFiatType] = useState("USD");
  const [cryptoAmount, setCryptoAmount] = useState<number | string>("");
  const [fiatAmount, setFiatAmount] = useState<number | string>("");

  // Staking States
  const [stakeCoin, setStakeCoin] = useState("ETH");
  const [stakePrincipal, setStakePrincipal] = useState(1000);
  const [stakeDuration, setStakeDuration] = useState(365); // 30, 90, 365

  // FAQ Accordion State
  const [faqActive, setFaqActive] = useState<number | null>(null);

  // Conversion rates (USD value)
  const rates: Record<string, number> = {
    BTC: 64250,
    ETH: 3450,
    SOL: 145.2,
    BNB: 580.6,
    ADA: 0.38
  };

  const fiats: Record<string, number> = {
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.78
  };

  // Staking APY mapping
  const apys: Record<string, number> = {
    BTC: 0.038, // 3.8%
    ETH: 0.052, // 5.2%
    SOL: 0.075, // 7.5%
    BNB: 0.061, // 6.1%
    ADA: 0.048  // 4.8%
  };

  // Convert amounts dynamically
  useEffect(() => {
    if (cryptoAmount === "") {
      setFiatAmount("");
      return;
    }
    const val = Number(cryptoAmount);
    if (isNaN(val)) return;

    const rateInUsd = rates[cryptoType] || 0;
    const fiatMultiplier = fiats[fiatType] || 1.0;
    const calculated = val * rateInUsd * fiatMultiplier;
    setFiatAmount(calculated.toFixed(2));
  }, [cryptoAmount, cryptoType, fiatType]);

  const handleFiatChange = (valStr: string) => {
    setFiatAmount(valStr);
    const val = Number(valStr);
    if (isNaN(val) || valStr === "") {
      setCryptoAmount("");
      return;
    }
    const rateInUsd = rates[cryptoType] || 0;
    const fiatMultiplier = fiats[fiatType] || 1.0;
    if (rateInUsd > 0) {
      const calculated = val / (rateInUsd * fiatMultiplier);
      setCryptoAmount(calculated.toFixed(6));
    }
  };

  // Staking Rewards Calculation
  const estimatedPayout = stakePrincipal * (apys[stakeCoin] || 0.0) * (stakeDuration / 365);

  const testimonials = [
    {
      quote: "Velaris has completely changed how I trade crypto. The speed and security are unmatched, and the user interface feels incredibly high-end and premium.",
      name: "Davit Hunter",
      role: "CEO, NexoTech",
      avatar: "/assets/images/client/client-1.webp"
    },
    {
      quote: "The instant exchange feature is genuinely instant. I've used several crypto wallets, but Velaris's glassmorphism style dashboard is by far the easiest to navigate.",
      name: "Jon Newland",
      role: "Founder, BlockCapital",
      avatar: "/assets/images/client/client-2.webp"
    },
    {
      quote: "Outstanding customer service! Whenever I have questions about transactions or transfers, the experts support is there to guide me right away.",
      name: "Angel Lonia",
      role: "Lead Trader, CrypGroup",
      avatar: "/assets/images/client/client-3.webp"
    }
  ];
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const faqs = [
    {
      q: "How secure is the Velaris platform?",
      a: "98% of customer digital resources are cached in cold, air-gapped hardware vaults. All transaction handshakes require multi-signature validations and robust dual-factor confirmations."
    },
    {
      q: "What are the transaction processing fees?",
      a: "Depositing stablecoins and bank wires are entirely free. Instant crypto-to-crypto exchange operations carry a nominal 0.5% clearance fee. Gas fees apply depending on blockchain node loads."
    },
    {
      q: "Can I withdraw cash directly to my debit card?",
      a: "Yes, you can link Visa or Mastercard debit/credit cards or transfer payouts directly to local IBAN/Wire bank routing details from the withdraw panel."
    },
    {
      q: "How does the Staking Earn calculator work?",
      a: "Staking involves locking digital assets in ledger nodes to validate blocks. APY payouts are backed by blockchain node reward yields, compiled daily and settled once locking terms expire."
    }
  ];

  return (
    <>
      <Navbar />

      {/* Background Meshes */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#29e1b7] bg-mesh-glow" />
      <div className="absolute top-[40%] right-[-100px] w-[600px] h-[600px] bg-[#10b981] bg-mesh-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-[-100px] left-[-150px] w-[600px] h-[600px] bg-[#10b981] bg-mesh-glow" style={{ animationDelay: "4s" }} />

      {/* Hero Banner Section */}
      <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
        {/* Cyber Dot-Matrix Pattern Background */}
        <div className="absolute inset-0 bg-dot-pattern pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Banner Text */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#29e1b7] bg-[#29e1b7]/10 px-4 py-1.5 rounded-full border border-[#29e1b7]/20">
                Next-Gen Crypto Exchange
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-white tracking-tight">
                Become a <br className="hidden sm:inline" />
                Trader in <br className="hidden sm:inline" />
                <span className="text-[#29e1b7] relative inline-block">
                  Crypto Currencies
                  <span className="absolute left-0 bottom-1 w-full h-[4px] bg-[#29e1b7]/30 rounded-full" />
                </span>
              </h1>
              <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Get the tools and information you need to buy, sell, trade, invest, and spend cryptocurrencies securely.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto px-8 py-4 bg-[#29e1b7] text-[#020b09] font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#1cd4aa] transition-all hover:scale-[1.02] shadow-lg shadow-[#29e1b7]/20 animate-shimmer"
                >
                  Start Trading Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/about"
                  className="w-full sm:w-auto px-8 py-4 glass-panel text-white font-bold rounded-xl flex items-center justify-center hover:bg-white/5 transition-all hover:scale-[1.02]"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Quick Calculator Card */}
            <div className="lg:col-span-6 flex justify-center relative">
              {/* 3D Floating Background Asset for Immense Depth */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] z-0 pointer-events-none opacity-[0.35] blur-[2px] animate-float">
                <img src="/assets/images/blog/get-bitcoin.png" alt="3D Crypto" className="w-full h-full object-contain" />
              </div>

              {/* Floating Web3 Badges */}
              {/* Left Badge: Live BTC Ticker */}
              <div className="absolute -left-16 top-10 z-20 hidden md:flex items-center gap-2.5 glass-panel backdrop-blur-xl rounded-2xl px-4 py-2.5 border border-[#29e1b7]/40 shadow-[0_0_30px_rgba(41,225,183,0.25)] animate-float-left">
                <span className="w-2 h-2 rounded-full bg-[#29e1b7] animate-pulse" />
                <div className="text-[10px] font-bold text-white tracking-wide">
                  <span className="text-[#29e1b7]">BTC Live:</span> $64,250 <span className="text-emerald-400 font-bold">(+2.4%)</span>
                </div>
              </div>

              {/* Right Badge: Multi-Sig Secured */}
              <div className="absolute -right-12 bottom-12 z-20 hidden md:flex items-center gap-2.5 glass-panel backdrop-blur-xl rounded-2xl px-4 py-2.5 border border-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.25)] animate-float-right">
                <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <span className="text-emerald-400 text-[8px]">🔒</span>
                </div>
                <div className="text-[10px] font-bold text-gray-300 tracking-wide">
                  Multi-Sig Cold Vault
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md glass-panel rounded-3xl p-6 border border-[#29e1b7]/15 relative overflow-hidden shadow-2xl"
              >
                {/* Tabs */}
                <div className="flex border-b border-white/5 pb-4 mb-6">
                  <button
                    onClick={() => {
                      setCalcType("buy");
                      setCryptoAmount("");
                      setFiatAmount("");
                    }}
                    className={`flex-1 text-center py-2.5 font-bold rounded-xl text-sm transition-all ${
                      calcType === "buy"
                        ? "bg-[#29e1b7] text-[#020b09] shadow-md shadow-[#29e1b7]/10"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    Buy Crypto
                  </button>
                  <button
                    onClick={() => {
                      setCalcType("sell");
                      setCryptoAmount("");
                      setFiatAmount("");
                    }}
                    className={`flex-1 text-center py-2.5 font-bold rounded-xl text-sm transition-all ${
                      calcType === "sell"
                        ? "bg-[#29e1b7] text-[#020b09] shadow-md shadow-[#29e1b7]/10"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    Sell Crypto
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Select Coin */}
                  <div>
                    <label className="block text-xs font-semibold text-[#29e1b7] mb-1.5 uppercase tracking-wide">
                      Select Crypto Coin
                    </label>
                    <div className="rounded-xl transition-all duration-300 focus-within:shadow-[0_0_15px_rgba(41,225,183,0.15)]">
                      <CustomSelect
                        value={cryptoType}
                        onChange={(val) => {
                          setCryptoType(val);
                          setCryptoAmount("");
                          setFiatAmount("");
                        }}
                        options={[
                          { value: "BTC", label: "Bitcoin (BTC)" },
                          { value: "ETH", label: "Ethereum (ETH)" },
                          { value: "SOL", label: "Solana (SOL)" },
                          { value: "BNB", label: "Binance Coin (BNB)" },
                          { value: "ADA", label: "Cardano (ADA)" },
                        ]}
                      />
                    </div>
                  </div>

                  {/* Coin Amount */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      {calcType === "buy" ? "Crypto to Buy" : "Crypto to Sell"}
                    </label>
                    <div className="relative focus-within:shadow-[0_0_15px_rgba(41,225,183,0.15)] transition-all duration-300 rounded-xl">
                      <input
                        type="text"
                        value={cryptoAmount}
                        onChange={(e) => setCryptoAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full h-[50px] bg-[#020b09]/80 border border-white/10 rounded-xl pl-4 pr-16 text-white text-sm focus:outline-none focus:border-[#29e1b7] transition-all"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#29e1b7]">
                        {cryptoType}
                      </span>
                    </div>
                  </div>

                  {/* Fiat Value */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      {calcType === "buy" ? "Fiat Payment Amount" : "Fiat Return Amount"}
                    </label>
                    <div className="grid grid-cols-[1fr_96px] gap-3 w-full">
                      <div className="relative flex-1 focus-within:shadow-[0_0_15px_rgba(41,225,183,0.15)] transition-all duration-300 rounded-xl">
                        <input
                          type="text"
                          value={fiatAmount}
                          onChange={(e) => handleFiatChange(e.target.value)}
                          placeholder="0.00"
                          className="w-full h-[50px] bg-[#020b09]/80 border border-white/10 rounded-xl px-4 text-white text-sm focus:outline-none focus:border-[#29e1b7] transition-all"
                        />
                      </div>
                      <CustomSelect
                        value={fiatType}
                        onChange={(val) => {
                          setFiatType(val);
                          setCryptoAmount("");
                          setFiatAmount("");
                        }}
                        options={[
                          { value: "USD", label: "USD" },
                          { value: "EUR", label: "EUR" },
                          { value: "GBP", label: "GBP" },
                        ]}
                        className="w-24 shrink-0"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <Link
                      href="/dashboard"
                      className="w-full py-3.5 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm block transition-all hover:scale-[1.02] shadow-lg shadow-[#29e1b7]/10 hover:shadow-[#29e1b7]/25"
                    >
                      Confirm Trade
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Live Market Prices Table Section */}
      <section className="py-20 bg-[#010907]/30 border-y border-[#29e1b7]/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">Market Overview</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Cryptocurrency Prices & Sparklines
            </h2>
            <p className="text-gray-400 text-sm mt-3">
              Track live pricing patterns and index spreads across top digital assets.
            </p>
          </div>

          {/* Table */}
          <div className="glass-panel rounded-3xl border border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-400">
                <thead>
                  <tr className="border-b border-white/5 bg-[#020b09]/40 text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    <th className="px-6 py-4">Asset</th>
                    <th className="px-6 py-4">Price (USD)</th>
                    <th className="px-6 py-4">24H Change</th>
                    <th className="px-6 py-4">7 Day Sparkline</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { coin: "Bitcoin", symbol: "BTC", name: "BTC", price: 64250.0, chg: "+2.4%", pos: true, icon: "/assets/images/flag/bitcoin.webp" },
                    { coin: "Ethereum", symbol: "ETH", name: "ETH", price: 3450.0, chg: "+1.8%", pos: true, icon: "/assets/images/flag/ethereum.webp" },
                    { coin: "Solana", symbol: "SOL", name: "SOL", price: 145.2, chg: "+5.2%", pos: true, icon: "/assets/images/flag/litecoin.webp" },
                    { coin: "Binance Coin", symbol: "BNB", name: "BNB", price: 580.6, chg: "-0.4%", pos: false, icon: "/assets/images/flag/bitcoin.webp" },
                    { coin: "Cardano", symbol: "ADA", name: "ADA", price: 0.38, chg: "+0.9%", pos: true, icon: "/assets/images/flag/ethereum.webp" }
                  ].map((row) => (
                    <tr key={row.symbol} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#29e1b7]/10 border border-[#29e1b7]/25 flex items-center justify-center text-[9px] font-black text-[#29e1b7] select-none shrink-0">
                          {row.symbol.substring(0, 2)}
                        </div>
                        <div>
                          <span className="block text-white font-bold text-sm">{row.coin}</span>
                          <span className="text-[10px] text-gray-500 font-bold uppercase">{row.symbol}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-white text-sm">
                        ${row.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-6 py-4 font-bold text-xs">
                        <span className={`flex items-center gap-1 ${row.pos ? "text-green-400" : "text-red-400"}`}>
                          {row.pos ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                          {row.chg}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="w-24 h-8">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={sparklineData[row.symbol as keyof typeof sparklineData]}>
                              <Line
                                type="monotone"
                                dataKey="v"
                                stroke={row.pos ? "#4ade80" : "#f87171"}
                                strokeWidth={1.5}
                                dot={false}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href="/dashboard/buy-sell"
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
          </div>
        </div>
      </section>

      {/* Motivation Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Content Text */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Free your cash and contribute with certainty!
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Manage digital assets with absolute confidence. Our platform is built on iron-clad standards of modern decentralized ledger support and multi-sig wallet structures.
                </p>
              </div>

              {/* Items List */}
              <div className="space-y-6">
                {[
                  {
                    title: "Purchase, sell, and exchange in a hurry",
                    desc: "Deal with your properties and transactions dynamically from your cell phone or desktop dashboard."
                  },
                  {
                    title: "Assume command over your riches",
                    desc: "Have complete confidence that you (and only you) have access and private keys to your digital assets."
                  },
                  {
                    title: "Move cash unreservedly",
                    desc: "Send and get cryptographic forms of money whenever, anyplace - instantly with low network fees."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20">
                      <CheckCircle2 className="w-4 h-4 text-[#29e1b7]" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-base">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Illustration */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-[#29e1b7]/10 to-[#10b981]/10 rounded-3xl blur-2xl opacity-60" />
                <img
                  src="/assets/images/element/service.png"
                  alt="About Velaris"
                  className="rounded-3xl shadow-2xl relative animate-float max-w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Staking APY Yield Calculator Section */}
      <section className="py-20 bg-[#010907]/50 border-t border-[#29e1b7]/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Info panel */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">Crypto Earn</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Earn Passive Income <br />
                On Your Holdings
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Stake your stablecoins or major tokens directly into consensus-nodes to harvest consistent APY rewards. Payouts clear immediately at locking term expiration.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-panel rounded-2xl p-4 border border-white/5">
                  <span className="text-[10px] text-gray-500 uppercase font-bold">Max Yield</span>
                  <span className="block text-xl font-black text-[#29e1b7] font-syne">Up to 7.5% APY</span>
                </div>
                <div className="glass-panel rounded-2xl p-4 border border-white/5">
                  <span className="text-[10px] text-gray-500 uppercase font-bold">Locking periods</span>
                  <span className="block text-xl font-black text-white font-syne">30 / 90 / 365 Days</span>
                </div>
              </div>
            </div>

            {/* Widget panel */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-md glass-panel rounded-3xl p-6 border border-[#29e1b7]/15">
                <h3 className="font-syne text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <Percent className="w-5 h-5 text-[#29e1b7]" />
                  <span>Staking APY Calculator</span>
                </h3>

                <div className="space-y-6">
                  {/* Select Coin */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                      Choose Asset
                    </label>
                    <div className="flex gap-2">
                      {["BTC", "ETH", "SOL", "BNB"].map((c) => (
                        <button
                          key={c}
                          onClick={() => setStakeCoin(c)}
                          className={`flex-1 py-2 font-bold text-xs rounded-xl transition-all ${
                            stakeCoin === c
                              ? "bg-[#29e1b7] text-[#020b09] shadow-md shadow-[#29e1b7]/10"
                              : "bg-white/5 text-gray-400 hover:text-white"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input Principal */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-2 uppercase tracking-wide">
                      <span className="text-gray-400">Principal Deposit</span>
                      <span className="text-[#29e1b7]">${stakePrincipal} USD</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="10000"
                      step="100"
                      value={stakePrincipal}
                      onChange={(e) => setStakePrincipal(Number(e.target.value))}
                      className="w-full accent-[#29e1b7] cursor-pointer"
                    />
                  </div>

                  {/* Duration Tabs */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                      Locking Terms
                    </label>
                    <div className="flex bg-[#020b09]/60 rounded-xl p-1 border border-white/5">
                      {[
                        { label: "30 Days", val: 30 },
                        { label: "90 Days", val: 90 },
                        { label: "1 Year", val: 365 }
                      ].map((tab) => (
                        <button
                          key={tab.val}
                          type="button"
                          onClick={() => setStakeDuration(tab.val)}
                          className={`flex-1 text-center py-2 font-bold text-xs rounded-lg transition-all ${
                            stakeDuration === tab.val
                              ? "bg-[#29e1b7]/15 text-[#29e1b7]"
                              : "text-gray-400 hover:text-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Yield results */}
                  <div className="glass-panel rounded-2xl p-4 border border-white/5 flex justify-between items-center bg-[#020b09]/40">
                    <div>
                      <span className="block text-[10px] text-gray-500 uppercase font-bold">Estimated Returns</span>
                      <span className="text-xs font-semibold text-gray-400 mt-1 block">
                        {(apys[stakeCoin] * 100).toFixed(1)}% APY Payout
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-black text-[#29e1b7]">
                        ${estimatedPayout.toFixed(2)}
                        <span className="text-xs text-gray-400 font-bold ml-1">USD</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">Features</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Why Choose <span className="text-[#29e1b7]">Velaris</span>
            </h2>
            <p className="text-gray-400 text-sm mt-3">
              We compile industry-leading security mechanisms, lightning-fast processing, and dedicated personal helpdesk services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Safe and Secure",
                desc: "Equipped with advanced end-to-end encryption, multi-layered firewall protocols, and robust transaction logs."
              },
              {
                icon: RefreshCw,
                title: "Instant Exchange",
                desc: "Purchase or swap tokens with a single click. Transactions settle in real-time directly to your vault."
              },
              {
                icon: Headset,
                title: "Expert Support",
                desc: "Professional customer service team available 24/7 to resolve technical inquiries via chat or tickets."
              }
            ].map((card, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-6 text-center space-y-4 border border-[#29e1b7]/10"
              >
                <div className="mx-auto w-12 h-12 rounded-full bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 shadow-inner">
                  <card.icon className="w-6 h-6 text-[#29e1b7]" />
                </div>
                <h3 className="text-white font-bold text-lg">{card.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guide Section */}
      <section className="py-20 bg-[#010907]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-12">
            <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">New to Crypto</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              Beginners&apos; guides to <span className="text-[#29e1b7]">Velaris</span>
            </h2>
            <p className="text-gray-400 text-sm mt-3">
              Peruse the Crypto Wallet guide articles below, and begin your journey into the universe of digital currency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                img: "/assets/images/blog/basics.png",
                title: "Learn the Crypto basics",
                desc: "Get a basic prologue to cryptocurrency assets and why security protocols matter."
              },
              {
                img: "/assets/images/blog/get-bitcoin.png",
                title: "How would I get bitcoin?",
                desc: "Find out about wallet types and peer transfers to receive Bitcoin instantly."
              },
              {
                img: "/assets/images/blog/buy-bitcoin.png",
                title: "How would I purchase bitcoin?",
                desc: "Learn to swap fiat currencies (USD/GBP) to purchase your very first fractions of BTC."
              }
            ].map((blog, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-2xl overflow-hidden border border-[#29e1b7]/5 hover:border-[#29e1b7]/20 transition-all duration-300 group"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={blog.img}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020b09] to-transparent opacity-60" />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-[#29e1b7] font-bold text-base hover:text-white transition-colors cursor-pointer">
                    {blog.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{blog.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Trust & Security Cold Vault Grid */}
      <section className="py-20 border-t border-[#29e1b7]/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Image mock */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-tr from-[#29e1b7]/10 to-[#10b981]/5 rounded-3xl blur-2xl opacity-60 pointer-events-none" />
                <img
                  src="/assets/images/element/service.png"
                  alt="Security cold room"
                  className="rounded-3xl max-h-[350px] object-contain relative animate-float"
                />
              </div>
            </div>

            {/* Info grid */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">Institutional Trust</span>
                <h2 className="text-3xl font-extrabold text-white">Trust Secured Vaults</h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  We cooperate with global custodian firms to maintain maximum protection thresholds. Your keys are not stored on single databases.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Lock, title: "98% Cold Storage", text: "Assets are isolated offline in hardware vaults across geographic locations." },
                  { icon: Calendar, title: "Time-locked Withdrawals", text: "Payout requests over custom thresholds require a multi-hour delay." },
                  { icon: ShieldCheck, title: "Insurance Cover pool", text: "Backstopped by safety insurance funds against ledger hacking." },
                  { icon: CheckCircle2, title: "Audited Ledger Proofs", text: "Proof of reserves published on public chain ledgers weekly." }
                ].map((sec, idx) => (
                  <div key={idx} className="glass-panel rounded-2xl p-4 border border-white/5 flex gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 shrink-0">
                      <sec.icon className="w-4 h-4 text-[#29e1b7]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-white font-bold text-sm">{sec.title}</h4>
                      <p className="text-gray-400 text-xs leading-relaxed">{sec.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-[#010907]/30 border-t border-[#29e1b7]/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side text */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">Testimonials</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Our Customers Love What We Do
              </h2>
              <p className="text-gray-400 text-sm">
                Join thousands of traders globally who manage their portfolios with ease and security.
              </p>
              <div className="flex -space-x-2 overflow-hidden pt-2">
                {["DH", "JN", "AL"].map((initial, idx) => (
                  <div
                    key={idx}
                    className="inline-flex h-10 w-10 rounded-full ring-2 ring-[#020b09] bg-[#29e1b7]/10 border border-[#29e1b7]/30 items-center justify-center text-white font-bold text-xs select-none"
                  >
                    {initial}
                  </div>
                ))}
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-[#29e1b7]/15 ring-2 ring-[#020b09] text-xs text-[#29e1b7] font-bold">
                  100+
                </div>
              </div>
            </div>

            {/* Slider container */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-3xl p-8 border border-[#29e1b7]/10 relative min-h-[250px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6"
                  >
                    <p className="text-gray-300 text-base italic leading-relaxed">
                      &quot;{testimonials[currentTestimonial].quote}&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#29e1b7]/10 border border-[#29e1b7]/30 flex items-center justify-center text-white font-bold text-xs select-none shrink-0">
                        {testimonials[currentTestimonial].name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="text-[#29e1b7] font-bold text-sm">
                          {testimonials[currentTestimonial].name}
                        </h4>
                        <p className="text-gray-500 text-xs">{testimonials[currentTestimonial].role}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bullets */}
                <div className="flex gap-2 justify-end mt-6">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentTestimonial(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentTestimonial === idx ? "w-6 bg-[#29e1b7]" : "w-1.5 bg-gray-600 hover:bg-gray-400"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Interactive FAQ Accordions Section */}
      <section className="py-20 border-t border-[#29e1b7]/5 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">Help Desk</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400 text-sm mt-3">
              Quick answers to standard platform functionality, transactions, and security parameters.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-2xl border border-white/5 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setFaqActive(faqActive === idx ? null : idx)}
                  className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-white flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#29e1b7] shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#29e1b7] transition-transform duration-300 ${
                      faqActive === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {faqActive === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5 pl-14">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
