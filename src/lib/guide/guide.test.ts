// @vitest-environment node
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  getGuide,
  GUIDE_LOCALES,
  GUIDE_SECTION_IDS,
  guideToText,
  numberedSections,
  sectionAnchor,
} from ".";

const APP = join(process.cwd(), "src", "app", "[locale]");

/** Does `href` (`/admin/orders/new`) have a page? Route groups like `(shell)` do not count. */
function hasPage(href: string, dir = APP, parts = href.split("/").filter(Boolean)): boolean {
  if (parts.length === 0) {
    if (existsSync(join(dir, "page.tsx"))) return true;
  }
  const entries = readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory());
  return entries.some((entry) => {
    if (entry.name.startsWith("(")) return hasPage(href, join(dir, entry.name), parts);
    return parts.length > 0 && entry.name === parts[0]
      ? hasPage(href, join(dir, entry.name), parts.slice(1))
      : false;
  });
}

describe("guide (NUD-217)", () => {
  const de = getGuide("de");

  it("has the same chapters and sections in the same order in every language", () => {
    const shape = (locale: string) =>
      getGuide(locale).chapters.map((chapter) => [chapter.id, chapter.sections.map((s) => s.id)]);
    for (const locale of GUIDE_LOCALES) expect(shape(locale)).toEqual(shape("de"));
  });

  it("gives every section a unique id that works as an anchor", () => {
    expect(new Set(GUIDE_SECTION_IDS).size).toBe(GUIDE_SECTION_IDS.length);
    expect(GUIDE_SECTION_IDS.length).toBeGreaterThan(50);
    for (const id of GUIDE_SECTION_IDS) expect(id).toMatch(/^[a-z][a-z0-9-]*$/);
    expect(sectionAnchor("planning-send")).toBe("s-planning-send");
  });

  it.each(GUIDE_LOCALES)(
    "%s: every section says something, steps and links are sound",
    (locale) => {
      const guide = getGuide(locale);
      for (const chapter of guide.chapters) {
        expect(chapter.title.trim()).not.toBe("");
        expect(chapter.intro.trim()).not.toBe("");
        expect(chapter.sections.length).toBeGreaterThan(0);
      }
      for (const section of numberedSections(guide)) {
        expect(section.title.trim(), section.id).not.toBe("");
        expect(Boolean(section.text?.trim()) || (section.steps?.length ?? 0) > 0, section.id).toBe(
          true,
        );
        for (const step of section.steps ?? []) expect(step.trim(), section.id).not.toBe("");
        if (section.href)
          expect(hasPage(section.href), `${section.id} → ${section.href}`).toBe(true);
      }
    },
  );

  it("links the same page from a section in every language", () => {
    const hrefs = (locale: string) => numberedSections(getGuide(locale)).map((s) => s.href ?? null);
    for (const locale of GUIDE_LOCALES) expect(hrefs(locale)).toEqual(hrefs("de"));
  });

  it("numbers sections by position, the same on the page and in the help's text", () => {
    const sections = numberedSections(de);
    expect(sections[0]!.number).toBe("1.1");
    const text = guideToText(de);
    for (const section of sections) {
      expect(text).toContain(`## ${section.number} ${section.title} [${section.id}]`);
    }
  });

  it("falls back to German for a language without a guide", () => {
    expect(getGuide("cs")).toBe(de);
    expect(getGuide("sr-Latn")).toBe(de);
  });
});
