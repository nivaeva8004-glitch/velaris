"use client";

import { useState } from "react";
import CustomSelect from "@/components/CustomSelect";
import { Send, LifeBuoy, Plus, MessageSquare, ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";

export default function SupportDesk() {
  const [activeTab, setActiveTab] = useState<"tickets" | "new" | "chat">("tickets");
  const [chatInput, setChatInput] = useState("");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMsg, setTicketMsg] = useState("");
  const [ticketPriority, setTicketPriority] = useState("Medium");
  const [isSuccess, setIsSuccess] = useState(false);

  const [tickets, setTickets] = useState([
    { id: "TK-7890", subject: "Deposit clearance issue", date: "Jul 14, 2026", status: "Open", priority: "High" },
    { id: "TK-4512", subject: "2FA authentication key reset", date: "Jun 30, 2026", status: "Resolved", priority: "Medium" },
  ]);

  const [chatMessages, setChatMessages] = useState([
    { sender: "agent", text: "Hello! Thank you for contacting Velaris. How can I help you today?", time: "02:15 PM" },
  ]);

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsgs = [...chatMessages, { sender: "user", text: chatInput, time: "Just now" }];
    setChatMessages(newMsgs);
    setChatInput("");

    // Simulated agent reply
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: "agent",
          text: "I've logged your request. An expert advisor is reviewing your query. Please stay online.",
          time: "Just now",
        },
      ]);
    }, 1500);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMsg) return;

    const newTicket = {
      id: `TK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: ticketSubject,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      status: "Open",
      priority: ticketPriority,
    };

    setTickets([newTicket, ...tickets]);
    setIsSuccess(true);
    setTicketSubject("");
    setTicketMsg("");

    setTimeout(() => {
      setIsSuccess(false);
      setActiveTab("tickets");
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">Support Helpdesk</h1>
          <p className="text-gray-400 text-xs mt-1">Get support, view active tickets, or start live chat conversations.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("tickets")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "tickets"
                ? "bg-[#29e1b7] text-[#020b09]"
                : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            <LifeBuoy className="w-3.5 h-3.5" />
            <span>My Tickets</span>
          </button>
          <button
            onClick={() => setActiveTab("chat")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "chat"
                ? "bg-[#29e1b7] text-[#020b09]"
                : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Live Chat</span>
          </button>
          <button
            onClick={() => setActiveTab("new")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "new"
                ? "bg-[#29e1b7] text-[#020b09]"
                : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Ticket</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="glass-panel rounded-3xl border border-white/5 p-6 min-h-[400px] flex flex-col">
        {/* Ticket List View */}
        {activeTab === "tickets" && (
          <div className="space-y-6 flex-1">
            <h3 className="font-syne text-lg font-bold text-white mb-4">Your Open Support Tickets</h3>
            {tickets.length === 0 ? (
              <div className="py-12 text-center text-gray-400 text-sm">
                No active tickets found. Click &quot;Create Ticket&quot; to log a request.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-400">
                  <thead>
                    <tr className="border-b border-white/5 text-xs text-gray-500 font-semibold uppercase tracking-wider">
                      <th className="pb-3">Ticket ID</th>
                      <th className="pb-3">Subject</th>
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Priority</th>
                      <th className="pb-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {tickets.map((t) => (
                      <tr key={t.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 text-xs font-mono text-[#29e1b7]">{t.id}</td>
                        <td className="py-4 text-white font-bold text-xs">{t.subject}</td>
                        <td className="py-4 text-xs">{t.date}</td>
                        <td className="py-4">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                              t.priority === "High"
                                ? "bg-red-500/10 text-red-400"
                                : "bg-blue-500/10 text-blue-400"
                            }`}
                          >
                            {t.priority}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <span
                            className={`inline-block px-2 py-1 rounded-full text-[10px] font-bold ${
                              t.status === "Open"
                                ? "bg-green-500/15 text-green-400 border border-green-500/20"
                                : "bg-gray-500/15 text-gray-400 border border-gray-500/20"
                            }`}
                          >
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Create Ticket View */}
        {activeTab === "new" && (
          <div className="space-y-6 flex-1 justify-center">
            {isSuccess ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white font-syne">Ticket Submitted!</h3>
                <p className="text-gray-400 text-xs">
                  We have received your ticket request. Support representatives will reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCreateTicket} className="space-y-4 max-w-xl mx-auto">
                <h3 className="font-syne text-lg font-bold text-white">Log a Support Inquiry</h3>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="Brief summary of the issue..."
                    className="w-full h-[50px] bg-[#020b09]/60 border border-white/10 rounded-xl px-4 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Priority Level
                    </label>
                    <CustomSelect
                      value={ticketPriority}
                      onChange={(val) => setTicketPriority(val)}
                      options={[
                        { value: "Low", label: "Low" },
                        { value: "Medium", label: "Medium" },
                        { value: "High", label: "High" },
                      ]}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                    Description Details
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={ticketMsg}
                    onChange={(e) => setTicketMsg(e.target.value)}
                    placeholder="Describe transaction references, dates, and what assistance is needed..."
                    className="w-full bg-[#020b09]/60 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#29e1b7]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm transition-colors shadow-lg"
                >
                  Create Support Ticket
                </button>
              </form>
            )}
          </div>
        )}

        {/* Live Chat View */}
        {activeTab === "chat" && (
          <div className="flex flex-col flex-1 h-[400px]">
            {/* Scrollable messages area */}
            <div className="flex-1 overflow-y-auto space-y-4 p-4 border border-white/5 rounded-2xl bg-white/[0.01] mb-4">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col max-w-[70%] space-y-1 ${
                    msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  }`}
                >
                  <div
                    className={`px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#29e1b7] text-[#020b09] font-semibold rounded-tr-none"
                        : "bg-white/5 border border-white/10 text-white rounded-tl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-gray-500 px-1">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Input form */}
            <form onSubmit={handleChatSend} className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your support message..."
                className="flex-1 bg-[#020b09]/60 border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-[#29e1b7]"
              />
              <button
                type="submit"
                className="px-4 py-3 bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl transition-colors shadow-md flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
