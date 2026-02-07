import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORE_PATH = path.join(__dirname, "..", "..", ".quotes_store.json");

export interface Quote {
  id: string;
  text: string;
  createdAt: string;
  likes: number;
}

export const store = {
  getQuotes(): Quote[] {
    try {
      if (!fs.existsSync(STORE_PATH)) return [];
      const data = fs.readFileSync(STORE_PATH, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      console.error("Store read error:", error);
      return [];
    }
  },

  saveQuotes(quotes: Quote[]) {
    try {
      fs.writeFileSync(
        STORE_PATH,
        JSON.stringify(quotes.slice(0, 50), null, 2),
      );
    } catch (error) {
      console.error("Store write error:", error);
    }
  },

  addQuote(quote: Quote) {
    const quotes = this.getQuotes();
    this.saveQuotes([quote, ...quotes]);
  },

  likeQuote(id: string) {
    const quotes = this.getQuotes();
    const updated = quotes.map((q) =>
      q.id === id ? { ...q, likes: (q.likes || 0) + 1 } : q,
    );
    this.saveQuotes(updated);
  },
};
