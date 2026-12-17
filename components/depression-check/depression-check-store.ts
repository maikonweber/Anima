/** Histórico do teste de depressão (PHQ-9) — só no navegador (localStorage), nunca enviado. */

export interface DepressionCheckEntry {
  id: string;
  ts: number;
  score: number;
}

const KEY = "emotivecare:phq9:v1";
const MAX_ENTRIES = 26;
const EMPTY = "[]";
const listeners = new Set<() => void>();

export function subscribeDepressionCheck(callback: () => void): () => void {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function getDepressionCheckSnapshot(): string {
  try {
    return window.localStorage.getItem(KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

export function getDepressionCheckServerSnapshot(): string {
  return EMPTY;
}

export function parseDepressionEntries(raw: string): DepressionCheckEntry[] {
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (e): e is DepressionCheckEntry =>
        !!e &&
        typeof e === "object" &&
        typeof (e as DepressionCheckEntry).id === "string" &&
        typeof (e as DepressionCheckEntry).ts === "number" &&
        typeof (e as DepressionCheckEntry).score === "number" &&
        (e as DepressionCheckEntry).score >= 0 &&
        (e as DepressionCheckEntry).score <= 27,
    );
  } catch {
    return [];
  }
}

function write(entries: DepressionCheckEntry[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  } catch {
    // Armazenamento indisponível (modo privado/cota) — segue sem histórico.
  }
  listeners.forEach((l) => l());
}

export function addDepressionEntry(score: number): void {
  const current = parseDepressionEntries(getDepressionCheckSnapshot());
  const ts = Date.now();
  write([{ id: `${ts}-${Math.random().toString(36).slice(2, 8)}`, ts, score }, ...current]);
}

export function removeDepressionEntry(id: string): void {
  write(parseDepressionEntries(getDepressionCheckSnapshot()).filter((e) => e.id !== id));
}

export function clearDepressionEntries(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}
