"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Coins, LayoutGrid, Wallet, ArrowRightLeft, ShieldCheck, TrendingUp, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const cards = [
    {
      icon: Coins,
      title: "Crypto Earn",
      desc: "Earn high-yield interest on your idle crypto tokens by staking them in secure smart pools.",
    },
    {
      icon: LayoutGrid,
      title: "Exchanges",
      desc: "Trade over 100+ digital assets instantly with highly competitive market spreads and low fees.",
    },
    {
      icon: Wallet,
      title: "DeFi Wallet",
      desc: "Retain absolute ownership of your private keys and control your assets directly on-chain.",
    },
    {
      icon: ArrowRightLeft,
      title: "Converter",
      desc: "Calculate instantaneous currency swaps with real-time conversion rates across 20+ pairs.",
    },
  ];

  const stats = [
    { title: "Total Users", value: "170K+" },
    { title: "Active Traders", value: "70K+" },
    { title: "Supported Countries", value: "120+" },
  ];

  return (
    <>
      <Navbar />

      {/* Background Meshes */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#29e1b7] bg-mesh-glow" />
      <div className="absolute top-[40%] right-[-100px] w-[600px] h-[600px] bg-[#10b981] bg-mesh-glow" style={{ animationDelay: "2s" }} />

      {/* Header section */}
      <section className="relative pt-32 pb-16 text-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">About Us</h1>
          <p className="text-[#29e1b7] text-xs font-bold tracking-widest uppercase mt-2">
            The mission behind Velaris
          </p>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 text-center space-y-4"
              >
                <div className="mx-auto w-12 h-12 rounded-xl bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20">
                  <card.icon className="w-6 h-6 text-[#29e1b7]" />
                </div>
                <h3 className="text-white font-bold text-lg">{card.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-[#010907]/30 border-y border-[#29e1b7]/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">Our Growth</span>
            <h2 className="text-3xl font-extrabold text-white">Cryptocurrency in every wallet</h2>
            <p className="text-gray-400 text-sm">
              We strive to lower the barrier of entry into the digital asset ecosystem by developing intuitive and high-integrity tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, idx) => (
              <div key={idx} className="glass-panel rounded-2xl p-6 border border-white/5 space-y-2">
                <h3 className="text-4xl font-extrabold text-[#29e1b7] font-syne">{stat.value}</h3>
                <p className="text-gray-400 text-sm font-semibold">{stat.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Backdrop Globe Illustration */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <img
            src="/assets/images/element/world.webp"
            alt="World Map"
            className="w-full max-w-5xl h-auto object-contain"
          />
        </div>
      </section>

      {/* Blockchain Solution Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Main Info */}
            <div className="space-y-4">
              <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">
                Decentralized Platform
              </span>
              <h2 className="text-3xl font-extrabold text-white leading-tight">
                Blockchain Solution
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Our architecture supports decentralized node consensus and zero-knowledge ledger validations to deliver reliable and uncompromised trades.
              </p>
            </div>

            {/* Feature 1 */}
            <div className="glass-panel rounded-2xl p-8 border border-[#29e1b7]/10 flex flex-col justify-between min-h-[220px]">
              <div className="w-12 h-12 rounded-xl bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 mb-6">
                <ShieldCheck className="w-6 h-6 text-[#29e1b7]" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-2">Safe and secure</h4>
                <p className="text-gray-400 text-xs">
                  Rest easy knowing your assets are protected by cryptographic security controls.
                </p>
              </div>
            </div>

            {/* Features Row 2 */}
            <div className="space-y-6">
              <div className="glass-panel rounded-2xl p-6 border border-white/5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-[#29e1b7]" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">Good investment</h4>
                  <p className="text-gray-400 text-xs mt-1">
                    Diversify your holdings across selected indexes and yield pools.
                  </p>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-6 border border-white/5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 flex-shrink-0">
                  <Cpu className="w-5 h-5 text-[#29e1b7]" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">Integrated app</h4>
                  <p className="text-gray-400 text-xs mt-1">
                    Synchronize your trades on mobile, tablet, and web dashboard simultaneously.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APK download Section */}
      <section className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-[#29e1b7]/15 bg-gradient-to-br from-[#071815]/80 to-[#020b09]/80 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 flex justify-center lg:justify-start">
                <img
                  src="/assets/images/element/apk.webp"
                  alt="App mockup"
                  className="max-h-[350px] w-auto object-contain animate-float"
                />
              </div>
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <h2 className="text-3xl font-extrabold text-white">
                  <span className="text-[#29e1b7]">Velaris</span> is available on App Store & Google Play
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Take your trades on the road. View prices, track index shifts, and authorize multi-sig transfers right from your mobile lock screen.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
                  <a href="#" className="hover:opacity-80 transition-opacity">
                    <img src="/assets/images/element/app-store.svg" alt="App Store" className="h-10" />
                  </a>
                  <a href="#" className="hover:opacity-80 transition-opacity">
                    <img src="/assets/images/element/googlepaly.svg" alt="Google Play" className="h-10" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
