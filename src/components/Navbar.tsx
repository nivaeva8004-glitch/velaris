"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, LogIn } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Service", href: "/service" },
    { name: "App", href: "/app-section" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto rounded-full border transition-all duration-300 ${
          isScrolled
            ? "bg-[#020b09]/85 backdrop-blur-lg border-[#29e1b7]/15 py-3 px-6 shadow-[0_8px_32px_0_rgba(0,12,10,0.4)] shadow-[#29e1b7]/5"
            : "bg-[#020b09]/55 backdrop-blur-md border-[#29e1b7]/10 py-3.5 px-6"
        }`}
      >
        <div className="flex items-center justify-between h-10">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2 select-none">
              <img src="/assets/images/logo/web_logo.png" alt="Velaris Logo" className="h-6 w-auto mr-1" />
              <span className="font-syne text-xl font-extrabold tracking-tight text-white flex items-center">
                Vela<span className="text-[#29e1b7]">ris</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex space-x-1 items-center relative">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 text-xs font-semibold tracking-wider transition-colors rounded-full uppercase ${
                    isActive ? "text-[#29e1b7]" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {/* Sliding hover/active background pill */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-[#29e1b7]/10 border border-[#29e1b7]/20 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Panel Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center text-gray-300 hover:text-[#29e1b7] cursor-pointer text-xs font-semibold mr-1 transition-colors select-none">
              <Globe className="w-3.5 h-3.5 mr-1 text-[#29e1b7]" />
              <span>EN</span>
            </div>
            <Link
              href="/login"
              className="px-5 py-2.5 rounded-full text-xs font-bold text-white border border-[#29e1b7]/30 hover:border-[#29e1b7] hover:bg-[#29e1b7]/10 shadow-[0_0_15px_rgba(41,225,183,0.08)] transition-all duration-300 flex items-center gap-1.5 select-none"
            >
              <LogIn className="w-3.5 h-3.5 text-[#29e1b7]" />
              <span>Login Now</span>
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center space-x-3">
            <Link
              href="/login"
              className="text-[10px] font-bold border border-[#29e1b7]/30 rounded-full px-3 py-1.5 text-white"
            >
              Login
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel mx-auto max-w-sm mt-3 rounded-3xl border border-[#29e1b7]/15 overflow-hidden transition-all duration-300 shadow-2xl p-4">
          <div className="space-y-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-semibold uppercase tracking-wider ${
                    isActive
                      ? "bg-[#29e1b7]/10 text-[#29e1b7] border border-[#29e1b7]/20"
                      : "text-gray-300 hover:bg-white/5 hover:text-[#29e1b7]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
