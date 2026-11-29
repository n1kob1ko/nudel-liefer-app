import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { GuideView } from "@/components/admin/guide-view";
import { HelpChat, type HelpSectionIndex } from "@/components/admin/help-chat";
import { PageHeader } from "@/components/admin/page-header";
import { LoadingSkeleton } from "@/components/shared/states";
import { getGuide, numberedSections } from "@/lib/guide";
import { requirePageActor } from "@/server/auth/page-guards";

async function Guarded({ locale }: { locale: string }) {
  // Defence in depth behind the proxy and the admin layout.
  await requirePageActor("admin", locale);
  const t = await getTranslations({ locale, namespace: "admin.help" });
  const guide = getGuide(locale);
  // The chat only needs number and title of a section for its links, not the guide text.
  const index: HelpSectionIndex = Object.fromEntries(
    numberedSections(guide).map((section) => [
      section.id,
      { number: section.number, title: section.title },
    ]),
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t("title")} />
      {/* Phone and tablet: the chat first, then the guide. From 1280 px the chat stands on the
          right and stays in view while the guide scrolls. */}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-start">
        <div className="xl:col-start-2 xl:row-start-1 xl:sticky xl:top-20">
          <HelpChat sections={index} />
        </div>
        <div className="min-w-0 xl:col-start-1 xl:row-start-1">
          <GuideView guide={guide} />
        </div>
      </div>
    </div>
  );
}

/** The complete guide with a help chat that answers from it (NUD-217). Office only. */
export default async function Page({ params }: PageProps<"/[locale]/admin/help">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <Guarded locale={locale} />
    </Suspense>
  );
}
