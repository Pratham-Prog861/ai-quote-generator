"use client";

import { motion } from "framer-motion";
import { MousePointer2, Cpu, Eye, Save } from "lucide-react";

const steps = [
  {
    icon: MousePointer2,
    title: "Trigger AI",
    desc: "Hit the generate button to send a request to our neural processing unit.",
    color: "bg-purple-500",
  },
  {
    icon: Cpu,
    title: "Neural Synthesis",
    desc: "Gemini AI analyzes millions of philosophical data points to craft a unique quote.",
    color: "bg-pink-500",
  },
  {
    icon: Eye,
    title: "Visual Rendering",
    desc: "We wrap the wisdom in a stunning, animated card with dynamic gradients.",
    color: "bg-indigo-500",
  },
  {
    icon: Save,
    title: "Instant Storage",
    desc: "The quote is automatically synced to your history via asynchronous events.",
    color: "bg-emerald-500",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4 italic font-serif leading-tight">
            Crafting Wisdom: Behind the Scenes
          </h2>
          <div className="w-24 h-1.5 bg-linear-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 dark:bg-zinc-800 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center text-white shadow-2xl mb-8 relative`}
                >
                  <div className="absolute -inset-2 rounded-full border border-gray-100 dark:border-zinc-800 opacity-50" />
                  <step.icon className="w-10 h-10" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
