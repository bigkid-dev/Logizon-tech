"use client";
import React, { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/DecorativeElements";
import { ArrowLeft, Lock, Mail } from "lucide-react";

export default function PortalLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FBFBFF] via-white to-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#6C5CE7]/10 to-[#FBBF24]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Top Home Link */}
      <Link
        href="/"
        className="absolute top-8 left-8 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#6C5CE7] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8 text-center">
          <BrandLogo className="w-12 h-12 mb-3" />
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-[#1E1B4B]">
            Logizon
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#6C5CE7] font-bold mt-1">
            Enterprise Client &amp; Staff Portal
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-2xl shadow-indigo-100/70">
          <h2 className="text-2xl font-bold text-[#1E1B4B] mb-2">Welcome Back</h2>
          <p className="text-sm text-slate-500 mb-8 leading-relaxed">
            Enter your credentials to access your dashboard and workspace.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = "/portal";
            }}
            className="space-y-5"
          >
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Work Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#FAFBFF] border border-slate-200 text-sm text-[#1E1B4B] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Password
                </label>
                <a href="#" className="text-xs text-[#6C5CE7] hover:underline font-semibold">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#FAFBFF] border border-slate-200 text-sm text-[#1E1B4B] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#6C5CE7] hover:bg-[#5A45E4] text-white font-bold text-sm tracking-wide shadow-lg shadow-indigo-200 transition-all hover:scale-[1.01]"
            >
              Sign In to Workspace
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400">
              Don&apos;t have an enterprise account?{" "}
              <Link href="/contact" className="text-[#6C5CE7] font-semibold hover:underline">
                Contact Sales
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
