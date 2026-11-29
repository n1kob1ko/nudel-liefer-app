// @vitest-environment node
import { describe, expect, it } from "vitest";

import { getGuide, GUIDE_SECTION_IDS } from "@/lib/guide";

import { CLAUDE_DEFAULT_MODEL, ClaudeClient, type ClaudeClientOptions } from "../claude";
import {
  alternatingHistory,
  buildHelpPrompt,
  ClaudeHelpAnswerer,
  HELP_ANSWER_SCHEMA,
  HelpChatError,
  searchGuide,
  SearchHelpAnswerer,
} from ".";

const message = (text: string, overrides: Record<string, unknown> = {}) =>
  new Response(
    JSON.stringify({
      id: "msg_test",
      type: "message",
      role: "assistant",
      model: CLAUDE_DEFAULT_MODEL,
      content: [{ type: "text", text }],
      stop_reason: "end_turn",
      stop_sequence: null,
      usage: { input_tokens: 10, output_tokens: 10 },
      ...overrides,
    }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );

const apiError = (status: number, type: string) =>
  new Response(JSON.stringify({ type: "error", error: { type, message: "nope" } }), {
    status,
    headers: { "Content-Type": "application/json" },
  });

type FetchCall = { body: Record<string, unknown> };

function recordingFetch(respond: () => Response) {
  const calls: FetchCall[] = [];
  const fetchFn = async (_input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ body: JSON.parse(String(init?.body)) as Record<string, unknown> });
    return respond();
  };
  return { calls, fetchFn };
}

const client = (options: Partial<ClaudeClientOptions> & { fetch: unknown }) =>
  new ClaudeClient({
    apiKey: "test-key",
    baseUrl: "https://api.anthropic.com",
    retries: 0,
    ...options,
    fetch: options.fetch as typeof fetch,
  });

const QUESTION = {
  question: "Und am Handy?",
  history: [
    { role: "user" as const, text: "Wie sende ich die Routen?" },
    { role: "assistant" as const, text: "In der Tagesplanung auf „An Fahrer senden“ tippen." },
  ],
  locale: "de" as const,
};

describe("searchGuide (NUD-217)", () => {
  it("finds the section that sends the routes", () => {
    expect(searchGuide(getGuide("de"), "Wie sende ich die Routen an die Fahrer?")).toContain(
      "planning-send",
    );
  });

  it("finds sections for an English and a Chinese question", () => {
    expect(searchGuide(getGuide("en"), "How do I add a new customer?")).toContain("customers-new");
    expect(searchGuide(getGuide("zh-Hans"), "怎样新建客户？").length).toBeGreaterThan(0);
  });

  it("finds nothing for words the guide does not have", () => {
    expect(searchGuide(getGuide("de"), "Quantenphysik")).toEqual([]);
    expect(searchGuide(getGuide("de"), "wie ist das")).toEqual([]);
  });

  it("answers without words of its own and falls back to the German guide", async () => {
    const answerer = new SearchHelpAnswerer();
    const answer = await answerer.answer({
      question: "Fahrer krank",
      history: [],
      locale: "en",
    });
    expect(answer.text).toBe("");
    expect(answer.sections.length).toBeGreaterThan(0);
  });
});

describe("alternatingHistory", () => {
  it("starts with a user turn, alternates and ends with an answer", () => {
    expect(
      alternatingHistory([
        { role: "assistant", text: "a0" },
        { role: "user", text: "u1" },
        { role: "user", text: "u1b" },
        { role: "assistant", text: "a1" },
        { role: "user", text: "u2" },
      ]),
    ).toEqual([
      { role: "user", text: "u1" },
      { role: "assistant", text: "a1" },
    ]);
  });
});

describe("help prompt", () => {
  it("carries the guide in the page language, the rules and every section id", () => {
    const prompt = buildHelpPrompt("de");
    expect(prompt).toContain("[planning-send]");
    expect(prompt).toContain(getGuide("de").chapters[0]!.title);
    expect(prompt).toMatch(/only from the guide/i);
    expect(HELP_ANSWER_SCHEMA.properties.sections.items.enum).toEqual([...GUIDE_SECTION_IDS]);
  });
});

describe("ClaudeHelpAnswerer (NUD-217)", () => {
  it("sends the guide as a cached system prompt, the history and the question", async () => {
    const { calls, fetchFn } = recordingFetch(() =>
      message(JSON.stringify({ answer: "1. Tagesplanung öffnen", sections: ["planning-send"] })),
    );
    const answer = await new ClaudeHelpAnswerer(client({ fetch: fetchFn })).answer(QUESTION);
    expect(answer).toEqual({ text: "1. Tagesplanung öffnen", sections: ["planning-send"] });
    const body = calls[0]!.body;
    expect(body.system).toEqual([
      { type: "text", text: buildHelpPrompt("de"), cache_control: { type: "ephemeral" } },
    ]);
    expect(body.messages).toEqual([
      { role: "user", content: QUESTION.history[0]!.text },
      { role: "assistant", content: QUESTION.history[1]!.text },
      { role: "user", content: "Und am Handy?" },
    ]);
    expect(JSON.stringify(body.output_config)).toContain("json_schema");
  });

  it("drops section ids the guide does not have, and repeats, and keeps three", async () => {
    const { fetchFn } = recordingFetch(() =>
      message(
        JSON.stringify({
          answer: "Siehe Anleitung.",
          sections: [
            "planning-send",
            "nope",
            "planning-send",
            "driver-today",
            "payments-debts",
            "settings",
          ],
        }),
      ),
    );
    const answer = await new ClaudeHelpAnswerer(client({ fetch: fetchFn })).answer(QUESTION);
    expect(answer.sections).toEqual(["planning-send", "driver-today", "payments-debts"]);
  });

  it("fails on an answer that is not the contract", async () => {
    const { fetchFn } = recordingFetch(() => message("kein JSON"));
    await expect(
      new ClaudeHelpAnswerer(client({ fetch: fetchFn })).answer(QUESTION),
    ).rejects.toThrow(HelpChatError);
    const empty = recordingFetch(() => message(JSON.stringify({ answer: " ", sections: [] })));
    await expect(
      new ClaudeHelpAnswerer(client({ fetch: empty.fetchFn })).answer(QUESTION),
    ).rejects.toMatchObject({ code: "FAILED" });
  });

  it("says busy when the quota is used up", async () => {
    const { fetchFn } = recordingFetch(() => apiError(429, "rate_limit_error"));
    await expect(
      new ClaudeHelpAnswerer(client({ fetch: fetchFn })).answer(QUESTION),
    ).rejects.toMatchObject({ code: "BUSY" });
  });
});
