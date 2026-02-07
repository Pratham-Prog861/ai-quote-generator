"use client";

import { useState, useEffect, useCallback } from "react";
import { api, Quote } from "@/lib/api";
import QuoteCard from "@/components/QuoteCard";
import GenerateButton from "@/components/GenerateButton";
import QuoteHistory from "@/components/QuoteHistory";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  const fetchQuotes = useCallback(async () => {
    try {
      const data = await api.getQuotes();
      setQuotes(data.quotes);
      if (data.quotes.length > 0 && !currentQuote) {
        setCurrentQuote(data.quotes[0]);
      }
    } catch (error) {
      console.error("Error fetching quotes:", error);
    }
  }, [currentQuote]);

  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const newQuote = await api.generateQuote();
      setCurrentQuote(newQuote);
      setQuotes((prev) => [newQuote, ...prev]);
    } catch (error) {
      console.error("Error generating quote:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLike = async () => {
    if (!currentQuote) return;
    setIsLiking(true);
    try {
      await api.likeQuote(currentQuote.id);
      const updatedQuote = { ...currentQuote, likes: currentQuote.likes + 1 };
      setCurrentQuote(updatedQuote);
      setQuotes((prev) =>
        prev.map((q) => (q.id === currentQuote.id ? updatedQuote : q)),
      );
    } catch (error) {
      console.error("Error liking quote:", error);
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black selection:bg-purple-100 dark:selection:bg-purple-900/40">
      <Navbar />

      <main>
        <Hero />

        {/* Generator Section */}
        <section id="generator" className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Experience the Wisdom</h2>
              <p className="text-gray-500">
                Tap into the collective intelligence of Aura AI.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-2 space-y-8">
                <AnimatePresence mode="wait">
                  <QuoteCard
                    key={currentQuote?.id || "empty"}
                    quote={currentQuote}
                    onLike={handleLike}
                    isLiking={isLiking}
                  />
                </AnimatePresence>

                <div className="flex flex-col items-center gap-4">
                  <GenerateButton
                    onClick={handleGenerate}
                    isGenerating={isGenerating}
                  />
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">
                    Takes approx. 1.2s to materialize
                  </p>
                </div>
              </div>

              <div className="lg:col-span-1 h-[600px]">
                <QuoteHistory quotes={quotes} onSelectQuote={setCurrentQuote} />
              </div>
            </div>
          </div>

          {/* Background Decorative Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-30 dark:opacity-10 pointer-events-none">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-from)_0%,transparent_70%)] from-purple-100 to-transparent dark:from-purple-900/20" />
          </div>
        </section>

        <Features />
        <HowItWorks />

        {/* Categories / Showcase Section */}
        <section className="py-24 bg-black text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
              <div className="max-w-xl text-left">
                <h2 className="text-5xl font-bold mb-6">
                  Explore the Neural <br />{" "}
                  <span className="text-purple-500">Subconscious</span>
                </h2>
                <p className="text-gray-400">
                  Our AI doesn&apos;t just generate text; it explores the
                  intersections of philosophy, science, and human emotion.
                </p>
              </div>
              <button className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors">
                Explore Library
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Motivational",
                "Philosophical",
                "Deep",
                "Modern",
                "Classic",
                "Scientific",
                "Spiritual",
                "Digital",
              ].map((cat) => (
                <div
                  key={cat}
                  className="group cursor-pointer relative aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 p-8 flex flex-col justify-end"
                >
                  <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />
                  <div className="relative z-10">
                    <h4 className="font-bold text-lg group-hover:text-purple-400 transition-colors">
                      {cat}
                    </h4>
                    <p className="text-xs text-gray-500">1.2k+ quotes</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
