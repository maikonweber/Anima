import type { CoreEmotionId } from "@/lib/emotion-wheel/data";

/** Histórico da roda das emoções — só no navegador (localStorage), nunca enviado. */

export interface EmotionWheelEntry {
  id: string;
  ts: number;
  core: CoreEmotionId;
  nuance: number;
  intensity: number;
  note?: string;
}

const KEY = "emotivecare:emotion-wheel:v1";
const MAX_ENTRIES = 30;
const EMPTY = "[]";
const listeners = new Set<() => void>();

export function subscribeEmotionWheel(callback: () => void): () => void {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function getEmotionWheelSnapshot(): string {
  try {
    return window.localStorage.getItem(KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

export function getEmotionWheelServerSnapshot(): string {
  return EMPTY;
}

export function parseEntries(raw: string): EmotionWheelEntry[] {
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (e): e is EmotionWheelEntry =>
        !!e &&
        typeof e === "object" &&
        typeof (e as EmotionWheelEntry).ts === "number" &&
        typeof (e as EmotionWheelEntry).core === "string" &&
        typeof (e as EmotionWheelEntry).nuance === "number" &&
        typeof (e as EmotionWheelEntry).intensity === "number",
    );
  } catch {
    return [];
  }
}

function write(entries: EmotionWheelEntry[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  } catch {
    // Armazenamento indisponível (modo privado/cota) — segue sem histórico.
  }
  listeners.forEach((l) => l());
}

export function addEmotionWheelEntry(entry: Omit<EmotionWheelEntry, "id" | "ts">): void {
  const current = parseEntries(getEmotionWheelSnapshot());
  const ts = Date.now();
  write([{ ...entry, ts, id: `${ts}-${Math.random().toString(36).slice(2, 8)}` }, ...current]);
}

export function removeEmotionWheelEntry(id: string): void {
  write(parseEntries(getEmotionWheelSnapshot()).filter((e) => e.id !== id));
}

export function clearEmotionWheelEntries(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}
