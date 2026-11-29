import { ArrowUpRightIcon, LightbulbIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { type Guide, sectionAnchor } from "@/lib/guide";

/** The page that shows the guide must not link to itself. */
const SELF = "/admin/help";

/**
 * The complete guide on one page (NUD-217): a table of contents, then one card per chapter with its
 * numbered sections. A section reached by a link (`#s-<id>`, from the contents or a help answer)
 * lights up once in pale yolk (`guide-section:target`, motion rule 8) and stops below the sticky
 * top bar. Reading mode: one measure of about 70 characters, steps as a real numbered list.
 */
export function GuideView({ guide }: { guide: Guide }) {
  const t = useTranslations("admin.help");
  return (
    <div className="flex min-w-0 flex-col gap-6" data-testid="guide">
      <nav
        aria-labelledby="guide-toc-title"
        className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6"
        data-testid="guide-toc"
      >
        <h2 id="guide-toc-title" className="text-lg font-semibold">
          {t("toc")}
        </h2>
        <ol className="mt-3 grid gap-x-6 gap-y-0.5 sm:grid-cols-2">
          {guide.chapters.map((chapter, c) => (
            <li key={chapter.id}>
              <a
                href={`#k-${chapter.id}`}
                className="group flex min-h-11 items-center gap-3 rounded-lg px-2 text-base outline-none transition-colors duration-150 ease-out hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="w-6 shrink-0 text-right text-sm font-semibold text-muted-foreground tabular-nums">
                  {c + 1}
                </span>
                <span className="min-w-0 text-pretty">{chapter.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {guide.chapters.map((chapter, c) => (
        <section
          key={chapter.id}
          id={`k-${chapter.id}`}
          aria-labelledby={`k-${chapter.id}-title`}
          className="guide-section rounded-2xl border border-border bg-card shadow-xs"
          data-testid={`guide-chapter-${chapter.id}`}
        >
          <header className="px-5 pt-6 pb-2 sm:px-8 sm:pt-8">
            <h2
              id={`k-${chapter.id}-title`}
              className="flex items-baseline gap-3 text-xl font-semibold text-balance sm:text-2xl"
            >
              <span className="text-muted-foreground tabular-nums">{c + 1}</span>
              {chapter.title}
            </h2>
            <p className="mt-2 max-w-[70ch] text-base text-pretty text-muted-foreground">
              {chapter.intro}
            </p>
          </header>
          <div className="divide-y divide-border px-5 pb-2 sm:px-8">
            {chapter.sections.map((section, s) => (
              <article
                key={section.id}
                id={sectionAnchor(section.id)}
                aria-labelledby={`${sectionAnchor(section.id)}-title`}
                className="guide-section -mx-3 rounded-xl px-3 py-5"
                data-testid={`guide-section-${section.id}`}
              >
                <h3
                  id={`${sectionAnchor(section.id)}-title`}
                  className="flex items-baseline gap-3 text-lg font-semibold text-balance"
                >
                  <span className="shrink-0 text-sm font-semibold text-muted-foreground tabular-nums">
                    {c + 1}.{s + 1}
                  </span>
                  {section.title}
                </h3>
                <div className="mt-2 flex max-w-[70ch] flex-col gap-3 text-base leading-relaxed">
                  {section.text ? <p className="text-pretty">{section.text}</p> : null}
                  {section.steps ? (
                    <ol className="flex flex-col gap-2">
                      {section.steps.map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tabular-nums"
                          >
                            {i + 1}
                          </span>
                          <span className="min-w-0 text-pretty">{step}</span>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  {section.hint ? (
                    <p className="flex gap-3 rounded-xl bg-muted px-4 py-3 text-pretty">
                      <LightbulbIcon
                        className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                        aria-hidden
                      />
                      <span>
                        <span className="sr-only">{t("hint")}: </span>
                        {section.hint}
                      </span>
                    </p>
                  ) : null}
                  {section.href && section.href !== SELF ? (
                    <Link
                      href={section.href}
                      className="link inline-flex w-fit items-center gap-1 text-base font-medium"
                      data-testid={`guide-open-${section.id}`}
                    >
                      {t("open")}
                      <ArrowUpRightIcon className="size-4" aria-hidden />
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
