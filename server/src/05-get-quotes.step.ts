import { store } from "./lib/store";

export const config = {
  name: "GetQuotes",
  type: "api",
  path: "/quotes",
  method: "GET",
  emits: [],
};

export const handler = async (req: any, { state, logger }: any) => {
  try {
    logger.info("Fetching all quotes");

    // Fetch from store first
    let quotes = store.getQuotes();

    // If store empty, try state
    if (quotes.length === 0) {
      try {
        quotes = (await state.get("quotes")) || [];
      } catch (e) {
        logger.warn("Could not fetch from Motia state");
      }
    }

    return {
      status: 200,
      body: { quotes, total: quotes.length },
    };
  } catch (error: any) {
    logger.error("Error fetching quotes", { message: error.message });
    return {
      status: 500,
      body: { error: "Failed to fetch quotes", details: error.message },
    };
  }
};
