/** Histórico do teste de ansiedade (GAD-7) — só no navegador (localStorage), nunca enviado. */

export interface AnxietyCheckEntry {
  id: string;
  ts: number;
  score: number;
}

const KEY = "emotivecare:gad7:v1";
const MAX_ENTRIES = 26;
const EMPTY = "[]";
const listeners = new Set<() => void>();

export function subscribeAnxietyCheck(callback: () => void): () => void {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function getAnxietyCheckSnapshot(): string {
  try {
    return window.localStorage.getItem(KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

export function getAnxietyCheckServerSnapshot(): string {
  return EMPTY;
}

export function parseAnxietyEntries(raw: string): AnxietyCheckEntry[] {
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (e): e is AnxietyCheckEntry =>
        !!e &&
        typeof e === "object" &&
        typeof (e as AnxietyCheckEntry).id === "string" &&
        typeof (e as AnxietyCheckEntry).ts === "number" &&
        typeof (e as AnxietyCheckEntry).score === "number" &&
        (e as AnxietyCheckEntry).score >= 0 &&
        (e as AnxietyCheckEntry).score <= 21,
    );
  } catch {
    return [];
  }
}

function write(entries: AnxietyCheckEntry[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  } catch {
    // Armazenamento indisponível (modo privado/cota) — segue sem histórico.
  }
  listeners.forEach((l) => l());
}

export function addAnxietyEntry(score: number): void {
  const current = parseAnxietyEntries(getAnxietyCheckSnapshot());
  const ts = Date.now();
  write([{ id: `${ts}-${Math.random().toString(36).slice(2, 8)}`, ts, score }, ...current]);
}

export function removeAnxietyEntry(id: string): void {
  write(parseAnxietyEntries(getAnxietyCheckSnapshot()).filter((e) => e.id !== id));
}

export function clearAnxietyEntries(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}
