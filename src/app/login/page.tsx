"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@velaris.net");
  const [password, setPassword] = useState("password123");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    router.push("/dashboard");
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
          <h2 className="text-white text-xl font-bold">Login Information</h2>
          <p className="text-gray-400 text-xs">Access your multi-sig asset trading desk.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
              Email *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Password *
              </label>
              <Link href="/forget-password" className="text-xs text-[#29e1b7] hover:underline font-semibold">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <button
              type="submit"
              className="w-full py-3.5 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-[#29e1b7]/10 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Login Now</span>
            </button>
            <p className="text-[10px] text-gray-500 text-center select-none">
              Tip: Credentials are pre-filled for demo testing. Just click login!
            </p>
          </div>
        </form>

        <div className="text-center text-xs text-gray-400 border-t border-white/5 pt-4">
          Don&apos;t Have An Account?{" "}
          <Link href="/register" className="text-[#29e1b7] font-bold hover:underline">
            Register Now
          </Link>
        </div>
      </div>
    </main>
  );
}
