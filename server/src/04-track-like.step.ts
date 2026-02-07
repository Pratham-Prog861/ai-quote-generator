export const config = {
  name: "TrackLike",
  type: "event",
  subscribes: ["quote.liked"],
  emits: [],
};

export const handler = async (input: any, { state, logger }: any) => {
  try {
    const { quoteId } = input;
    logger.info("Tracking like for quote sync", { quoteId });

    // Sync Motia state if available (best effort)
    try {
      const quotes = (await state.get("quotes")) || [];
      const updatedQuotes = quotes.map((quote: any) => {
        if (quote.id === quoteId) {
          return { ...quote, likes: (quote.likes || 0) + 1 };
        }
        return quote;
      });
      await state.set("quotes", updatedQuotes);
    } catch (e) {
      logger.warn("Motia state sync skipped - using primary file store");
    }

    logger.info("Like sync completed", { quoteId });
  } catch (error: any) {
    logger.error("Error in TrackLike sync", { message: error.message });
  }
};
