"use server";

import { z } from "zod";

import { GUIDE_LOCALES, HELP_QUESTION_MAX } from "@/lib/guide";

import { requireRole } from "./auth/guards";
import { alternatingHistory, getHelpAnswerer, HelpChatError } from "./help-chat";

/** The history keeps the last few turns only. */
const MAX_HELP_TURN = 4000;
const MAX_HELP_HISTORY = 12;

const askInputSchema = z
  .object({
    question: z.string().trim().min(1).max(HELP_QUESTION_MAX),
    history: z
      .array(
        z
          .object({
            role: z.enum(["user", "assistant"]),
            text: z.string().trim().min(1).max(MAX_HELP_TURN),
          })
          .strict(),
      )
      .max(MAX_HELP_HISTORY),
    locale: z.enum(GUIDE_LOCALES),
  })
  .strict();

export type AskHelpResult =
  | {
      ok: true;
      /** Empty when the help only points at sections (without a key). */
      text: string;
      sections: string[];
    }
  | { ok: false; error: "invalid" | "busy" | "failed" };

/**
 * Admin-only (NUD-217): answers a question about using the app from the guide. Read-only; nothing
 * is stored and the question is never logged. The history is cut to start with a user turn and to
 * alternate, which the Messages API requires (`alternatingHistory`).
 */
export async function askHelpAction(input: unknown): Promise<AskHelpResult> {
  await requireRole("ADMIN");
  const parsed = askInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const history = alternatingHistory(parsed.data.history);
  try {
    const answer = await getHelpAnswerer().answer({
      question: parsed.data.question,
      history,
      locale: parsed.data.locale,
    });
    return { ok: true, text: answer.text, sections: answer.sections };
  } catch (error) {
    if (error instanceof HelpChatError && error.code === "BUSY")
      return { ok: false, error: "busy" };
    console.warn("[help-chat] answer failed");
    return { ok: false, error: "failed" };
  }
}
