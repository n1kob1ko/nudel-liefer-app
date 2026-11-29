import type { GuideLocale } from "@/lib/guide";

/** One earlier turn of the conversation, as the browser kept it. */
export type HelpTurn = { role: "user" | "assistant"; text: string };

export type HelpQuestion = {
  question: string;
  /** Earlier turns, oldest first; starts with a user turn and alternates. */
  history: HelpTurn[];
  /** The page language: the guide in this language is the source, and the fallback answer language. */
  locale: GuideLocale;
};

export type HelpAnswer = {
  /** The answer in words; empty when only the matching sections are shown (the search fallback). */
  text: string;
  /** Ids of the guide sections the answer comes from, most relevant first (at most three). */
  sections: string[];
};

export type HelpErrorCode = "BUSY" | "FAILED";

export class HelpChatError extends Error {
  constructor(
    message: string,
    readonly code: HelpErrorCode,
  ) {
    super(message);
    this.name = "HelpChatError";
  }
}

/**
 * Answers a question about using the app from the guide (NUD-217). Two implementations: Claude
 * (with `ANTHROPIC_API_KEY`) writes an answer in words; without a key the search fallback only
 * points at the matching sections, so CI, e2e and a deploy without a key still have a working help.
 */
export interface HelpAnswerer {
  readonly kind: "claude" | "search";
  answer(question: HelpQuestion): Promise<HelpAnswer>;
}
