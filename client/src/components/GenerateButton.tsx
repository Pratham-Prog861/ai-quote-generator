'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface GenerateButtonProps {
  onClick: () => void;
  isGenerating: boolean;
}

export default function GenerateButton({ onClick, isGenerating }: GenerateButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={isGenerating}
      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
    >
      <Sparkles className={`w-6 h-6 ${isGenerating ? 'animate-spin' : ''}`} />
      {isGenerating ? 'Generating Magic...' : 'Generate New Quote'}
    </motion.button>
  );
}