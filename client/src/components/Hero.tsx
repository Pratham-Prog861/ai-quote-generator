"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, BrainCircuit, Globe, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-6 text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-sm font-semibold mb-6 border border-purple-100 dark:border-purple-800">
            <Sparkles className="w-4 h-4" /> Next-Gen AI Quote Engine
          </span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-tight">
            Elevate Your Spirit with <br />
            <span className="bg-linear-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
              Infinite Wisdom
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience the fusion of deep digital neural networks and timeless
            human inspiration. Generate profound wisdom in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() =>
                document
                  .getElementById("generator")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-4 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/20 hover:scale-105 transition-all flex items-center gap-2 group"
            >
              Start Generating{" "}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white dark:border-black bg-gray-200"
                  />
                ))}
              </div>
              Joined by 10k+ thinkers
            </div>
          </div>
        </motion.div>

        {/* Feature badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <div className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 border border-white/20 backdrop-blur-sm text-left">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-4 text-purple-600">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Neural Generation</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Powered by Gemini 1.5 Flash for unique, contextually aware wisdom.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 border border-white/20 backdrop-blur-sm text-left">
            <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mb-4 text-pink-600">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Collective Insight</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Every generated quote is part of a growing digital library of
              inspiration.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 border border-white/20 backdrop-blur-sm text-left">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-4 text-indigo-600">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Instant Flow</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Ultra-low latency generation with asynchronous state
              synchronization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
