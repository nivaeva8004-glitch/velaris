"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, UserPlus } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [agree, setAgree] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password || !agree) return;
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-8">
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
          <h2 className="text-white text-xl font-bold">Register Information</h2>
          <p className="text-gray-400 text-xs">Join thousands of crypto traders worldwide.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                First Name *
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Last Name *
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
              />
            </div>
          </div>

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
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
              Password *
            </label>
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

          <div className="flex items-start gap-2 pt-1 text-xs text-gray-400">
            <input
              type="checkbox"
              id="terms"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="accent-[#29e1b7] mt-0.5 cursor-pointer"
            />
            <label htmlFor="terms" className="cursor-pointer">
              I have agreed with <a href="#" className="text-[#29e1b7] hover:underline font-semibold">Terms Of Use & Privacy Policy</a>
            </label>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-[#29e1b7]/10 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Register Now</span>
            </button>
          </div>
        </form>

        <div className="text-center text-xs text-gray-400 border-t border-white/5 pt-4">
          Already Have An Account?{" "}
          <Link href="/login" className="text-[#29e1b7] font-bold hover:underline">
            Login Now
          </Link>
        </div>
      </div>
    </main>
  );
}
