/**
 * The in-app guide (NUD-217): the complete, current manual of the office and the driver app, shown
 * on `/admin/help` and handed to the help chat as its only source. One file per office locale
 * (`de`, `en`, `zh-Hans`); all three have exactly the same chapters and sections in the same order
 * (`guide.test.ts`), so a section id found by the chat in one language links into every other.
 *
 * Numbers ("6.5") are not stored: they come from the position, so a new section never leaves a
 * stale number behind. Ids are stable slugs; the chat and the anchors use them.
 */
export type GuideSection = {
  /** Stable slug, unique in the whole guide (`planning-send`). Used as anchor and by the chat. */
  id: string;
  title: string;
  /** One or two short sentences: what this is for. */
  text?: string;
  /** What to do, in order. */
  steps?: string[];
  /** Worth knowing: an exception, a rule, a warning. */
  hint?: string;
  /** Locale-less app path of the page this section is about (`/admin/planning`). */
  href?: string;
};

export type GuideChapter = {
  id: string;
  title: string;
  intro: string;
  sections: GuideSection[];
};

export type Guide = {
  chapters: GuideChapter[];
};
