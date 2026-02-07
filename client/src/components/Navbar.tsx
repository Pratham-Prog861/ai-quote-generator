"use client";

import { motion } from "framer-motion";
import { Sparkles, History, Info, Mail, Zap } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-white/70 backdrop-blur-xl dark:bg-black/70"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-linear-to-tr from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AuraQuote
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-300">
          <Link
            href="#features"
            className="hover:text-purple-600 transition-colors flex items-center gap-2"
          >
            <Zap className="w-4 h-4" /> Features
          </Link>
          <Link
            href="#how-it-works"
            className="hover:text-purple-600 transition-colors flex items-center gap-2"
          >
            <Info className="w-4 h-4" /> How it Works
          </Link>
          <Link
            href="#history"
            className="hover:text-purple-600 transition-colors flex items-center gap-2"
          >
            <History className="w-4 h-4" /> History
          </Link>
          <Link
            href="#contact"
            className="hover:text-purple-600 transition-colors flex items-center gap-2"
          >
            <Mail className="w-4 h-4" /> Contact
          </Link>
        </div>

        <button className="bg-black dark:bg-white dark:text-black text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity shadow-xl">
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}
