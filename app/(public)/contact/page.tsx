"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { PurpleSquiggle, YellowSquiggle } from "@/components/ui/DecorativeElements";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Background Squiggles */}
      <div className="absolute top-20 left-10 pointer-events-none">
        <PurpleSquiggle className="w-20 h-10 opacity-70" />
      </div>
      <div className="absolute top-24 right-10 pointer-events-none">
        <YellowSquiggle className="w-20 h-10 opacity-70" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-amber-500 font-bold text-xs uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#1E1B4B] tracking-tight leading-tight mb-4">
            Let&apos;s Build Something <span className="brush-highlight">Together</span>
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Whether you want to partner, invest, deploy an enterprise solution, or just say hello — we would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#FAFBFF] rounded-3xl p-8 border border-slate-100 shadow-sm space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#6C5CE7] flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    General Inquiries
                  </p>
                  <p className="text-base font-bold text-[#1E1B4B]">hello@logizon.tech</p>
                  <p className="text-xs text-slate-500 mt-0.5">We reply within 24 hours.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#6C5CE7] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Enterprise Sales
                  </p>
                  <p className="text-base font-bold text-[#1E1B4B]">+234 (0) 800-LOGIZON</p>
                  <p className="text-xs text-slate-500 mt-0.5">Mon - Fri from 9am to 6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#6C5CE7] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Headquarters
                  </p>
                  <p className="text-base font-bold text-[#1E1B4B]">Silicon Valley &amp; West Africa</p>
                  <p className="text-xs text-slate-500 mt-0.5">Ibadan, Oyo State, Nigeria</p>
                </div>
              </div>
            </div>

            {/* Quick Stat Pill */}
            <div className="bg-gradient-to-r from-[#6C5CE7] to-[#5A45E4] rounded-3xl p-6 text-white shadow-xl shadow-indigo-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200 mb-1">
                Fast Turnaround
              </p>
              <h4 className="text-xl font-bold mb-2">Dedicated Customer Success</h4>
              <p className="text-xs text-indigo-100 leading-relaxed">
                Our support architects are available around the clock to guide your deployment.
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl shadow-slate-100">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#10B981]/20 text-[#10B981] mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#1E1B4B] mb-2">Message Sent!</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  Thank you for reaching out. A Logizon representative will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAFBFF] border border-slate-200 text-sm text-[#1E1B4B] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Doe"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAFBFF] border border-slate-200 text-sm text-[#1E1B4B] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAFBFF] border border-slate-200 text-sm text-[#1E1B4B] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAFBFF] border border-slate-200 text-sm text-[#1E1B4B] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your project or inquiry..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAFBFF] border border-slate-200 text-sm text-[#1E1B4B] focus:outline-none focus:border-[#6C5CE7] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#6C5CE7] hover:bg-[#5A45E4] text-white font-bold text-sm tracking-wide shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}