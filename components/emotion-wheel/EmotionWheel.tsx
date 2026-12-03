"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n/config";
import {
  CORE_COLORS,
  CORE_ORDER,
  getEmotionWheelCopy,
  type CoreEmotionId,
} from "@/lib/emotion-wheel/data";
import {
  addEmotionWheelEntry,
  clearEmotionWheelEntries,
  getEmotionWheelServerSnapshot,
  getEmotionWheelSnapshot,
  parseEntries,
  removeEmotionWheelEntry,
  subscribeEmotionWheel,
} from "./emotion-wheel-store";

const OUTER = 150;
const INNER = 46;
const LABEL_R = 100;

function polar(r: number, angle: number): [number, number] {
  return [r * Math.cos(angle), r * Math.sin(angle)];
}

function slicePath(index: number, total: number): string {
  const step = (Math.PI * 2) / total;
  const a0 = index * step - Math.PI / 2;
  const a1 = a0 + step;
  const [x0, y0] = polar(OUTER, a0);
  const [x1, y1] = polar(OUTER, a1);
  const [x2, y2] = polar(INNER, a1);
  const [x3, y3] = polar(INNER, a0);
  const f = (n: number) => n.toFixed(2);
  return `M${f(x0)} ${f(y0)} A${OUTER} ${OUTER} 0 0 1 ${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} A${INNER} ${INNER} 0 0 0 ${f(x3)} ${f(y3)} Z`;
}

