"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Smartphone,
  Heart,
  Share2,
  Palette,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safe Content",
    desc: "AI filters ensure every quote is uplifting and appropriate.",
  },
  {
    icon: Smartphone,
    title: "Optimized Mobile",
    desc: "Designed for a seamless experience across all devices.",
  },
  {
    icon: Heart,
    title: "Like & Save",
    desc: "Build your personal library of wisdom with a single click.",
  },
  {
    icon: Share2,
    title: "Instant Sharing",
    desc: "Export quotes as beautiful images ready for social media.",
  },
  {
    icon: Palette,
    title: "Custom Themes",
    desc: "Quotes adapt their background based on the mood and sentiment.",
  },
  {
    icon: Clock,
    title: "History Sync",
    desc: "Access your generation history anytime with local persistence.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Powerful Features for Deep Thinkers
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Our platform combines cutting-edge AI with user-centric design to
            create the ultimate inspiration hub.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 hover:shadow-xl transition-shadow group"
            >
              <div className="w-14 h-14 bg-linear-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
