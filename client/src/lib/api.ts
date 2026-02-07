const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface Quote {
  id: string;
  text: string;
  createdAt: string;
  likes: number;
}

export const api = {
  async generateQuote(): Promise<Quote> {
    const response = await fetch(`${API_URL}/quotes/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!response.ok) throw new Error('Failed to generate quote');
    return response.json();
  },

  async getQuotes(): Promise<{ quotes: Quote[]; total: number }> {
    const response = await fetch(`${API_URL}/quotes`);
    if (!response.ok) throw new Error('Failed to fetch quotes');
    return response.json();
  },

  async likeQuote(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/quotes/${id}/like`, {
      method: 'POST'
    });
    if (!response.ok) throw new Error('Failed to like quote');
  }
};