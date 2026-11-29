import type { HelpTurn } from "./types";

/**
 * The earlier turns as the Messages API wants them: starting with a user turn, alternating, and
 * ending with an assistant turn (the new question follows). Turns out of order are dropped.
 */
export function alternatingHistory(turns: ReadonlyArray<HelpTurn>): HelpTurn[] {
  const out: HelpTurn[] = [];
  for (const turn of turns) {
    const expected = out.length % 2 === 0 ? "user" : "assistant";
    if (turn.role === expected) out.push({ role: turn.role, text: turn.text });
  }
  if (out.length % 2 === 1) out.pop();
  return out;
}
