"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Quote } from "@/lib/api";

interface QuoteHistoryProps {
  quotes: Quote[];
  onSelectQuote: (quote: Quote) => void;
}

export default function QuoteHistory({
  quotes,
  onSelectQuote,
}: QuoteHistoryProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 h-full overflow-hidden flex flex-col">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Quote History</h2>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {quotes.length === 0 ? (
          <p className="text-gray-400 text-center py-8">
            No quotes yet. Generate one!
          </p>
        ) : (
          quotes.map((quote, index) => (
            <motion.div
              key={quote.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSelectQuote(quote)}
              className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 cursor-pointer transition-colors border border-gray-200 hover:border-purple-300"
            >
              <p className="text-gray-700 text-sm line-clamp-2 mb-2">
                &quot;{quote.text}&quot;
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{new Date(quote.createdAt).toLocaleDateString()}</span>
                <div className="flex items-center gap-1">
                  <Heart className="w-3 h-3" />
                  <span>{quote.likes}</span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
