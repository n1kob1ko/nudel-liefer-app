import { createClaudeClient } from "../claude";
import { ClaudeHelpAnswerer } from "./claude";
import { SearchHelpAnswerer } from "./search";
import type { HelpAnswerer } from "./types";

export { ClaudeHelpAnswerer } from "./claude";
export { alternatingHistory } from "./history";
export { buildHelpPrompt, HELP_ANSWER_SCHEMA } from "./prompt";
export { searchGuide, SearchHelpAnswerer } from "./search";
export * from "./types";

let instance: HelpAnswerer | undefined;

/**
 * The help chat's answerer (NUD-217): Claude when `ANTHROPIC_API_KEY` is set, otherwise the search
 * over the guide. Model and effort are the app's (`ANTHROPIC_MODEL`, `ANTHROPIC_EFFORT`).
 */
export function getHelpAnswerer(
  env: Record<string, string | undefined> = process.env,
): HelpAnswerer {
  if (instance) return instance;
  const client = createClaudeClient(env);
  instance = client ? new ClaudeHelpAnswerer(client) : new SearchHelpAnswerer();
  return instance;
}

/** Test helper. */
export function setHelpAnswererForTests(answerer: HelpAnswerer | undefined) {
  instance = answerer;
}
