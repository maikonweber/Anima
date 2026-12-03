import type { Metadata } from "next";
import Link from "next/link";
import { MarketingChrome } from "@/components/marketing/MarketingChrome";
import { EmotionWheel } from "@/components/emotion-wheel/EmotionWheel";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbListSchema, faqSchema } from "@/components/seo/schema";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getRequestLocale } from "@/lib/i18n/get-request-locale";
import { localizedPath } from "@/lib/i18n/config";
import { buildMarketingMetadata } from "@/lib/seo/page-metadata";
import {
  CORE_COLORS,
  CORE_ORDER,
  EMOTION_WHEEL_PATH,
  getEmotionWheelCopy,
} from "@/lib/emotion-wheel/data";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getEmotionWheelCopy(locale);
  return buildMarketingMetadata({
    title: t.meta.title,
    description: t.meta.description,
    path: EMOTION_WHEEL_PATH,
    locale,
    keywords: t.meta.keywords,
  });
}

/** Página pública (sem login, sem backend): roda das emoções com histórico local. */
export default async function EmotionWheelPage() {
  const locale = await getRequestLocale();
  const dict = getDictionary(locale);
  const t = getEmotionWheelCopy(locale);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbListSchema([
            { name: dict.common.home, path: localizedPath(locale, "/") },
            { name: t.breadcrumb, path: localizedPath(locale, EMOTION_WHEEL_PATH) },
          ]),
          faqSchema(t.faq),
        ]}
      />
      <MarketingChrome locale={locale}>
        <article className="space-y-12">
          <header className="space-y-3">
            <h1 className="text-3xl font-bold text-foreground/90">{t.h1}</h1>
            <p className="text-sm sm:text-base text-foreground/60 leading-relaxed max-w-2xl">
              {t.intro}
            </p>
            <p className="inline-flex rounded-full bg-foreground/[0.05] px-3 py-1 text-xs font-medium text-foreground/60">
              🔒 {t.privacyBadge}
            </p>
          </header>

          <EmotionWheel locale={locale} />

          <section aria-labelledby="ew-how" className="space-y-3">
            <h2 id="ew-how" className="text-xl font-semibold text-foreground/85">
              {t.howTitle}
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground/65 leading-relaxed">
              {t.howSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="ew-why" className="space-y-3">
            <h2 id="ew-why" className="text-xl font-semibold text-foreground/85">
              {t.whyTitle}
            </h2>
            {t.whyBody.map((p) => (
              <p key={p} className="text-sm text-foreground/65 leading-relaxed">
                {p}
              </p>
            ))}
          </section>

          <section aria-labelledby="ew-all" className="space-y-4">
            <h2 id="ew-all" className="text-xl font-semibold text-foreground/85">
              {t.allTitle}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {CORE_ORDER.map((id) => {
                const e = t.emotions[id];
                return (
                  <div
                    key={id}
                    className="rounded-xl border border-foreground/10 p-4"
                    style={{ borderLeft: `4px solid ${CORE_COLORS[id]}` }}
                  >
                    <h3 className="font-semibold text-foreground/85">{e.label}</h3>
                    <p className="mt-1 text-sm text-foreground/60">{e.nuances.join(" · ")}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="ew-faq" className="space-y-3">
            <h2 id="ew-faq" className="text-xl font-semibold text-foreground/85">
              {t.faqTitle}
            </h2>
            {t.faq.map((f) => (
              <details key={f.question} className="rounded-xl border border-foreground/10 px-4 py-3">
                <summary className="cursor-pointer font-medium text-foreground/80">
                  {f.question}
                </summary>
                <p className="mt-2 text-sm text-foreground/60 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </section>

          <aside
            aria-labelledby="ew-safety"
            className="rounded-xl border border-[var(--home-accent,#c45c4a)]/30 bg-[var(--home-accent,#c45c4a)]/[0.06] p-4"
          >
            <h2 id="ew-safety" className="text-sm font-semibold text-foreground/85">
              {t.safetyTitle}
            </h2>
            <p className="mt-1 text-sm text-foreground/65 leading-relaxed">{t.safetyBody}</p>
          </aside>

          <section className="rounded-2xl border border-foreground/10 p-6 text-center space-y-3">
            <h2 className="text-xl font-semibold text-foreground/85">{t.ctaTitle}</h2>
            <p className="text-sm text-foreground/60 max-w-lg mx-auto">{t.ctaBody}</p>
            <Link
              href={localizedPath(locale, "/")}
              className="inline-flex rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-[var(--home-accent,#c45c4a)] hover:bg-[var(--home-accent-hover,#a84838)]"
            >
              {t.ctaButton}
            </Link>
          </section>

          <nav className="flex flex-wrap gap-4 text-sm font-medium text-anima-violet">
            <Link href={localizedPath(locale, "/resources")} className="hover:underline">
              {t.moreLinks.resources}
            </Link>
            <Link href={localizedPath(locale, "/blog")} className="hover:underline">
              {t.moreLinks.blog}
            </Link>
            <Link href={localizedPath(locale, "/faq")} className="hover:underline">
              {t.moreLinks.faq}
            </Link>
          </nav>
        </article>
      </MarketingChrome>
    </>
  );
}
