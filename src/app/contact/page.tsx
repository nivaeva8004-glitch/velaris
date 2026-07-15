"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Headset, PhoneCall, MapPin, Mail, Send } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <>
      <Navbar />

      {/* Background Meshes */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#29e1b7] bg-mesh-glow" />
      <div className="absolute top-[40%] right-[-100px] w-[600px] h-[600px] bg-[#10b981] bg-mesh-glow" style={{ animationDelay: "2s" }} />

      {/* Header section */}
      <section className="relative pt-36 pb-16 text-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3">
          <span className="text-[#29e1b7] text-xs font-black tracking-widest uppercase bg-[#29e1b7]/10 border border-[#29e1b7]/20 px-3.5 py-1.5 rounded-full inline-block">
            Support Desk
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight font-syne">
            Get In <span className="bg-gradient-to-r from-[#29e1b7] to-[#10b981] bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            Have a question or need technical support? Drop us a line and our expert engineers will respond shortly.
          </p>
        </div>
      </section>

      {/* Contact Form & Support Card */}
      <section className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-3xl p-8 border border-[#29e1b7]/15 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#29e1b7]/5 blur-2xl rounded-full pointer-events-none" />
                
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 font-syne">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Enter Name..."
                          className="w-full h-[50px] bg-[#020b09]/80 border border-white/10 rounded-xl px-4 text-white text-sm focus:outline-none focus:border-[#29e1b7] focus:ring-1 focus:ring-[#29e1b7]/30 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Enter Email..."
                          className="w-full h-[50px] bg-[#020b09]/80 border border-white/10 rounded-xl px-4 text-white text-sm focus:outline-none focus:border-[#29e1b7] focus:ring-1 focus:ring-[#29e1b7]/30 transition-all duration-300"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Write Here..."
                        className="w-full bg-[#020b09]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#29e1b7] focus:ring-1 focus:ring-[#29e1b7]/30 transition-all duration-300"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full h-[50px] bg-[#29e1b7] hover:bg-[#1cd4aa] text-[#020b09] font-bold rounded-xl text-center text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-[#29e1b7]/10 hover:shadow-[#29e1b7]/20 active:scale-[0.98] cursor-pointer"
                    >
                      {submitted ? "Message Sent!" : "Send Message"}
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Support System Card */}
            <div className="lg:col-span-5">
              <div className="glass-panel rounded-3xl p-8 border border-[#29e1b7]/15 text-center space-y-6 flex flex-col justify-center items-center h-full relative overflow-hidden shadow-2xl">
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#10b981]/5 blur-2xl rounded-full pointer-events-none" />
                
                <div className="w-16 h-16 rounded-full bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 shadow-[0_0_20px_rgba(41,225,183,0.1)] animate-pulse">
                  <Headset className="w-8 h-8 text-[#29e1b7]" />
                </div>
                <div className="space-y-2 max-w-sm">
                  <h3 className="text-white font-bold text-xl font-syne">24/7 Live Support</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Have questions about transactions, balances, or exchanges? Our dedicated customer care associates are online around the clock to support you.
                  </p>
                </div>
                <div className="pt-4">
                  <Link
                    href="/dashboard/support"
                    className="px-8 py-3 bg-[#29e1b7]/10 hover:bg-[#29e1b7] border border-[#29e1b7]/30 hover:border-transparent rounded-full text-sm font-semibold text-[#29e1b7] hover:text-[#020b09] shadow-lg shadow-[#29e1b7]/5 hover:shadow-[#29e1b7]/15 transition-all duration-300 inline-block"
                  >
                    Open Support Ticket
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info & Map Section */}
      <section className="py-20 bg-[#010907]/30 border-t border-[#29e1b7]/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Map */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-[#29e1b7]/15 shadow-[0_0_35px_rgba(41,225,183,0.12)] h-[350px] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3070.1899657893728!2d90.42380431666383!3d23.779746865573756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7499f257eab%3A0xe6b4b9eacea70f4a!2sManama+Tower!5e0!3m2!1sen!2sbd!4v1561542597668!5m2!1sen!2sbd"
                  className="w-full h-full border-0 grayscale invert opacity-75 contrast-125"
                  allowFullScreen
                  loading="lazy"
                />
                <div className="absolute inset-0 border border-white/5 pointer-events-none rounded-3xl" />
              </div>
            </div>

            {/* Info Cards */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white font-syne">Contact Information</h3>
                <p className="text-gray-400 text-sm">
                  Reach out using any of our details or visit our local service desk.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: PhoneCall, label: "Phone Number", val: "+1 (123) 456-7890" },
                  { icon: MapPin, label: "Address", val: "Manama Tower, Kitaniya Road, USA" },
                  { icon: Mail, label: "Gmail", val: "support@velaris.net" },
                ].map((info, idx) => (
                  <div key={idx} className="glass-panel glass-panel-hover rounded-2xl p-4 flex items-center gap-4 border border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-[#29e1b7]/10 flex items-center justify-center border border-[#29e1b7]/20 flex-shrink-0 shadow-[0_0_15px_rgba(41,225,183,0.1)]">
                      <info.icon className="w-5 h-5 text-[#29e1b7]" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                        {info.label}
                      </span>
                      <span className="text-white text-sm font-semibold">{info.val}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
