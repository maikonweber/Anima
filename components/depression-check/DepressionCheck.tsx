"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { localizedPath, type Locale } from "@/lib/i18n/config";
import {
  BAND_COLORS,
  BAND_ORDER,
  BAND_STARTS,
  MAX_SCORE,
  SAFETY_ITEM_INDEX,
  RETAKE_DAYS,
  bandForScore,
  getDepressionCheckCopy,
} from "@/lib/depression-check/data";
import { ANXIETY_CHECK_PATH } from "@/lib/anxiety-check/data";
import {
  addDepressionEntry,
  clearDepressionEntries,
  getDepressionCheckServerSnapshot,
  getDepressionCheckSnapshot,
  parseDepressionEntries,
  removeDepressionEntry,
  subscribeDepressionCheck,
} from "./depression-check-store";

const DAY_MS = 24 * 60 * 60 * 1000;

const btnPrimary =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-[var(--home-accent,#c45c4a)] hover:bg-[var(--home-accent-hover,#a84838)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--home-accent,#c45c4a)] disabled:opacity-50 disabled:cursor-not-allowed";
const btnGhost =
  "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium border border-foreground/15 text-foreground/75 hover:bg-foreground/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/30";

export function DepressionCheck({ locale }: { locale: Locale }) {
  const t = getDepressionCheckCopy(locale);
  const total = t.items.length;
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(total).fill(null));
  const [difficulty, setDifficulty] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [copiedFlash, setCopiedFlash] = useState(false);
  const resultRef = useRef<HTMLElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const raw = useSyncExternalStore(
    subscribeDepressionCheck,
    getDepressionCheckSnapshot,
    getDepressionCheckServerSnapshot,
  );
  const entries = useMemo(() => parseDepressionEntries(raw), [raw]);

  const answered = answers.filter((a) => a !== null).length;
  const complete = answered === total;
  const score = answers.reduce<number>((sum, a) => sum + (a ?? 0), 0);
  const band = bandForScore(score);
  const bandCopy = t.bands[band];
  // Pergunta 9 (pensamentos de morte/autolesão): qualquer resposta > 0 mostra apoio imediato.
  const safetyFlag = (answers[SAFETY_ITEM_INDEX] ?? 0) > 0;

  const dateFmt = useMemo(
    () => new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short", year: "numeric" }),
    [locale],
  );

  // Momento em que a página abriu (estável entre renders).
  const [openedAt] = useState(() => Date.now());
  const last = entries[0];
  const retakeDue = last ? openedAt - last.ts >= RETAKE_DAYS * DAY_MS : false;

  function answer(i: number, v: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
    });
    setSavedFlash(false);
    setCopiedFlash(false);
  }

  function reveal() {
    if (!complete) return;
    setShowResult(true);
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      resultRef.current?.focus({ preventScroll: true });
    });
  }

  function restart() {
    setAnswers(Array(total).fill(null));
    setDifficulty(null);
    setShowResult(false);
    setSavedFlash(false);
    setCopiedFlash(false);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function save() {
    if (!complete || savedFlash) return;
    addDepressionEntry(score);
    setSavedFlash(true);
  }

  async function copy() {
    if (!complete) return;
    try {
      await navigator.clipboard.writeText(t.copyText(score, bandCopy.label, dateFmt.format(new Date())));
      setCopiedFlash(true);
    } catch {
      setCopiedFlash(false);
    }
  }

  return (
    <div className="space-y-8" data-testid="depression-check" ref={topRef}>
      {retakeDue && !showResult && (
        <p className="rounded-xl bg-foreground/[0.05] px-4 py-3 text-sm text-foreground/70">{t.retakeNow}</p>
      )}

      <section aria-labelledby="dc-question" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="dc-question" className="text-lg font-semibold text-foreground/85 max-w-2xl">
            {t.question}
          </h2>
          <p className="text-xs font-medium text-foreground/50" aria-live="polite">
            {t.progress(answered, total)}
          </p>
        </div>
        <div
          className="h-1.5 w-full rounded-full bg-foreground/[0.08] overflow-hidden"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={answered}
          aria-label={t.progress(answered, total)}
        >
          <div
            className="h-full rounded-full bg-[var(--home-accent,#c45c4a)] transition-[width] duration-300"
            style={{ width: `${(answered / total) * 100}%` }}
          />
        </div>

        <ol className="space-y-4">
          {t.items.map((item, i) => (
            <li key={item}>
              <fieldset className="rounded-xl border border-foreground/10 p-4">
                <legend className="px-1 text-sm font-semibold text-foreground/85">
                  {i + 1}. {item}
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {t.options.map((opt, v) => {
                    const id = `dc-q${i}-o${v}`;
                    const active = answers[i] === v;
                    return (
                      <label
                        key={opt}
                        htmlFor={id}
                        className={`flex cursor-pointer items-center justify-center rounded-lg border px-2 py-2 text-center text-xs sm:text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--home-accent,#c45c4a)] ${
                          active
                            ? "border-[var(--home-accent,#c45c4a)] bg-[var(--home-accent,#c45c4a)] text-white font-semibold"
                            : "border-foreground/15 text-foreground/70 hover:bg-foreground/[0.04]"
                        }`}
                      >
                        <input
                          id={id}
                          type="radio"
                          name={`dc-q${i}`}
                          value={v}
                          checked={active}
                          onChange={() => answer(i, v)}
                          className="sr-only"
                        />
                        {opt}
                      </label>
                    );
                  })}
                </div>
                {i === SAFETY_ITEM_INDEX && safetyFlag && (
                  <p role="status" className="mt-3 rounded-lg bg-[var(--home-accent,#c45c4a)]/[0.08] px-3 py-2 text-xs sm:text-sm text-foreground/75">
                    {t.safetyInline}{" "}
                    <a href="tel:188" className="font-semibold underline">188</a>
                  </p>
                )}
              </fieldset>
            </li>
          ))}
        </ol>

        <fieldset className="rounded-xl border border-dashed border-foreground/15 p-4">
          <legend className="px-1 text-sm font-medium text-foreground/70">{t.difficultyQuestion}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {t.difficultyOptions.map((opt, v) => (
              <label
                key={opt}
                className={`flex cursor-pointer items-center justify-center rounded-lg border px-2 py-2 text-center text-xs sm:text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-foreground/30 ${
                  difficulty === v
                    ? "border-foreground/50 bg-foreground/[0.08] font-semibold text-foreground/85"
                    : "border-foreground/15 text-foreground/65 hover:bg-foreground/[0.04]"
                }`}
              >
                <input
                  type="radio"
                  name="dc-difficulty"
                  value={v}
                  checked={difficulty === v}
                  onChange={() => setDifficulty(v)}
                  className="sr-only"
                />
                {opt}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={reveal} disabled={!complete} className={btnPrimary}>
            {t.seeResult}
          </button>
          {!complete && <p className="text-xs text-foreground/50">{t.answerAllHint}</p>}
        </div>
        <p className="text-xs text-foreground/45">{t.notDiagnosis}</p>
      </section>

      {showResult && complete && (
        <section
          ref={resultRef}
          tabIndex={-1}
          aria-labelledby="dc-result"
          aria-live="polite"
          data-testid="depression-result"
          className="rounded-2xl border border-foreground/10 bg-[var(--home-panel,#fff)] p-5 sm:p-6 space-y-5 outline-none"
          style={{ borderTop: `4px solid ${BAND_COLORS[band]}` }}
        >
          <div>
            <h2 id="dc-result" className="text-xs uppercase tracking-wide text-foreground/45">
              {t.resultTitle}
            </h2>
            <p className="text-2xl font-bold text-foreground/90">
              {bandCopy.label}{" "}
              <span className="text-base font-medium" style={{ color: BAND_COLORS[band] }}>
                · {t.scoreLabel(score, MAX_SCORE)}
              </span>
            </p>
          </div>

          {safetyFlag && (
            <div
              role="alert"
              data-testid="depression-safety-alert"
              className="rounded-xl border border-[var(--home-accent,#c45c4a)]/40 bg-[var(--home-accent,#c45c4a)]/[0.08] p-4 space-y-3"
            >
              <h3 className="text-base font-semibold text-foreground/90">{t.safetyAlertTitle}</h3>
              <p className="text-sm text-foreground/75 leading-relaxed">{t.safetyAlertBody}</p>
              <div className="flex flex-wrap gap-3">
                <a href="tel:188" className={btnPrimary}>
                  {t.safetyAlertCall}
                </a>
                <a href="https://cvv.org.br/" target="_blank" rel="noopener noreferrer" className={btnGhost}>
                  cvv.org.br
                </a>
              </div>
            </div>
          )}

          <div aria-hidden="true" className="space-y-1">
            <div className="relative flex h-2.5 w-full overflow-hidden rounded-full">
              {BAND_ORDER.map((id, idx) => {
                const end = idx + 1 < BAND_ORDER.length ? BAND_STARTS[BAND_ORDER[idx + 1]] : MAX_SCORE + 1;
                return (
                  <span
                    key={id}
                    className="h-full"
                    style={{ width: `${((end - BAND_STARTS[id]) / (MAX_SCORE + 1)) * 100}%`, background: BAND_COLORS[id] }}
                  />
                );
              })}
            </div>
            <div className="relative h-3">
              <span
                className="absolute -top-0.5 h-0 w-0 -translate-x-1/2 border-x-[6px] border-b-[8px] border-x-transparent border-b-foreground/70"
                style={{ left: `${((score + 0.5) / (MAX_SCORE + 1)) * 100}%` }}
              />
            </div>
          </div>

          <p className="text-sm text-foreground/70 leading-relaxed">{bandCopy.summary}</p>

          <div>
            <h3 className="text-sm font-semibold text-foreground/80">{t.nextStepsTitle}</h3>
            <ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-foreground/65">
              {bandCopy.nextSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-foreground/50">{t.professionalNote}</p>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={save} className={btnPrimary} disabled={savedFlash}>
              {savedFlash ? t.saved : t.save}
            </button>
            <button type="button" onClick={copy} className={btnGhost}>
              {copiedFlash ? t.copied : t.copy}
            </button>
            <button type="button" onClick={restart} className={btnGhost}>
              {t.restart}
            </button>
          </div>

          {savedFlash && last && (
            <p className="text-xs text-foreground/55">
              {t.retakeHint(dateFmt.format(new Date(last.ts + RETAKE_DAYS * DAY_MS)))}
            </p>
          )}

          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-anima-violet">
            <Link href={localizedPath(locale, ANXIETY_CHECK_PATH)} className="hover:underline">
              {t.links.anxiety}
            </Link>
            <Link href={localizedPath(locale, "/resources")} className="hover:underline">
              {t.links.resources}
            </Link>
            <Link href={localizedPath(locale, "/register")} className="hover:underline">
              {t.links.diary}
            </Link>
          </nav>
        </section>
      )}

      <section aria-labelledby="dc-history" className="space-y-3">
        <h2 id="dc-history" className="text-lg font-semibold text-foreground/85">
          {t.historyTitle}
        </h2>
        <p className="text-xs text-foreground/45">{t.historyPrivacy}</p>
        {entries.length === 0 ? (
          <p className="text-sm text-foreground/50">{t.historyEmpty}</p>
        ) : (
          <>
            <ul className="divide-y divide-foreground/[0.08] rounded-xl border border-foreground/10">
              {entries.slice(0, 12).map((e, idx) => {
                const b = bandForScore(e.score);
                const prev = entries[idx + 1];
                const diff = prev ? e.score - prev.score : null;
                return (
                  <li key={e.id} className="flex items-center gap-3 px-4 py-3 text-sm">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: BAND_COLORS[b] }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground/85">
                        {e.score}/{MAX_SCORE}{" "}
                        <span className="font-normal text-foreground/55">· {t.bands[b].label}</span>
                      </p>
                      <p className="text-xs text-foreground/40">
                        {dateFmt.format(new Date(e.ts))}
                        {diff !== null && (
                          <>
                            {" · "}
                            {diff > 0 ? t.trendUp(diff) : diff < 0 ? t.trendDown(-diff) : t.trendSame}
                          </>
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDepressionEntry(e.id)}
                      className="text-xs text-foreground/45 hover:text-foreground/80 underline-offset-2 hover:underline"
                    >
                      {t.removeEntry}
                    </button>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                if (window.confirm(t.clearConfirm)) clearDepressionEntries();
              }}
              className="text-xs text-foreground/50 hover:text-foreground/80 underline"
            >
              {t.clearHistory}
            </button>
          </>
        )}
      </section>
    </div>
  );
}
