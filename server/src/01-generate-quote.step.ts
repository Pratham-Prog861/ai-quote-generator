import { GoogleGenerativeAI } from "@google/generative-ai";

export const config = {
  name: "GenerateQuote",
  type: "api",
  path: "/quotes/generate",
  method: "POST",
  emits: ["quote.generated"],
};

export const handler = async (req: any, { emit, logger }: any) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      logger.error("GEMINI_API_KEY is not defined in environment variables");
      return {
        status: 500,
        body: {
          error: "Server configuration error: GEMINI_API_KEY is missing.",
        },
      };
    }

    logger.info("Initializing Google Generative AI...");
    const genAI = new GoogleGenerativeAI(apiKey);

    logger.info("Generating new quote...");

    const prompt = `Generate a unique, inspirational quote. 
    Return ONLY the quote text, nothing else. 
    Make it profound, uplifting, and memorable.
    Maximum 2 sentences.`;

    let quote = "";
    let modelName = "gemini-2.5-flash";

    try {
      logger.info(`Attempting to generate content with model: ${modelName}`);
      const flashModel = genAI.getGenerativeModel({ model: modelName });
      const result = await flashModel.generateContent(prompt);
      const response = await result.response;
      quote = response.text().trim();
      logger.info(`Content generated successfully with ${modelName}.`);
    } catch (flashError: any) {
      logger.warn(
        `Failed to generate content with ${modelName}, attempting with gemini-2.0-flash. Error: ${flashError.message}`,
      );
      modelName = "gemini-2.0-flash";
      try {
        const flashModel = genAI.getGenerativeModel({ model: modelName });
        const result = await flashModel.generateContent(prompt);
        const response = await result.response;
        quote = response.text().trim();
        logger.info(`Content generated successfully with ${modelName}.`);
      } catch (flashError: any) {
        logger.error(
          `Failed to generate content with ${modelName} as well. Error: ${flashError.message}`,
        );
        throw flashError;
      }
    }

    if (!quote) {
      throw new Error("Generated quote is empty.");
    }

    const quoteData = {
      id: `quote_${Date.now()}`,
      text: quote,
      createdAt: new Date().toISOString(),
      likes: 0,
    };

    // Emit event for saving
    await emit({
      topic: "quote.generated",
      data: quoteData,
    });

    logger.info("Quote generated successfully", {
      quoteId: quoteData.id,
      modelUsed: modelName,
    });

    return {
      status: 200,
      body: quoteData,
    };
  } catch (error: any) {
    logger.error("Error generating quote", error);
    return {
      status: 500,
      body: { error: "Failed to generate quote" },
    };
  }
};
