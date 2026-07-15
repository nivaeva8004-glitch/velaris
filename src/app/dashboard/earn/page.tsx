"use client";

import { useState, useEffect } from "react";
import { Percent, Wallet, Clock, Coins, CheckCircle2, ShieldCheck, ChevronRight } from "lucide-react";

interface StakingPool {
  coin: string;
  name: string;
  apy: number;
  minAmount: number;
  logo: string;
}

interface StakedPosition {
  id: string;
  coin: string;
  amount: number;
  apy: number;
  duration: number;
  accruedRate: number; // USD per second
  dateLocked: string;
}

export default function EarnPage() {
  const [selectedPool, setSelectedPool] = useState<StakingPool>({
    coin: "SOL",
    name: "Solana",
    apy: 0.075,
    minAmount: 1.0,
    logo: "/assets/images/flag/litecoin.webp",
  });
  const [lockAmount, setLockAmount] = useState("");
  const [lockDuration, setLockDuration] = useState(365); // 30, 90, 365
  const [isSuccess, setIsSuccess] = useState(false);

  const pools: StakingPool[] = [
    { coin: "BTC", name: "Bitcoin", apy: 0.038, minAmount: 0.001, logo: "/assets/images/flag/bitcoin.webp" },
    { coin: "ETH", name: "Ethereum", apy: 0.052, minAmount: 0.01, logo: "/assets/images/flag/ethereum.webp" },
    { coin: "SOL", name: "Solana", apy: 0.075, minAmount: 1.0, logo: "/assets/images/flag/litecoin.webp" },
    { coin: "BNB", name: "Binance Coin", apy: 0.061, minAmount: 0.1, logo: "/assets/images/flag/bitcoin.webp" },
  ];

  // Active staked positions
  const [positions, setPositions] = useState<StakedPosition[]>([
    { id: "STK-9041", coin: "ETH", amount: 2.5, apy: 0.052, duration: 365, accruedRate: 0.0000045, dateLocked: "Jul 10, 2026" },
  ]);

  // Live reward balances mapping
  const [liveRewards, setLiveRewards] = useState<Record<string, number>>({
    "STK-9041": 0.452014,
  });

  // Ticking Effect: Increment accrued rewards for all positions every 100ms
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveRewards((prev) => {
        const next = { ...prev };
        positions.forEach((pos) => {
          const prevVal = next[pos.id] || 0;
          // Accrued rate is simulated accrued amount per 100ms
          next[pos.id] = prevVal + pos.accruedRate;
        });
        return next;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [positions]);

  // Place Staking Contract
  const handleStake = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(lockAmount);
    if (isNaN(amt) || amt < selectedPool.minAmount) return;

    // Simulate accrued reward speed based on pool APY
    const rateUsdPerTick = (amt * (selectedPool.coin === "BTC" ? 64250 : selectedPool.coin === "ETH" ? 3450 : 145) * selectedPool.apy) / (365 * 24 * 3600 * 10);

    const newPosition: StakedPosition = {
      id: `STK-${Math.floor(1000 + Math.random() * 9000)}`,
      coin: selectedPool.coin,
      amount: amt,
      apy: selectedPool.apy,
      duration: lockDuration,
      accruedRate: rateUsdPerTick > 0 ? rateUsdPerTick : 0.0000002,
      dateLocked: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
    };

    setPositions([newPosition, ...positions]);
    setLiveRewards((prev) => ({ ...prev, [newPosition.id]: 0.0 }));
    setIsSuccess(true);
    setLockAmount("");

    setTimeout(() => {
      setIsSuccess(false);
    }, 2500);
  };

  // Claim Rewards Handler
  const handleClaim = (posId: string) => {
    setLiveRewards((prev) => ({ ...prev, [posId]: 0.0 }));
    alert(`Staking rewards of $${(liveRewards[posId] || 0.0).toFixed(6)} claimed successfully to your Spot Wallet!`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Page Header */}
      <div>
        <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Staking Earn Vault</h1>
        <p className="text-gray-400 text-xs mt-1">Lock up digital tokens to secure validation nodes and yield daily APY dividends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Staking pools selectors */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
            <h3 className="font-syne text-sm font-bold text-white uppercase tracking-wider">Select Staking Pool</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pools.map((p) => (
                <div
                  key={p.coin}
                  onClick={() => setSelectedPool(p)}
                  className={`glass-panel rounded-2xl p-4 border cursor-pointer flex items-center justify-between transition-all ${
                    selectedPool.coin === p.coin
                      ? "border-[#29e1b7] bg-[#29e1b7]/5"
                      : "border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#29e1b7]/10 border border-[#29e1b7]/25 flex items-center justify-center text-[10px] font-black text-[#29e1b7] select-none shrink-0">
                      {p.coin.substring(0, 2)}
                    </div>
                    <div>
                      <span className="block text-white font-bold text-sm">{p.name}</span>
                      <span className="text-[10px] text-gray-500 font-bold uppercase">{p.coin} Pool</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#29e1b7] font-black font-syne">
                      +{(p.apy * 100).toFixed(1)}% APY
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Locked Staking Position Tracker */}
          <div className="glass-panel rounded-3xl border border-white/5 p-6 space-y-6">
            <h3 className="font-syne text-sm font-bold text-white uppercase tracking-wider">Active Staking Positions</h3>
            {positions.length === 0 ? (
              <div className="text-center py-8 text-gray-500 text-xs font-semibold">No active staking vaults.</div>
            ) : (
              <div className="space-y-4">
                {positions.map((pos) => {
                  const rewardVal = liveRewards[pos.id] || 0.0;
                  return (
                    <div
                      key={pos.id}
                      className="glass-panel rounded-2xl p-4 border border-white/5 flex flex-wrap gap-4 items-center justify-between bg-[#020b09]/40"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 shrink-0">
                          <Coins className="w-5 h-5 text-[#29e1b7]" />
                        </div>
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-white font-bold text-sm">
                              {pos.amount} {pos.coin}
                            </span>
                            <span className="text-[10px] text-[#29e1b7] font-bold">
                              +{(pos.apy * 100).toFixed(1)}% APY
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-500 font-semibold font-mono">
                            ID: {pos.id} | Locked: {pos.dateLocked}
                          </span>
                        </div>
                      </div>

                      {/* Live Counter Yield */}
                      <div className="text-right flex items-center gap-4">
                        <div>
                          <span className="block text-[9px] text-gray-500 uppercase font-bold">Accrued Yield</span>
                          <span className="font-mono text-sm font-bold text-green-400">
                            ${rewardVal.toFixed(6)}
                            <span className="text-[10px] ml-1 text-gray-400 font-bold">USD</span>
                          </span>
                        </div>
                        <button
                          onClick={() => handleClaim(pos.id)}
                          className="px-3.5 py-1.5 bg-[#29e1b7]/10 hover:bg-[#29e1b7] text-[#29e1b7] hover:text-[#020b09] font-bold text-xs rounded-xl transition-all"
                        >
                          Claim
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Lock Assets Form */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6 border border-[#29e1b7]/15 h-full space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-syne text-base font-bold text-white flex items-center gap-2">
                <Percent className="w-5 h-5 text-[#29e1b7]" />
                <span>Lock Asset Vault</span>
              </h3>

              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#29e1b7] mx-auto animate-bounce" />
                  <h4 className="text-white font-bold text-sm">Staking Lock Active!</h4>
                  <p className="text-[10px] text-gray-400">
                    Your tokens are locked in the consensus node. Yield distribution has begun.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleStake} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Selected Asset Pool
                    </label>
                    <div className="p-3.5 bg-[#020b09]/80 border border-white/10 rounded-xl flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#29e1b7]/10 border border-[#29e1b7]/20 flex items-center justify-center text-[10px] font-black text-[#29e1b7] select-none shrink-0">
                        {selectedPool.coin.substring(0, 2)}
                      </div>
                      <span className="text-white font-bold text-sm">{selectedPool.name} Pool</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Amount to Lock
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={lockAmount}
                        onChange={(e) => setLockAmount(e.target.value)}
                        placeholder={`Min ${selectedPool.minAmount}`}
                        className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-[#29e1b7]"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#29e1b7]">
                        {selectedPool.coin}
                      </span>
                    </div>
                  </div>

                  {/* Locking terms durations */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Locking Duration
                    </label>
                    <div className="flex bg-[#020b09]/80 rounded-xl p-1 border border-white/5">
                      {[
                        { label: "30 Days", val: 30 },
                        { label: "90 Days", val: 90 },
                        { label: "365 Days", val: 365 },
                      ].map((term) => (
                        <button
                          key={term.val}
                          type="button"
                          onClick={() => setLockDuration(term.val)}
                          className={`flex-1 text-center py-2.5 font-bold text-xs rounded-lg transition-all ${
                            lockDuration === term.val
                              ? "bg-[#29e1b7]/15 text-[#29e1b7]"
                              : "text-gray-400 hover:text-white"
                          }`}
                        >
                          {term.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {lockAmount && Number(lockAmount) > 0 && (
                    <div className="glass-panel rounded-2xl p-4 border border-white/5 text-xs text-gray-400 space-y-2">
                      <div className="flex justify-between">
                        <span>APY:</span>
                        <span className="font-bold text-[#29e1b7]">{(selectedPool.apy * 100).toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between border-t border-white/5 pt-2 font-bold text-white text-sm">
                        <span>Est. Annual Return:</span>
                        <span className="text-[#29e1b7]">
                          {(Number(lockAmount) * selectedPool.apy).toFixed(4)} {selectedPool.coin}
                        </span>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-xs transition-colors shadow-lg shadow-[#29e1b7]/10"
                  >
                    Confirm & Lock Assets
                  </button>
                </form>
              )}
            </div>

            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-[10px] text-gray-500 leading-normal flex items-start gap-2 pt-4">
              <ShieldCheck className="w-4 h-4 text-[#29e1b7] shrink-0" />
              <span>
                Locked stakes cannot be released prior to term completion. Staking rewards accumulate continuously on-chain.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
