import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, tool, stepCountIs, type UIMessage } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { z } from "zod";
import { ELI_SYSTEM_PROMPT } from "@/lib/eli-knowledge";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
        if (!apiKey) {
          return new Response("Missing GOOGLE_GENERATIVE_AI_API_KEY", { status: 500 });
        }

        let body: { messages?: unknown };
        try {
          body = (await request.json()) as { messages?: unknown };
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }
        if (!Array.isArray(body.messages)) {
          return new Response("Messages required", { status: 400 });
        }
        const messages = body.messages as UIMessage[];

        const google = createGoogleGenerativeAI({ apiKey });

        const result = streamText({
          model: google("gemini-2.5-flash"),
          system: ELI_SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages),
          stopWhen: stepCountIs(5),
          tools: {
            requestHumanHandoff: tool({
              description:
                "Hand the visitor off to a human on WhatsApp. Call this when they want a quote, a meeting, urgent help, or explicitly ask for a person. The UI will render a WhatsApp button.",
              inputSchema: z.object({
                reason: z
                  .string()
                  .describe("One short sentence describing what the visitor needs."),
                summary: z
                  .string()
                  .describe(
                    "2-4 line summary the human will see first — include any specifics the visitor shared (name, company, service, location, urgency).",
                  ),
              }),
              execute: async ({ reason, summary }) => ({
                ok: true,
                reason,
                summary,
              }),
            }),
          },
        });

        return result.toUIMessageStreamResponse({
          originalMessages: messages,
        });
      },
    },
  },
});
