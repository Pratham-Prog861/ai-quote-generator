"use client";

import { motion } from "framer-motion";
import { Heart, Quote as QuoteIcon, Share2, Download } from "lucide-react";
import { Quote } from "@/lib/api";

interface QuoteCardProps {
  quote: Quote | null;
  onLike: () => void;
  isLiking: boolean;
}

export default function QuoteCard({ quote, onLike, isLiking }: QuoteCardProps) {
  if (!quote) {
    return (
      <div className="bg-linear-to-br from-purple-500 via-pink-500 to-indigo-500 rounded-[2.5rem] p-12 shadow-2xl min-h-[450px] flex flex-col items-center justify-center text-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mb-6 backdrop-blur-md">
          <QuoteIcon className="text-white w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Ready for Wisdom?
        </h3>
        <p className="text-white/70 max-w-xs">
          Click the button below to generate a unique AI-crafted quote.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ type: "spring", damping: 20 }}
      className="bg-linear-to-br from-purple-600 via-pink-600 to-indigo-600 rounded-[2.5rem] p-12 shadow-[0_32px_64px_-16px_rgba(124,58,237,0.3)] min-h-[450px] flex flex-col justify-between relative overflow-hidden"
    >
      {/* Decorative quotes */}
      <QuoteIcon className="absolute top-10 left-10 w-24 h-24 text-white/10 -rotate-12" />
      <QuoteIcon className="absolute bottom-10 right-10 w-24 h-24 text-white/10 rotate-180 rotate-12" />

      <div className="flex-1 flex items-center justify-center relative z-10">
        <motion.p
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white text-3xl md:text-4xl font-serif italic text-center leading-relaxed font-medium drop-shadow-sm"
        >
          &quot;{quote.text}&quot;
        </motion.p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between mt-12 gap-6 relative z-10">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-white/90 font-medium">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Heart className="w-4 h-4" />
            </div>
            <span>{quote.likes} Likes</span>
          </div>
          <div className="h-4 w-px bg-white/20 hidden sm:block" />
          <span className="text-white/60 text-sm hidden sm:block">
            {new Date(quote.createdAt).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl text-white transition-all">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl text-white transition-all">
            <Download className="w-5 h-5" />
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLike}
            disabled={isLiking}
            className="bg-white text-black px-8 py-3.5 rounded-2xl flex items-center gap-2 font-bold shadow-xl transition-all disabled:opacity-50"
          >
            <Heart
              className={`w-5 h-5 ${isLiking ? "fill-rose-500 text-rose-500" : ""}`}
            />
            <span>{isLiking ? "Liked!" : "Like Now"}</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
