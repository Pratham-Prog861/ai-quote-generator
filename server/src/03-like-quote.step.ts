import { store } from "./lib/store";

export const config = {
  name: "LikeQuote",
  type: "api",
  path: "/quotes/:id/like",
  method: "POST",
  emits: ["quote.liked"],
};

export const handler = async (req: any, { emit, logger }: any) => {
  try {
    // Motia uses pathParams and queryParams instead of params/query
    const quoteId =
      req.pathParams?.id || req.body?.id || req.queryParams?.id || req.id;

    if (!quoteId) {
      logger.error("No quote ID found in request", {
        availableKeys: Object.keys(req),
        pathParams: req.pathParams,
        queryParams: req.queryParams,
      });
      return {
        status: 400,
        body: { error: "Quote ID is required", debug: Object.keys(req) },
      };
    }

    logger.info("Like request received", { quoteId });

    // Update local store immediately
    store.likeQuote(quoteId);

    // Event Sync (best effort)
    try {
      await emit({
        topic: "quote.liked",
        data: { quoteId },
      });
    } catch (e) {
      logger.warn("Event emit skipped - common on Windows local builds");
    }

    return {
      status: 200,
      body: { success: true, quoteId },
    };
  } catch (error: any) {
    logger.error("Critical failure in LikeQuote", {
      message: error.message,
      stack: error.stack,
    });
    return {
      status: 500,
      body: {
        error: "Internal server error during like",
        details: error.message,
      },
    };
  }
};
