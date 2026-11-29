import { guideDe } from "./de";
import { guideEn } from "./en";
import type { Guide, GuideChapter, GuideSection } from "./types";
import { guideZhHans } from "./zh-Hans";

export { sectionAnchor } from "./anchor";
export { HELP_QUESTION_MAX } from "./limits";
export type { Guide, GuideChapter, GuideSection } from "./types";

/** The office locales; the guide exists in exactly these (AGENTS.md: office screens in de, en, zh-Hans). */
export const GUIDE_LOCALES = ["de", "en", "zh-Hans"] as const;
export type GuideLocale = (typeof GUIDE_LOCALES)[number];

const GUIDES: Record<GuideLocale, Guide> = { de: guideDe, en: guideEn, "zh-Hans": guideZhHans };

export function isGuideLocale(value: string): value is GuideLocale {
  return (GUIDE_LOCALES as readonly string[]).includes(value);
}

/** The guide in the page language; German for anything else. */
export function getGuide(locale: string): Guide {
  return isGuideLocale(locale) ? GUIDES[locale] : guideDe;
}

/** "6.5": the chapter and section position, counted from 1. */
export type NumberedSection = GuideSection & { number: string; chapter: GuideChapter };

/** Every section with its number, in reading order. */
export function numberedSections(guide: Guide): NumberedSection[] {
  return guide.chapters.flatMap((chapter, c) =>
    chapter.sections.map((section, s) => ({ ...section, number: `${c + 1}.${s + 1}`, chapter })),
  );
}

/** Every section id, in reading order (the same in every language). */
export const GUIDE_SECTION_IDS: readonly string[] = numberedSections(guideDe).map((s) => s.id);

/**
 * The guide as plain text, the help chat's only source. Every section starts with its id in
 * brackets so the model can name the sections its answer comes from; the numbers match the page.
 */
export function guideToText(guide: Guide): string {
  const lines: string[] = [];
  guide.chapters.forEach((chapter, c) => {
    lines.push(`# ${c + 1}. ${chapter.title}`, chapter.intro, "");
    chapter.sections.forEach((section, s) => {
      lines.push(`## ${c + 1}.${s + 1} ${section.title} [${section.id}]`);
      if (section.text) lines.push(section.text);
      section.steps?.forEach((step, i) => lines.push(`${i + 1}. ${step}`));
      if (section.hint) lines.push(`Hinweis: ${section.hint}`);
      if (section.href) lines.push(`Seite: ${section.href}`);
      lines.push("");
    });
  });
  return lines.join("\n").trim();
}
