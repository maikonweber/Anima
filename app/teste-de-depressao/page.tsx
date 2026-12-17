import type { Metadata } from "next";
import Link from "next/link";
import { MarketingChrome } from "@/components/marketing/MarketingChrome";
import { DepressionCheck } from "@/components/depression-check/DepressionCheck";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbListSchema, faqSchema } from "@/components/seo/schema";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getRequestLocale } from "@/lib/i18n/get-request-locale";
import { localizedPath } from "@/lib/i18n/config";
import { buildMarketingMetadata } from "@/lib/seo/page-metadata";
import {
  DEPRESSION_CHECK_PATH,
  BAND_COLORS,
  BAND_ORDER,
  getDepressionCheckCopy,
} from "@/lib/depression-check/data";
import { ANXIETY_CHECK_PATH, getAnxietyCheckCopy } from "@/lib/anxiety-check/data";
import { EMOTION_WHEEL_PATH, getEmotionWheelCopy } from "@/lib/emotion-wheel/data";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDepressionCheckCopy(locale);
  return buildMarketingMetadata({
    title: t.meta.title,
    description: t.meta.description,
    path: DEPRESSION_CHECK_PATH,
    locale,
    keywords: t.meta.keywords,
  });
}

/** Página pública (sem login, sem backend): teste de depressão PHQ-9 com histórico local. */
export default async function DepressionCheckPage() {
  const locale = await getRequestLocale();
  const dict = getDictionary(locale);
  const t = getDepressionCheckCopy(locale);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbListSchema([
            { name: dict.common.home, path: localizedPath(locale, "/") },
            { name: t.breadcrumb, path: localizedPath(locale, DEPRESSION_CHECK_PATH) },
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

          <DepressionCheck locale={locale} />

          <section aria-labelledby="dc-about" className="space-y-3">
            <h2 id="dc-about" className="text-xl font-semibold text-foreground/85">
              {t.aboutTitle}
            </h2>
            {t.aboutBody.map((p) => (
              <p key={p} className="text-sm text-foreground/65 leading-relaxed">
                {p}
              </p>
            ))}
          </section>

          <section aria-labelledby="dc-bands" className="space-y-4">
            <h2 id="dc-bands" className="text-xl font-semibold text-foreground/85">
              {t.bandsTitle}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {BAND_ORDER.map((id) => {
                const b = t.bands[id];
                return (
                  <div
                    key={id}
                    className="rounded-xl border border-foreground/10 p-4"
                    style={{ borderLeft: `4px solid ${BAND_COLORS[id]}` }}
                  >
                    <h3 className="font-semibold text-foreground/85">
                      {b.range} · {b.label}
                    </h3>
                    <p className="mt-1 text-sm text-foreground/60 leading-relaxed">{b.summary}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="dc-faq" className="space-y-3">
            <h2 id="dc-faq" className="text-xl font-semibold text-foreground/85">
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
            aria-labelledby="dc-safety"
            className="rounded-xl border border-[var(--home-accent,#c45c4a)]/30 bg-[var(--home-accent,#c45c4a)]/[0.06] p-4"
          >
            <h2 id="dc-safety" className="text-sm font-semibold text-foreground/85">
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
            <Link href={localizedPath(locale, ANXIETY_CHECK_PATH)} className="hover:underline">
              {getAnxietyCheckCopy(locale).footerLink}
            </Link>
            <Link href={localizedPath(locale, EMOTION_WHEEL_PATH)} className="hover:underline">
              {getEmotionWheelCopy(locale).footerLink}
            </Link>
            <Link href={localizedPath(locale, "/resources")} className="hover:underline">
              {t.links.resources}
            </Link>
            <Link href={localizedPath(locale, "/blog")} className="hover:underline">
              Blog
            </Link>
          </nav>

          <p className="text-xs text-foreground/40">{t.attribution}</p>
        </article>
      </MarketingChrome>
    </>
  );
}
