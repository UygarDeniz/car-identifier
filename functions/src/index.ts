import { HttpsError, onCall } from "firebase-functions/https";
import * as logger from "firebase-functions/logger";
import { defineString } from "firebase-functions/params";
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";

const OPENAI_API_KEY = defineString("OPENAI_API_KEY");

const carInfoSchema = z.object({
  brand: z.string(),
  model: z.string(),
  year: z.string(),
  confidence: z.number(),
});

export const identifyCar = onCall({ maxInstances: 1 }, async (request) => {
  const client = new OpenAI({
    apiKey: OPENAI_API_KEY.value(),
  });
  try {
    if (!request.auth) {
      logger.warn("Unauthenticated request blocked");
      throw new HttpsError("unauthenticated", "Authentication required");
    }

    const { image } = request.data as { image?: string };

    if (!image) {
      throw new HttpsError("invalid-argument", "Image data is required");
    }
    if (typeof image !== "string") {
      throw new HttpsError("invalid-argument", "Invalid image data");
    }

    logger.info("Processing car identification request", {
      uid: request.auth.uid,
      structuredData: true,
    });

    const openaiResponse = await client.responses.parse({
      model: "gpt-4o-2024-08-06",
      instructions: `You are a car identification expert. Analyze the image and provide the car's brand, model, and year if visible.
        If the car's brand, model, and year are hard to identify, return "Unknown".
      `,

      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: "Please identify the car in this image.",
            },
            {
              type: "input_image",
              image_url: `data:image/jpeg;base64,${image}`,
              detail: "auto",
            },
          ],
        },
      ],
      text: { format: zodTextFormat(carInfoSchema, "carInfo") },
    });

    const carInfo = openaiResponse.output_parsed;
    if (!carInfo) {
      throw new Error("Failed to identify car");
    }

    logger.info("Car identification completed", {
      uid: request.auth.uid,
      result: carInfo,
    });

    return {
      success: true,
      carInfo,
    };
  } catch (error) {
    logger.error("Error identifying car:", error);
    if (error instanceof HttpsError) {
      throw error;
    }
    throw new HttpsError("internal", "Failed to identify car");
  }
});
