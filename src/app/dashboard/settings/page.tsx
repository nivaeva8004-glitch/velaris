"use client";

import { useState } from "react";
import { Shield, Key, FileText, CheckCircle, Upload, Eye, EyeOff, Plus, Trash2, ShieldAlert } from "lucide-react";

interface ApiKeyRow {
  name: string;
  key: string;
  created: string;
  status: string;
  read: boolean;
  trade: boolean;
  withdraw: boolean;
}

export default function SettingsPage() {
  // KYC states
  const [kycLevel, setKycLevel] = useState<"Basic" | "Standard" | "VIP">("Basic");
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "pending">("idle");
  const [kycFile, setKycFile] = useState<string>("");

  // 2FA states
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [show2faModal, setShow2faModal] = useState(false);
  const [backupKey, setBackupKey] = useState("K7Y2 TR89 H8A1 9P0A");
  const [authCode, setAuthCode] = useState("");

  // API Key states
  const [apiKeys, setApiKeys] = useState<ApiKeyRow[]>([
    { name: "TradingBot_01", key: "ak_live_7a9f...3d2e", created: "Jul 10, 2026", status: "Active", read: true, trade: true, withdraw: false },
  ]);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newPerms, setNewPerms] = useState({ read: true, trade: false, withdraw: false });
  const [createdKeyPair, setCreatedKeyPair] = useState<{ client: string; secret: string } | null>(null);

  // KYC Upload Handler
  const handleKycUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setKycFile(e.target.files[0].name);
    setUploadStatus("uploading");
    setTimeout(() => {
      setUploadStatus("pending");
    }, 2000);
  };

  // 2FA Toggle Confirm
  const handleConfirm2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (authCode.length < 6) return;
    setIs2FAEnabled(true);
    setShow2faModal(false);
    setAuthCode("");
  };

  // API Key Create Handler
  const handleCreateApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const mockClient = `ak_live_${Math.random().toString(36).substring(2, 8)}${Math.random().toString(36).substring(2, 8)}`;
    const mockSecret = `sec_live_${Math.random().toString(36).substring(2, 10)}${Math.random().toString(36).substring(2, 10)}`;

    const newKeyRow: ApiKeyRow = {
      name: newKeyName,
      key: `${mockClient.substring(0, 7)}...${mockClient.substring(mockClient.length - 4)}`,
      created: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      status: "Active",
      read: newPerms.read,
      trade: newPerms.trade,
      withdraw: newPerms.withdraw,
    };

    setApiKeys([...apiKeys, newKeyRow]);
    setCreatedKeyPair({ client: mockClient, secret: mockSecret });
    setNewKeyName("");
    setNewPerms({ read: true, trade: false, withdraw: false });
  };

  const deleteApiKey = (idx: number) => {
    setApiKeys(apiKeys.filter((_, i) => i !== idx));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Page Header */}
      <div>
        <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Security & API Settings</h1>
        <p className="text-gray-400 text-xs mt-1">Configure identity limits, multi-factor keys, and developer API configurations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side Settings Cards */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: Identity KYC Verification */}
          <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-6">
            <h3 className="font-syne text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#29e1b7]" />
              <span>Identity Verification (KYC)</span>
            </h3>

            {/* Current Status Tracker */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 glass-panel rounded-2xl border border-[#29e1b7]/20 bg-[#29e1b7]/5">
                <span className="block text-[9px] text-gray-500 font-bold uppercase">Basic Tier</span>
                <span className="block text-xs font-extrabold text-white mt-1">Verified</span>
                <span className="block text-[9px] text-green-400 font-bold mt-1">Limit: $1K/day</span>
              </div>
              <div
                className={`p-3 glass-panel rounded-2xl border ${
                  uploadStatus === "pending"
                    ? "border-yellow-500/20 bg-yellow-500/5 text-yellow-400"
                    : "border-white/5 text-gray-400"
                }`}
              >
                <span className="block text-[9px] text-gray-500 font-bold uppercase">Standard Tier</span>
                <span className="block text-xs font-extrabold mt-1">
                  {uploadStatus === "pending" ? "Pending Approval" : "Unverified"}
                </span>
                <span className="block text-[9px] font-bold mt-1">Limit: $50K/day</span>
              </div>
              <div className="p-3 glass-panel rounded-2xl border border-white/5 text-gray-400">
                <span className="block text-[9px] text-gray-500 font-bold uppercase">VIP Tier</span>
                <span className="block text-xs font-extrabold mt-1">Unverified</span>
                <span className="block text-[9px] font-bold mt-1">Limit: Unlimited</span>
              </div>
            </div>

            {/* File Dropzone */}
            {uploadStatus === "idle" && (
              <div className="border border-dashed border-white/10 hover:border-[#29e1b7]/30 rounded-2xl p-6 transition-all text-center relative cursor-pointer">
                <input
                  type="file"
                  onChange={handleKycUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="w-8 h-8 text-[#29e1b7] mx-auto mb-3" />
                <h4 className="text-white font-bold text-sm">Upload Identity Verification</h4>
                <p className="text-gray-500 text-xs mt-1">Select PNG or PDF scans of Driver License or Passport.</p>
              </div>
            )}

            {uploadStatus === "uploading" && (
              <div className="p-8 text-center glass-panel rounded-2xl border border-white/5 space-y-3">
                <div className="animate-spin w-8 h-8 border-2 border-t-transparent border-[#29e1b7] rounded-full mx-auto" />
                <p className="text-xs text-gray-400">Uploading {kycFile} to secure vaults...</p>
              </div>
            )}

            {uploadStatus === "pending" && (
              <div className="p-6 text-center glass-panel rounded-2xl border border-yellow-500/20 bg-yellow-500/5 space-y-3">
                <ShieldAlert className="w-8 h-8 text-yellow-400 mx-auto" />
                <h4 className="text-yellow-400 font-bold text-sm">Document Under Audit</h4>
                <p className="text-xs text-gray-400">
                  {kycFile} is being audited by our verification specialists. Approval clears within 24 hours.
                </p>
              </div>
            )}
          </div>

          {/* Card 2: 2FA Authentication Toggle */}
          <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-6">
            <h3 className="font-syne text-base font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#29e1b7]" />
              <span>Two-Factor Authentication (2FA)</span>
            </h3>

            <div className="flex justify-between items-center bg-[#020b09]/40 border border-white/5 rounded-2xl p-4">
              <div>
                <h4 className="text-white font-bold text-sm">Authenticator verification</h4>
                <p className="text-gray-500 text-xs mt-0.5">
                  Protect trades and withdrawals by requiring temporary security codes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => (is2FAEnabled ? setIs2FAEnabled(false) : setShow2faModal(true))}
                className={`w-12 h-6 rounded-full p-1 transition-all ${
                  is2FAEnabled ? "bg-[#29e1b7]" : "bg-white/10"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-[#020b09] transition-transform ${
                    is2FAEnabled ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side Settings: API Key Manager */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6 border border-[#29e1b7]/15 h-full space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-syne text-base font-bold text-white flex items-center gap-2">
                <Key className="w-5 h-5 text-[#29e1b7]" />
                <span>Developer API Access</span>
              </h3>
              <button
                onClick={() => {
                  setCreatedKeyPair(null);
                  setShowApiKeyModal(true);
                }}
                className="p-1.5 bg-[#29e1b7]/10 hover:bg-[#29e1b7] text-[#29e1b7] hover:text-[#020b09] rounded-lg transition-all"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed">
              Generate custom endpoints with distinct scopes to build programmatic trading scripts or connect index trackers.
            </p>

            {/* API Keys List */}
            {apiKeys.length === 0 ? (
              <div className="text-center py-8 text-gray-500 text-xs font-semibold">No active API keys.</div>
            ) : (
              <div className="space-y-3">
                {apiKeys.map((k, idx) => (
                  <div key={idx} className="glass-panel rounded-2xl p-4 border border-white/5 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-bold text-xs">{k.name}</span>
                      <button
                        onClick={() => deleteApiKey(idx)}
                        className="text-gray-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>{k.key}</span>
                      <span>{k.created}</span>
                    </div>
                    <div className="flex gap-2 pt-1 border-t border-white/5">
                      {["Read", "Trade", "Withdraw"].map((scope, sIdx) => {
                        const hasScope = scope === "Read" ? k.read : scope === "Trade" ? k.trade : k.withdraw;
                        return (
                          <span
                            key={sIdx}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                              hasScope ? "bg-[#29e1b7]/15 text-[#29e1b7]" : "bg-white/5 text-gray-600"
                            }`}
                          >
                            {scope}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2FA SETUP MODAL */}
      {show2faModal && (
        <div className="fixed inset-0 bg-[#020b09]/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-panel rounded-3xl border border-[#29e1b7]/20 max-w-sm w-full p-6 space-y-6">
            <h4 className="font-syne text-lg font-bold text-white border-b border-white/5 pb-3">
              Configure Authenticator 2FA
            </h4>

            {/* QR Mock */}
            <div className="flex justify-center p-4 bg-white/5 border border-white/10 rounded-2xl w-40 h-40 mx-auto">
              {/* Basic SVG outline mockup for QR */}
              <svg className="w-full h-full text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
            </div>

            <div className="space-y-1.5 text-center text-xs">
              <span className="block text-gray-500 uppercase font-bold">Manual Backup Seed</span>
              <span className="block font-mono font-bold text-[#29e1b7]">{backupKey}</span>
            </div>

            <form onSubmit={handleConfirm2FA} className="space-y-4">
              <div>
                <label className="block text-[10px] font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                  Verification Code
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={authCode}
                  onChange={(e) => setAuthCode(e.target.value)}
                  placeholder="Enter 6-digit Code"
                  className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-center font-bold tracking-widest text-white text-sm focus:outline-none focus:border-[#29e1b7]"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShow2faModal(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-gray-400 hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#29e1b7] hover:bg-[#1cd4aa] rounded-xl text-xs font-bold text-[#020b09] transition-all"
                >
                  Verify & Activate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* API KEY CREATION MODAL */}
      {showApiKeyModal && (
        <div className="fixed inset-0 bg-[#020b09]/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-panel rounded-3xl border border-[#29e1b7]/20 max-w-sm w-full p-6 space-y-6">
            <h4 className="font-syne text-lg font-bold text-white border-b border-white/5 pb-3">
              Generate New API Key
            </h4>

            {createdKeyPair ? (
              <div className="space-y-4">
                <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <span className="text-xs font-bold">API Key generated successfully!</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="block text-[10px] text-gray-500 uppercase font-bold">Client API Key</span>
                    <input
                      type="text"
                      readOnly
                      value={createdKeyPair.client}
                      className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-3 py-2 mt-1 text-white font-mono text-[10px] focus:outline-none"
                    />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 uppercase font-bold text-yellow-400">
                      Secret Key (Read Warning!)
                    </span>
                    <p className="text-[9px] text-yellow-500/80 mb-1 leading-normal">
                      Copy this secret immediately. It will not be shown again for security reasons.
                    </p>
                    <input
                      type="text"
                      readOnly
                      value={createdKeyPair.secret}
                      className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-[10px] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setShowApiKeyModal(false)}
                  className="w-full py-3 bg-[#29e1b7] hover:bg-[#1cd4aa] rounded-xl text-xs font-bold text-[#020b09] transition-all"
                >
                  I have copied the keys
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateApiKey} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                    API Key Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    placeholder="Ex: TradingBot_02"
                    className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-[#29e1b7]"
                  />
                </div>

                {/* Scope selection */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
                    Permissions Scopes
                  </label>
                  <div className="space-y-1.5 text-xs text-gray-300">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newPerms.read}
                        onChange={(e) => setNewPerms({ ...newPerms, read: e.target.checked })}
                        className="accent-[#29e1b7]"
                      />
                      <span>Read (Queries balance and orders)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newPerms.trade}
                        onChange={(e) => setNewPerms({ ...newPerms, trade: e.target.checked })}
                        className="accent-[#29e1b7]"
                      />
                      <span>Trade (Create/cancel spot orders)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-red-400">
                      <input
                        type="checkbox"
                        checked={newPerms.withdraw}
                        onChange={(e) => setNewPerms({ ...newPerms, withdraw: e.target.checked })}
                        className="accent-red-400"
                      />
                      <span>Withdraw (Authorize payouts - Warning!)</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowApiKeyModal(false)}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-gray-400 hover:text-white transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#29e1b7] hover:bg-[#1cd4aa] rounded-xl text-xs font-bold text-[#020b09] transition-all"
                  >
                    Generate Keys
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
