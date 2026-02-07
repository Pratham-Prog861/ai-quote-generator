import { store } from "./lib/store";

export const config = {
  name: "SaveQuote",
  type: "event",
  subscribes: ["quote.generated"],
  emits: [],
};

export const handler = async (input: any, { state, logger }: any) => {
  try {
    logger.info("Saving quote to store", { quoteId: input.id });

    // Use local file store for reliability
    store.addQuote(input);

    // Also try Motia state as a backup/best-effort
    try {
      const existingQuotes = (await state.get("quotes")) || [];
      const updatedQuotes = [input, ...existingQuotes];
      await state.set("quotes", updatedQuotes.slice(0, 50));
    } catch (sError) {
      logger.warn("Motia state sync failed, using file store only");
    }

    logger.info("Quote saved successfully", { quoteId: input.id });
  } catch (error: any) {
    logger.error("Error saving quote", {
      errorMessage: error.message,
      input,
    });
  }
};
