"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";

export default function NewPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password !== confirmPassword) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      router.push("/login");
    }, 2500);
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
          <h2 className="text-white text-xl font-bold">New Password</h2>
          <p className="text-gray-400 text-xs">Enter your new secure cryptographic keys.</p>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#29e1b7] mx-auto animate-bounce" />
            <h4 className="text-white font-bold text-sm">Password Reset Successful!</h4>
            <p className="text-[10px] text-gray-400">
              Your new password is set. Redirecting you to the login screen...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                New Password *
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="New password"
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

            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Confirm Password *
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm transition-colors shadow-lg shadow-[#29e1b7]/10 cursor-pointer"
              >
                Reset Password
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
