import { getGuide, type Guide, numberedSections } from "@/lib/guide";

import type { HelpAnswer, HelpAnswerer, HelpQuestion } from "./types";

/** Words that say nothing about the topic of a question. */
const STOP_WORDS = new Set(
  [
    // de
    "der die das den dem des ein eine einen einem einer und oder wie was wer wo wann warum ich du er sie es wir ihr man mit bei auf aus für von zu zum zur ist sind bin war kann können muss müssen soll will nicht kein keine noch schon auch nur dann wenn mein meine dein deine hier dort mal bitte geht gehen machen mache macht tun",
    // en
    "the a an and or how what who where when why i you he she it we they my your with at on in for of to is are am was can could must should will not no do does did make get this that there here please",
  ]
    .join(" ")
    .split(" "),
);

/** Lowercase words, with the common German and English endings cut so "Fahrers" finds "Fahrer". */
function words(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length >= 3 && !STOP_WORDS.has(word))
    .map((word) => word.replace(/(en|es|er|e|n|s)$/u, ""))
    .filter((word) => word.length >= 3);
}

/** Pairs of Han characters: Chinese has no spaces, two characters carry the meaning. */
function hanPairs(text: string): string[] {
  const han = text.match(/\p{Script=Han}+/gu) ?? [];
  return han.flatMap((run) =>
    run.length < 2 ? [run] : Array.from({ length: run.length - 1 }, (_, i) => run.slice(i, i + 2)),
  );
}

function terms(text: string): string[] {
  return [...words(text), ...hanPairs(text)];
}

/** The best sections of `guide` for `question`: a title hit weighs three times a body hit. */
export function searchGuide(guide: Guide, question: string, limit = 3): string[] {
  const wanted = new Set(terms(question));
  if (wanted.size === 0) return [];
  const scored = numberedSections(guide).map((section, index) => {
    const title = new Set(terms(`${section.title} ${section.chapter.title}`));
    const body = new Set(
      terms([section.text, ...(section.steps ?? []), section.hint].filter(Boolean).join(" ")),
    );
    let score = 0;
    for (const term of wanted) {
      if (title.has(term)) score += 3;
      else if (body.has(term)) score += 1;
    }
    return { id: section.id, score, index };
  });
  return scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((entry) => entry.id);
}

/**
 * The help without a language model: finds the guide sections that share the most words with the
 * question and points at them. No words of its own, so it can never say something wrong.
 */
export class SearchHelpAnswerer implements HelpAnswerer {
  readonly kind = "search" as const;

  async answer(question: HelpQuestion): Promise<HelpAnswer> {
    const own = searchGuide(getGuide(question.locale), question.question);
    // A German question on the English page (or the other way round) still finds something.
    const sections = own.length > 0 ? own : searchGuide(getGuide("de"), question.question);
    return { text: "", sections };
  }
}
