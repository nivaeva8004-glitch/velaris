"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Rocket, Target, Mail, BarChart3, ArrowRight, UserPlus, Coins, Wallet } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Service() {
  const services = [
    {
      icon: Rocket,
      title: "Business Growth",
      desc: "Accelerate your portfolio yields. Access selected digital funds designed to optimize long-term trading returns.",
    },
    {
      icon: Target,
      title: "Focus on Target",
      desc: "Set custom target alerts. Receive immediate push notifications and emails when specific tokens reach your preset thresholds.",
    },
    {
      icon: Mail,
      title: "Monthly Email Report",
      desc: "Receive comprehensive reports on gas fees, network trends, and market predictions directly in your inbox.",
    },
    {
      icon: BarChart3,
      title: "Marketing Analysis",
      desc: "Examine live candles, historical moving averages, and index trends with our robust built-in analysis feeds.",
    },
  ];

  const systems = [
    {
      num: "01",
      title: "Decentralized System",
      desc: "No single point of failure. Trades execute via peer-validated consensus chains, ensuring safety from host outages.",
    },
    {
      num: "02",
      title: "Blockchain Wallet",
      desc: "Secure storage for all major crypto assets. Fully compatible with multi-signature key validations and hardware bridges.",
    },
    {
      num: "03",
      title: "Web3 Project Integration",
      desc: "Connect directly with external decentralized applications, NFT marketplaces, and liquid pools using WalletConnect.",
    },
  ];

  const steps = [
    { num: "01", title: "Create an Account", icon: UserPlus },
    { num: "02", title: "Buy Crypto", icon: Coins },
    { num: "03", title: "Start Exchange", icon: Wallet },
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
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">Services</h1>
          <p className="text-[#29e1b7] text-xs font-bold tracking-widest uppercase mt-2">
            Professional cryptocurrency trading tools
          </p>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((srv, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-panel rounded-2xl p-8 flex items-start gap-6 border border-[#29e1b7]/10"
              >
                <div className="w-14 h-14 rounded-xl bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 flex-shrink-0">
                  <srv.icon className="w-6 h-6 text-[#29e1b7]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-white font-bold text-lg">{srv.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{srv.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service System Section */}
      <section className="py-20 bg-[#010907]/30 border-y border-[#29e1b7]/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image side */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-1 bg-[#29e1b7]/10 rounded-3xl blur-xl" />
                <img
                  src="/assets/images/element/service.png"
                  alt="Service Illustration"
                  className="rounded-3xl max-h-[400px] object-contain relative animate-float"
                />
              </div>
            </div>

            {/* List side */}
            <div className="lg:col-span-7 space-y-8">
              {systems.map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="text-3xl font-black text-[#29e1b7]/30 flex-shrink-0 font-syne">
                    {item.num}.
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-white font-bold text-lg">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Steps Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-16 flex items-center justify-center gap-2">
            Get started in just three steps
            <ArrowRight className="w-6 h-6 text-[#29e1b7]" />
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-8 border border-white/5 relative overflow-hidden group hover:border-[#29e1b7]/20 transition-all"
              >
                {/* Step Num */}
                <div className="absolute top-2 right-4 text-6xl font-black text-white/5 select-none">
                  {step.num}
                </div>

                <div className="mx-auto w-12 h-12 rounded-full bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 mb-6 group-hover:bg-[#29e1b7] group-hover:text-[#020b09] transition-all">
                  <step.icon className="w-5 h-5 text-[#29e1b7] group-hover:text-[#020b09]" />
                </div>
                <h3 className="text-white font-bold text-lg">{step.title}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/dashboard"
              className="inline-flex px-8 py-4 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl items-center gap-2 shadow-lg shadow-[#29e1b7]/10"
            >
              Start Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
