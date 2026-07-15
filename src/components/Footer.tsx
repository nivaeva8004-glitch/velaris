import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#010907] border-t border-[#29e1b7]/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img src="/assets/images/logo/web_logo.png" alt="Velaris Logo" className="h-6 w-auto" />
              <span className="font-syne text-2xl font-extrabold text-white">
                Vela<span className="text-[#29e1b7]">ris</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              The tools and information you need to buy, sell, trade, invest, and spend cryptocurrencies securely.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/dashboard" className="hover:text-[#29e1b7] flex items-center transition-colors">
                  Dashboard <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-50" />
                </Link>
              </li>
              <li>
                <Link href="/dashboard/buy-sell" className="hover:text-[#29e1b7] flex items-center transition-colors">
                  Buy & Sell <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-50" />
                </Link>
              </li>
              <li>
                <Link href="/dashboard/transactions" className="hover:text-[#29e1b7] flex items-center transition-colors">
                  Transaction History <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-50" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/about" className="hover:text-[#29e1b7] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/service" className="hover:text-[#29e1b7] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#29e1b7] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase">Subscribe</h4>
            <p className="text-gray-400 text-sm">Get real-time updates and weekly market analytics.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-white/5 border border-[#29e1b7]/20 rounded-l-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#29e1b7] w-full"
              />
              <button
                type="submit"
                className="bg-[#29e1b7] text-[#020b09] font-semibold px-4 py-2 rounded-r-lg text-sm hover:bg-[#1cd4aa] transition-colors"
              >
                Go
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-[#29e1b7]/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Velaris. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#29e1b7] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#29e1b7] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
