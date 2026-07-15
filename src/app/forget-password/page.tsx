"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HelpCircle, Key } from "lucide-react";

export default function ForgetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    router.push("/otp-verification");
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Background Glows */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#29e1b7] bg-mesh-glow" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-[#10b981] bg-mesh-glow" />

      <div className="w-full max-w-md glass-panel rounded-3xl p-8 border border-[#29e1b7]/15 z-10 space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="flex items-center justify-center space-x-2 select-none mb-2">
            <img src="/assets/images/logo/web_logo.png" alt="Velaris Logo" className="h-7 w-auto" />
            <span className="font-syne text-2xl font-extrabold tracking-tight text-white flex items-center">
              Vela<span className="text-[#29e1b7]">ris</span>
            </span>
          </Link>
          <h2 className="text-white text-xl font-bold">Forget Password</h2>
          <p className="text-gray-400 text-xs">Enter your email address to recover your account keys.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter recovery email"
              className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-[#29e1b7]/10 cursor-pointer"
            >
              <Key className="w-4 h-4" />
              <span>Send OTP Code</span>
            </button>
          </div>
        </form>

        <div className="text-center text-xs text-gray-400 border-t border-white/5 pt-4">
          Remember Password?{" "}
          <Link href="/login" className="text-[#29e1b7] font-bold hover:underline">
            Login Now
          </Link>
        </div>
      </div>
    </main>
  );
}
