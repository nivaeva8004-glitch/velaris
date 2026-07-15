"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Download, ShieldCheck, Zap, Bell, HelpCircle } from "lucide-react";

export default function AppSection() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Ironclad Security",
      desc: "Private keys are encrypted locally on your phone and secured with biometrics (Face ID / Fingerprint).",
    },
    {
      icon: Zap,
      title: "Lightning-Fast Execution",
      desc: "Our state-of-the-art API endpoints route trades to liquidity providers in milliseconds.",
    },
    {
      icon: Bell,
      title: "Real-time Push Alerts",
      desc: "Never miss a price swing. Set customized price notifications for BTC, ETH, and LTC.",
    },
    {
      icon: HelpCircle,
      title: "In-App Helpdesk",
      desc: "Raise support tickets and chat with our customer support experts right inside the app.",
    },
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
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">Download Our App</h1>
          <p className="text-[#29e1b7] text-xs font-bold tracking-widest uppercase mt-2">
            Carry your crypto portfolio in your pocket
          </p>
        </div>
      </section>

      {/* Main Promo Area */}
      <section className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-[#29e1b7]/10 bg-gradient-to-br from-[#071815]/40 to-[#020b09]/45 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Image mockup */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative">
                  <div className="absolute -inset-4 bg-[#29e1b7]/5 rounded-full blur-3xl pointer-events-none" />
                  <img
                    src="/assets/images/element/apk.webp"
                    alt="App Screenshot"
                    className="max-h-[450px] w-auto object-contain animate-float relative"
                  />
                </div>
              </div>

              {/* Info text */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  Get the most out of your trades with <span className="text-[#29e1b7]">Velaris App</span>
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  We have built a fully secure and high-speed mobile client for iOS and Android. Easily purchase, sell, exchange, send, and receive digital tokens with zero latency.
                </p>

                {/* Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-4">
                  <div className="glass-panel rounded-2xl p-4 border border-white/5 space-y-1">
                    <span className="text-[#29e1b7] text-sm font-bold">Step 1: Download</span>
                    <p className="text-gray-400 text-xs">Search for Velaris in the Google Play or iOS App Store.</p>
                  </div>
                  <div className="glass-panel rounded-2xl p-4 border border-white/5 space-y-1">
                    <span className="text-[#29e1b7] text-sm font-bold">Step 2: Sync Account</span>
                    <p className="text-gray-400 text-xs">Verify your profile or register a new wallet in seconds.</p>
                  </div>
                </div>

                {/* App Buttons */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                  <a
                    href="#"
                    className="px-6 py-3 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-sm flex items-center gap-2 transition-colors shadow-lg shadow-[#29e1b7]/10"
                  >
                    <Download className="w-4 h-4" />
                    <span>Get iOS App</span>
                  </a>
                  <a
                    href="#"
                    className="px-6 py-3 border border-[#29e1b7]/30 hover:border-[#29e1b7] hover:bg-[#29e1b7]/5 text-white font-bold rounded-xl text-sm flex items-center gap-2 transition-all"
                  >
                    <Download className="w-4 h-4 text-[#29e1b7]" />
                    <span>Get Android APK</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-[#010907]/30 border-t border-[#29e1b7]/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#29e1b7] text-xs font-semibold uppercase tracking-wider">Features</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              App Features & Capabilities
            </h2>
            <p className="text-gray-400 text-sm mt-3">
              Designed with a premium dark mode layout and packed with trading controls.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4 hover:border-[#29e1b7]/10 transition-all text-center"
              >
                <div className="mx-auto w-10 h-10 rounded-xl bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20">
                  <feat.icon className="w-5 h-5 text-[#29e1b7]" />
                </div>
                <h3 className="text-white font-bold text-base">{feat.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
