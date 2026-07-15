"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Send,
  PlusCircle,
  DownloadCloud,
  History,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  User,
  TrendingUp,
  Users,
  Settings,
  Coins,
  Copy,
  Percent,
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Spot Trade", href: "/dashboard/trade", icon: TrendingUp },
    { name: "P2P Trade", href: "/dashboard/p2p", icon: Users },
    { name: "Markets", href: "/dashboard/markets", icon: Coins },
    { name: "Copy Trade", href: "/dashboard/copy-trade", icon: Copy },
    { name: "Staking Earn", href: "/dashboard/earn", icon: Percent },
    { name: "Buy & Sell", href: "/dashboard/buy-sell", icon: ArrowLeftRight },
    { name: "Transfer Money", href: "/dashboard/transfer", icon: Send },
    { name: "Add Money", href: "/dashboard/add-money", icon: PlusCircle },
    { name: "Withdraw", href: "/dashboard/withdraw", icon: DownloadCloud },
    { name: "Transactions", href: "/dashboard/transactions", icon: History },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  const notifications = [
    { title: "Bitcoin Transfer Received", time: "10 mins ago", text: "You received 0.045 BTC from external vault." },
    { title: "Add Money Success", time: "2 hours ago", text: "Your deposit of $500.00 USD has cleared." },
    { title: "Price Alert: ETH", time: "5 hours ago", text: "Ethereum surged past $3,400.00." },
  ];

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <div className="flex min-h-screen bg-[#020b09] text-gray-100 overflow-hidden font-sans">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 glass-panel border-r border-[#29e1b7]/10 h-screen sticky top-0 shrink-0 z-20">
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-[#29e1b7]/5">
          <Link href="/" className="font-syne text-xl font-extrabold text-white flex items-center gap-2">
            <img src="/assets/images/logo/web_logo.png" alt="Velaris Logo" className="h-5 w-auto" />
            <span>Vela<span className="text-[#29e1b7]">ris</span></span>
          </Link>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#29e1b7]/15 text-[#29e1b7] border-l-2 border-[#29e1b7] pl-3.5"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "text-[#29e1b7]" : "text-gray-400"}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer/Logout */}
        <div className="p-4 border-t border-[#29e1b7]/5">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold text-gray-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#020b09]/80 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Mobile Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 glass-panel border-r border-[#29e1b7]/10 z-40 lg:hidden transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
          <span className="font-syne text-xl font-extrabold text-white flex items-center gap-2">
            <img src="/assets/images/logo/web_logo.png" alt="Velaris Logo" className="h-5 w-auto" />
            <span>Vela<span className="text-[#29e1b7]">ris</span></span>
          </span>
          <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="px-4 py-6 space-y-1.5 overflow-y-auto h-[calc(100vh-8rem)]">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#29e1b7]/15 text-[#29e1b7] border-l-2 border-[#29e1b7] pl-3.5"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold text-gray-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto relative">
        {/* Top Header */}
        <header className="h-16 shrink-0 border-b border-[#29e1b7]/5 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 bg-[#020b09]/80 backdrop-blur-md z-10">
          {/* Left search/menu button */}
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white focus:outline-none"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Header path / Search bar */}
            <div className="relative max-w-xs w-full hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search index, transactions..."
                className="w-full bg-white/5 border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-xs text-white focus:outline-none focus:border-[#29e1b7]"
              />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 text-gray-400 hover:text-white rounded-full bg-white/5 border border-white/10 relative transition-all"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#29e1b7] rounded-full" />
              </button>

              {/* Dropdown */}
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 glass-panel rounded-2xl border border-[#29e1b7]/20 p-4 space-y-3 z-30 shadow-2xl">
                    <h4 className="font-syne text-sm font-bold text-white border-b border-white/5 pb-2">
                      Notifications
                    </h4>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {notifications.map((n, idx) => (
                        <div key={idx} className="text-xs space-y-1 border-b border-white/5 pb-2 last:border-0 last:pb-0">
                          <div className="flex justify-between font-semibold text-white">
                            <span>{n.title}</span>
                            <span className="text-[10px] text-gray-500">{n.time}</span>
                          </div>
                          <p className="text-gray-400">{n.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile Avatar */}
            <Link
              href="/dashboard"
              className="w-8 h-8 rounded-full border border-[#29e1b7]/30 flex items-center justify-center bg-white/5 hover:border-[#29e1b7] transition-all overflow-hidden"
            >
              <User className="w-4 h-4 text-[#29e1b7]" />
            </Link>
          </div>
        </header>

        {/* Content Children */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