const btnPrimary =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-[var(--home-accent,#c45c4a)] hover:bg-[var(--home-accent-hover,#a84838)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--home-accent,#c45c4a)] disabled:opacity-50";
const btnGhost =
  "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium border border-foreground/15 text-foreground/75 hover:bg-foreground/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/30";

export function EmotionWheel({ locale }: { locale: Locale }) {
  const t = getEmotionWheelCopy(locale);
  const [core, setCore] = useState<CoreEmotionId | null>(null);
  const [nuance, setNuance] = useState<number | null>(null);
  const [intensity, setIntensity] = useState(3);
  const [note, setNote] = useState("");
  const [savedFlash, setSavedFlash] = useState(false);
  const [copiedFlash, setCopiedFlash] = useState(false);

  const raw = useSyncExternalStore(
    subscribeEmotionWheel,
    getEmotionWheelSnapshot,
    getEmotionWheelServerSnapshot,
  );
  const entries = useMemo(() => parseEntries(raw), [raw]);

  const top = useMemo(() => {
    const counts = new Map<string, { core: CoreEmotionId; nuance: number; n: number }>();
    for (const e of entries.slice(0, 20)) {
      const k = `${e.core}:${e.nuance}`;
      const cur = counts.get(k);
      counts.set(k, { core: e.core, nuance: e.nuance, n: (cur?.n ?? 0) + 1 });
    }
    let best: { core: CoreEmotionId; nuance: number; n: number } | null = null;
    for (const v of counts.values()) if (!best || v.n > best.n) best = v;
    return best && best.n >= 2 ? best : null;
  }, [entries]);

  const emotion = core ? t.emotions[core] : null;
  const feeling = emotion && nuance !== null ? emotion.nuances[nuance] : null;
  const intensityLabel = t.intensityLevels[intensity - 1] ?? "";

  const dateFmt = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }),
    [locale],
  );

  function pickCore(id: CoreEmotionId) {
    setCore(id);
    setNuance(null);
    setSavedFlash(false);
    setCopiedFlash(false);
  }

  function reset() {
    setCore(null);
    setNuance(null);
    setIntensity(3);
    setNote("");
    setSavedFlash(false);
    setCopiedFlash(false);
  }

  function save() {
    if (!core || nuance === null) return;
    addEmotionWheelEntry({
      core,
      nuance,
      intensity,
      note: note.trim().slice(0, 200) || undefined,
    });
    setSavedFlash(true);
    setNote("");
  }

  async function copy() {
    if (!emotion || !feeling) return;
    const text = t.copyText(feeling, emotion.label, intensityLabel);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFlash(true);
    } catch {
      setCopiedFlash(false);
    }
  }

  return (
    <div className="space-y-8" data-testid="emotion-wheel">
      <section aria-labelledby="ew-step1" className="space-y-4">
        <h2 id="ew-step1" className="text-lg font-semibold text-foreground/85">
          {t.step1}
        </h2>
        <div className="flex flex-col items-center gap-3">
          <svg
            viewBox="-160 -160 320 320"
            className="w-full max-w-[340px] h-auto select-none"
            role="group"
            aria-label={t.wheelAria}
          >
            {CORE_ORDER.map((id, i) => {
              const step = (Math.PI * 2) / CORE_ORDER.length;
              const mid = i * step - Math.PI / 2 + step / 2;
              const [lx, ly] = polar(LABEL_R, mid);
              const [dx, dy] = polar(8, mid);
              const active = core === id;
              const dim = core !== null && !active;
              return (
                <g
                  key={id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  aria-label={t.emotions[id].label}
                  onClick={() => pickCore(id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      pickCore(id);
                    }
                  }}
                  className="cursor-pointer outline-none focus-visible:[&>path]:stroke-[var(--home-ink,#152028)]"
                  style={{
                    transform: active ? `translate(${dx}px, ${dy}px)` : undefined,
                    transition: "transform 200ms ease, opacity 200ms ease",
                    opacity: dim ? 0.45 : 1,
                  }}
                >
                  <path
                    d={slicePath(i, CORE_ORDER.length)}
                    fill={CORE_COLORS[id]}
                    stroke="#fff"
                    strokeWidth={3}
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#fff"
                    fontSize={13}
                    fontWeight={700}
                    style={{ pointerEvents: "none" }}
                  >
                    {t.emotions[id].label}
                  </text>
                </g>
              );
            })}
            <circle r={INNER - 4} fill="var(--home-panel, #fff)" />
            <text
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={22}
              aria-hidden="true"
            >
              {core ? "✓" : "?"}
            </text>
          </svg>
          {!core && <p className="text-sm text-foreground/50">{t.pickCoreHint}</p>}
        </div>
      </section>

      {emotion && core && (
        <section aria-labelledby="ew-step2" className="space-y-3">
          <h2 id="ew-step2" className="text-lg font-semibold text-foreground/85">
            {t.step2(emotion.label)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {emotion.nuances.map((label, i) => {
              const active = nuance === i;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setNuance(i);
                    setSavedFlash(false);
                    setCopiedFlash(false);
                  }}
                  className="rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                  style={{
                    borderColor: CORE_COLORS[core],
                    background: active ? CORE_COLORS[core] : "transparent",
                    color: active ? "#fff" : "inherit",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {emotion && core && feeling && (
        <section
          aria-live="polite"
          className="rounded-2xl border border-foreground/10 bg-[var(--home-panel,#fff)] p-5 sm:p-6 space-y-5"
          style={{ borderTop: `4px solid ${CORE_COLORS[core]}` }}
        >
          <div>
            <p className="text-xs uppercase tracking-wide text-foreground/45">{t.selectedLabel}</p>
            <p className="text-2xl font-bold text-foreground/90">
              {feeling}{" "}
              <span className="text-base font-medium" style={{ color: CORE_COLORS[core] }}>
                · {emotion.label}
              </span>
            </p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 text-sm">
            <div>
              <dt className="font-semibold text-foreground/80">{t.signalTitle}</dt>
              <dd className="text-foreground/60 mt-1 leading-relaxed">{emotion.signal}</dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground/80">{t.helpsTitle}</dt>
              <dd className="text-foreground/60 mt-1 leading-relaxed">{emotion.helps}</dd>
            </div>
          </dl>
          <div className="rounded-xl bg-foreground/[0.04] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-foreground/50">
              {t.promptTitle}
            </p>
            <p className="mt-1 text-base italic text-foreground/80">“{emotion.prompt}”</p>
          </div>

          <div className="space-y-2">
            <label htmlFor="ew-intensity" className="block text-sm font-semibold text-foreground/80">
              {t.step3}{" "}
              <span className="font-normal text-foreground/60">— {intensityLabel}</span>
            </label>
            <input
              id="ew-intensity"
              type="range"
              min={1}
              max={5}
              step={1}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              aria-valuetext={intensityLabel}
              className="w-full max-w-sm"
              style={{ accentColor: CORE_COLORS[core] }}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="ew-note" className="block text-sm font-medium text-foreground/70">
              {t.noteLabel}
            </label>
            <input
              id="ew-note"
              type="text"
              maxLength={200}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.notePlaceholder}
              autoComplete="off"
              className="w-full rounded-xl border border-foreground/[0.12] bg-transparent px-3 py-2 text-sm text-foreground/80 placeholder:text-foreground/35 focus:outline-none focus:ring-2 focus:ring-foreground/20"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={save} className={btnPrimary}>
              {savedFlash ? t.saved : t.save}
            </button>
            <button type="button" onClick={copy} className={btnGhost}>
              {copiedFlash ? t.copied : t.copy}
            </button>
            <button type="button" onClick={reset} className={btnGhost}>
              {t.reset}
            </button>
          </div>
        </section>
      )}

      <section aria-labelledby="ew-history" className="space-y-3">
        <h2 id="ew-history" className="text-lg font-semibold text-foreground/85">
          {t.historyTitle}
        </h2>
        <p className="text-xs text-foreground/45">{t.historyPrivacy}</p>
        {top && (
          <p className="text-sm text-foreground/70">
            {t.topRecent(t.emotions[top.core]?.nuances[top.nuance] ?? "", top.n)}
          </p>
        )}
        {entries.length === 0 ? (
          <p className="text-sm text-foreground/50">{t.historyEmpty}</p>
        ) : (
          <>
            <ul className="divide-y divide-foreground/[0.08] rounded-xl border border-foreground/10">
              {entries.slice(0, 10).map((e) => {
                const em = t.emotions[e.core];
                if (!em) return null;
                return (
                  <li key={e.id} className="flex items-start gap-3 px-4 py-3 text-sm">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: CORE_COLORS[e.core] }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground/85">
                        {em.nuances[e.nuance] ?? em.label}{" "}
                        <span className="font-normal text-foreground/50">
                          · {em.label} · {t.intensityLevels[e.intensity - 1] ?? ""}
                        </span>
                      </p>
                      {e.note && <p className="text-foreground/60 break-words">{e.note}</p>}
                      <p className="text-xs text-foreground/40">{dateFmt.format(new Date(e.ts))}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeEmotionWheelEntry(e.id)}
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
                if (window.confirm(t.clearConfirm)) clearEmotionWheelEntries();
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
