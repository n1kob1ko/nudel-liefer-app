"use client";

import { ArrowDownIcon, ArrowUpIcon, MessageCircleQuestionIcon, RotateCcwIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
} from "react";

import { Button } from "@/components/ui/button";
import { sectionAnchor } from "@/lib/guide/anchor";
import { HELP_QUESTION_MAX } from "@/lib/guide/limits";
import { cn } from "@/lib/utils";
import { askHelpAction } from "@/server/help-actions";

/** What a chip needs to know about a guide section: its number and title in the page language. */
export type HelpSectionIndex = Record<string, { number: string; title: string }>;

type Message =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; text: string; sections: string[] };

type Failure = "failed" | "busy" | "invalid";

/** The last few turns go along with a question, so "und am Handy?" is understood. */
const HISTORY_TURNS = 12;
const STORAGE_KEY = "help-chat:v1";
const SUGGESTIONS = ["s1", "s2", "s3", "s4"] as const;

let counter = 0;
const nextId = () => `m${Date.now().toString(36)}${(counter++).toString(36)}`;

function readStored(locale: string): Message[] {
  try {
    const raw = window.sessionStorage.getItem(`${STORAGE_KEY}:${locale}`);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Message[]).slice(-40) : [];
  } catch {
    return [];
  }
}

function store(locale: string, messages: Message[]) {
  try {
    window.sessionStorage.setItem(`${STORAGE_KEY}:${locale}`, JSON.stringify(messages.slice(-40)));
  } catch {
    // Private mode or blocked storage: the conversation simply does not survive a reload.
  }
}

/** Earlier question/answer pairs with words in the answer (search-only answers carry none). */
function historyOf(messages: Message[]) {
  const turns: Array<{ role: "user" | "assistant"; text: string }> = [];
  for (let i = 0; i < messages.length - 1; i++) {
    const question = messages[i]!;
    const answer = messages[i + 1]!;
    if (question.role === "user" && answer.role === "assistant" && answer.text !== "") {
      turns.push({ role: "user", text: question.text }, { role: "assistant", text: answer.text });
      i++;
    }
  }
  return turns.slice(-HISTORY_TURNS);
}

/**
 * The help chat next to the guide (NUD-217). A question goes to `askHelpAction`; the answer comes
 * from the guide and links the sections it rests on, so one tap shows the full explanation. The
 * question appears at once (optimistic), the answer behind three quiet dots, never a spinner. The
 * conversation lives in this tab only (`sessionStorage`), nothing is stored on the server.
 *
 * Motion: a new message rises in once (`row-enter`, ease-out, opacity and transform); nothing moves
 * on page load or when the stored conversation comes back.
 */
