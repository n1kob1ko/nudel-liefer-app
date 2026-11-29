import { z } from "zod";

import { GUIDE_SECTION_IDS } from "@/lib/guide";

import { type ClaudeClient, ClaudeError, type ClaudeRequest } from "../claude";
import { buildHelpPrompt, HELP_ANSWER_SCHEMA } from "./prompt";
import { type HelpAnswer, type HelpAnswerer, HelpChatError, type HelpQuestion } from "./types";

const answerSchema = z.object({
  answer: z.string().max(4000),
  sections: z.array(z.string().max(80)).max(20),
});

const KNOWN = new Set(GUIDE_SECTION_IDS);

/**
 * The help chat on the Claude API (NUD-217): the guide as a cached system prompt, the earlier turns
 * of the conversation, the new question. The answer is structured output (words plus the section
 * ids it rests on); ids the guide does not have are dropped, never shown as a broken link.
 */
export class ClaudeHelpAnswerer implements HelpAnswerer {
  readonly kind = "claude" as const;

  constructor(private readonly client: ClaudeClient) {}

  async answer(question: HelpQuestion): Promise<HelpAnswer> {
    let completion;
    try {
      completion = await this.client.complete({
        system: buildHelpPrompt(question.locale),
        cacheSystem: true,
        history: question.history,
        content: question.question,
        jsonSchema: HELP_ANSWER_SCHEMA as unknown as ClaudeRequest["jsonSchema"],
      });
    } catch (error) {
      if (error instanceof ClaudeError && error.code === "QUOTA") {
        throw new HelpChatError(error.message, "BUSY");
      }
      throw new HelpChatError(error instanceof Error ? error.message : "failed", "FAILED");
    }
    let raw: unknown;
    try {
      raw = JSON.parse(completion.text);
    } catch {
      throw new HelpChatError("The help did not answer with JSON", "FAILED");
    }
    const parsed = answerSchema.safeParse(raw);
    if (!parsed.success || parsed.data.answer.trim() === "") {
      throw new HelpChatError("The help's answer did not match the contract", "FAILED");
    }
    const sections = [...new Set(parsed.data.sections)].filter((id) => KNOWN.has(id)).slice(0, 3);
    return { text: parsed.data.answer.trim(), sections };
  }
}
