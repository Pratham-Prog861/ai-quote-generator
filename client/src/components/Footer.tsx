import { Github, Twitter, Linkedin, Heart, Sparkles, Send } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-zinc-950 pt-24 pb-12 border-t border-gray-100 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 bg-linear-to-tr from-purple-600 to-pink-600 rounded-lg flex items-center justify-center shadow-lg">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                AuraQuote
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Empowering the world with AI-generated wisdom. Transform your
              thoughts and spark inspiration with a single click.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-gray-100 dark:border-zinc-800 hover:border-purple-500 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-gray-100 dark:border-zinc-800 hover:border-purple-500 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-gray-100 dark:border-zinc-800 hover:border-purple-500 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <Link
                  href="#"
                  className="hover:text-purple-600 transition-colors"
                >
                  Generator
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-purple-600 transition-colors"
                >
                  History Sync
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-purple-600 transition-colors"
                >
                  Mobile App
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-purple-600 transition-colors"
                >
                  API Access
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <Link
                  href="#"
                  className="hover:text-purple-600 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-purple-600 transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-purple-600 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-purple-600 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6">
              Get weekly wisdom delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email"
                className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm w-full focus:outline-none focus:border-purple-500 transition-colors"
              />
              <button className="bg-purple-600 text-white p-2.5 rounded-xl hover:bg-purple-700 transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 dark:border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            © 2026 AuraQuote. Made with{" "}
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> by
            Deepmind AI.
          </p>
          <div className="flex gap-8 text-xs font-semibold uppercase tracking-widest text-gray-400">
            <span>Server: Motia.dev</span>
            <span>LLM: Gemini 1.5</span>
            <span>Stack: Next.js + TS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