export function HelpChat({ sections }: { sections: HelpSectionIndex }) {
  const t = useTranslations("admin.help.chat");
  const locale = useLocale();
  const titleId = useId();
  const inputId = useId();
  const [messages, setMessages] = useState<Message[]>([]);
  const [restored, setRestored] = useState<ReadonlySet<string>>(new Set());
  const [draft, setDraft] = useState("");
  const [failure, setFailure] = useState<{ kind: Failure; question: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  // The conversation of this tab comes back after a reload or a visit to another page.
  useEffect(() => {
    const stored = readStored(locale);
    if (stored.length === 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage exists only in the browser
    setMessages(stored);
    setRestored(new Set(stored.map((message) => message.id)));
  }, [locale]);

  useEffect(() => {
    const box = scroller.current;
    if (!box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: box.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, pending, failure]);

  function ask(question: string) {
    const text = question.trim().slice(0, HELP_QUESTION_MAX);
    if (text === "" || pending) return;
    const history = historyOf(messages);
    const asked: Message = { id: nextId(), role: "user", text };
    const withQuestion = [...messages, asked];
    setMessages(withQuestion);
    setDraft("");
    setFailure(null);
    startTransition(async () => {
      let result;
      try {
        result = await askHelpAction({ question: text, history, locale });
      } catch {
        result = { ok: false as const, error: "failed" as const };
      }
      if (!result.ok) {
        // The question goes back into the field: one tap on "Noch einmal" or Enter sends it again.
        setMessages(messages);
        setDraft(text);
        setFailure({ kind: result.error, question: text });
        return;
      }
      const next: Message[] = [
        ...withQuestion,
        { id: nextId(), role: "assistant", text: result.text, sections: result.sections },
      ];
      setMessages(next);
      store(locale, next);
    });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    ask(draft);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      ask(draft);
    }
  }

  function reset() {
    setMessages([]);
    setFailure(null);
    store(locale, []);
    input.current?.focus();
  }

  const empty = messages.length === 0 && !pending;

  return (
    <aside aria-labelledby={titleId} className="min-w-0" data-testid="help-chat">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs xl:h-[calc(100dvh-6.5rem)]">
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-border px-5 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted"
            >
              <MessageCircleQuestionIcon className="size-5" />
            </span>
            <h2 id={titleId} className="truncate text-lg font-semibold">
              {t("title")}
            </h2>
          </div>
          {messages.length > 0 ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={reset}
              disabled={pending}
              data-testid="help-chat-reset"
            >
              <RotateCcwIcon className="size-4" aria-hidden />
              {t("reset")}
            </Button>
          ) : null}
        </header>

        <div
          ref={scroller}
          className={cn(
            "flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-5 py-5",
            !empty && "max-xl:max-h-[65dvh]",
          )}
          aria-live="polite"
          aria-busy={pending || undefined}
          data-testid="help-chat-messages"
        >
          {empty ? (
            <div className="flex flex-col gap-4" data-testid="help-chat-empty">
              <p className="text-base text-pretty text-muted-foreground">{t("intro")}</p>
              <ul className="flex flex-col gap-2" aria-label={t("suggestionsLabel")}>
                {SUGGESTIONS.map((key) => (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => ask(t(`suggestions.${key}`))}
                      className="flex min-h-11 w-full items-center rounded-xl border border-input/60 bg-card px-4 py-2 text-left text-base outline-none transition-[background-color,border-color,transform] duration-150 ease-out hover:border-input hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring active:scale-[.98] motion-reduce:transition-none"
                      data-testid={`help-chat-suggestion-${key}`}
                    >
                      {t(`suggestions.${key}`)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {messages.map((message) =>
            message.role === "user" ? (
              <div
                key={message.id}
                className={cn("flex justify-end", !restored.has(message.id) && "row-enter")}
              >
                <p
                  className="max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 py-2.5 text-base break-words whitespace-pre-wrap text-pretty"
                  data-testid="help-chat-question"
                >
                  <span className="sr-only">{t("you")}: </span>
                  {message.text}
                </p>
              </div>
            ) : (
              <div
                key={message.id}
                className={cn("flex flex-col gap-3", !restored.has(message.id) && "row-enter")}
                data-testid="help-chat-answer"
              >
                <span className="sr-only">{t("helper")}: </span>
                {message.text !== "" ? (
                  <AnswerText text={message.text} />
                ) : (
                  <p className="text-base text-pretty">
                    {message.sections.length > 0 ? t("found") : t("nothing")}
                  </p>
                )}
                {message.sections.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {message.text !== "" ? (
                      <p className="text-sm text-muted-foreground">{t("sources")}</p>
                    ) : null}
                    <ul className="flex flex-wrap gap-2">
                      {message.sections
                        .filter((id) => sections[id])
                        .map((id) => (
                          <li key={id}>
                            <a
                              href={`#${sectionAnchor(id)}`}
                              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-input/60 bg-card py-1.5 pr-4 pl-3 text-sm font-medium outline-none transition-[background-color,border-color,transform] duration-150 ease-out hover:border-input hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring active:scale-[.97] motion-reduce:transition-none"
                              data-testid={`help-chat-source-${id}`}
                            >
                              <ArrowDownIcon
                                className="size-4 text-muted-foreground xl:-rotate-90"
                                aria-hidden
                              />
                              <span className="text-muted-foreground tabular-nums">
                                {sections[id]!.number}
                              </span>
                              {sections[id]!.title}
                            </a>
                          </li>
                        ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ),
          )}

          {pending ? (
            <div className="row-enter flex items-center gap-3" data-testid="help-chat-pending">
              <span className="help-typing flex items-center gap-1" aria-hidden>
                <span />
                <span />
                <span />
              </span>
              <span className="text-sm text-muted-foreground">{t("thinking")}</span>
            </div>
          ) : null}

          {failure ? (
            <div
              role="alert"
              className="row-enter flex flex-col items-start gap-2 rounded-xl bg-destructive-soft px-4 py-3 text-destructive-soft-foreground"
              data-testid="help-chat-error"
            >
              <p className="text-base text-pretty">{t(`errors.${failure.kind}`)}</p>
              {failure.kind !== "invalid" ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => ask(failure.question)}
                  data-testid="help-chat-retry"
                >
                  {t("retry")}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>

        <form
          onSubmit={onSubmit}
          className="border-t border-border p-3"
          data-testid="help-chat-form"
        >
          <div className="field flex items-end gap-2 rounded-xl border border-input bg-card py-1.5 pr-1.5 pl-3">
            <label htmlFor={inputId} className="sr-only">
              {t("label")}
            </label>
            <textarea
              ref={input}
              id={inputId}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onKeyDown}
              rows={1}
              maxLength={HELP_QUESTION_MAX}
              placeholder={t("placeholder")}
              enterKeyHint="send"
              className="field-sizing-content max-h-40 min-h-10 min-w-0 flex-1 resize-none bg-transparent py-2 text-base outline-none placeholder:text-muted-foreground"
              data-testid="help-chat-input"
            />
            <Button
              type="submit"
              size="icon"
              className="size-11 rounded-lg"
              disabled={draft.trim() === "" || pending}
              aria-label={t("send")}
              title={t("send")}
              data-testid="help-chat-send"
            >
              <ArrowUpIcon aria-hidden />
            </Button>
          </div>
          <p className="mt-2 hidden px-1 text-xs text-muted-foreground xl:block">{t("keys")}</p>
        </form>
      </div>
    </aside>
  );
}

/** Numbered lines ("1. …") become a list; everything else is a paragraph. No Markdown, no HTML. */
function AnswerText({ text }: { text: string }) {
  const blocks: Array<{ kind: "p"; text: string } | { kind: "ol"; items: string[] }> = [];
  for (const line of text.replace(/\*\*/g, "").split("\n")) {
    const trimmed = line.trim();
    if (trimmed === "") continue;
    const step = /^\d+[.)]\s+(.*)$/.exec(trimmed);
    const last = blocks.at(-1);
    if (step) {
      if (last?.kind === "ol") last.items.push(step[1]!);
      else blocks.push({ kind: "ol", items: [step[1]!] });
    } else {
      blocks.push({ kind: "p", text: trimmed.replace(/^[-•]\s+/, "") });
    }
  }
  return (
    <div
      className="flex flex-col gap-2 text-base leading-relaxed"
      data-testid="help-chat-answer-text"
    >
      {blocks.map((block, i) =>
        block.kind === "p" ? (
          <p key={i} className="text-pretty">
            {block.text}
          </p>
        ) : (
          <ol key={i} className="flex flex-col gap-1.5">
            {block.items.map((item, j) => (
              <li key={j} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tabular-nums"
                >
                  {j + 1}
                </span>
                <span className="min-w-0 text-pretty">{item}</span>
              </li>
            ))}
          </ol>
        ),
      )}
    </div>
  );
}
