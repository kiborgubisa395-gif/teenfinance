export type Language = "ru" | "uz" | "en";
export type Section = "dashboard" | "wallet" | "transactions" | "goals" | "academy" | "challenges" | "analytics" | "profile";
export type TransactionKind = "income" | "expense" | "save" | "release";
export type Transaction = {
  id: string; kind: TransactionKind; amount: number; category: string;
  date: string; description: string; goalId?: string;
};
export type Goal = { id: string; name: string; target: number };
export type State = {
  version: 2; transactions: Transaction[]; goals: Goal[];
  profile: { name: string; avatar: string; language: Language };
  lessons: string[]; quizzes: string[]; daily: string[];
  explore?: {
    lessons: Record<string, { started: boolean; explored: boolean; complete: boolean }>;
    recent: string[];
  };
  tech?: {
    lessons: Record<string, { started: boolean; exercise: boolean; answer?: number; complete: boolean }>;
    recent: string[];
    projects: Record<string, number[]>;
  };
  careerChecklist?: string[];
  careerAnswers?: number[];
  careerRegion?: "any" | "uz" | "abroad";
  savedUniversities?: string[];
  savedScholarships?: string[];
  recentUniversities?: string[];
  careerPlan?: {
    countries: string[]; major: string; year: string; grade: string;
    english: string; aid: boolean; languageExam: boolean; sat: boolean; completed: string[];
  };
  examProgress?: string[];
};
export const sections: Section[] = ["dashboard", "wallet", "transactions", "goals", "academy", "challenges", "analytics", "profile"];
export const storageKey = "teenfinance-platform-v2";
const legacyKey = "teenfinance-money";
export const today = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
};
export const id = () => globalThis.crypto.randomUUID();
export const positive = (n: number) => Number.isSafeInteger(n) && n > 0 && n <= 1000000000000;
export const balance = (s: State) => s.transactions.reduce((n, t) =>
  n + (t.kind === "income" || t.kind === "release" ? t.amount : -t.amount), 0);
export const savedFor = (s: State, goalId: string) => s.transactions.reduce((n, t) =>
  n + (t.goalId === goalId ? t.kind === "save" ? t.amount : t.kind === "release" ? -t.amount : 0 : 0), 0);
export const xp = (s: State) => s.lessons.length * 20 + s.quizzes.length * 30 + s.daily.length * 10;
export const level = (s: State) => 1 + Math.floor(xp(s) / 100);
export const initialState: State = {
  version: 2,
  transactions: [{ id: "opening", kind: "income", amount: 500000, category: "opening", date: "", description: "" }],
  goals: [], profile: { name: "", avatar: "🌱", language: "ru" }, lessons: [], quizzes: [], daily: [],
};
export function validLedger(s: State): boolean {
  if (balance(s) < 0 || !Number.isSafeInteger(balance(s))) return false;
  const goalIds = new Set(s.transactions.filter(t => t.goalId).map(t => t.goalId!));
  return [...goalIds].every(g => {
    const saved = savedFor(s, g);
    return saved >= 0 && (s.goals.some(goal => goal.id === g) || saved === 0);
  });
}
export function migrate(raw: string | null): State {
  if (!raw) return structuredClone(initialState);
  try {
    const old = JSON.parse(raw);
    if (!Number.isSafeInteger(old.balance) || !Number.isSafeInteger(old.savings) ||
      old.balance < 0 || old.savings < 0 || old.balance + old.savings !== 500000) return structuredClone(initialState);
    const s = structuredClone(initialState);
    if (old.goal > 0 || old.savings > 0) {
      s.goals.push({ id: "legacy-goal", name: typeof old.goalName === "string" ? old.goalName : "", target: positive(old.goal) ? old.goal : 500000 });
      if (old.savings > 0) s.transactions.push({ id: "legacy-save", kind: "save", amount: old.savings, category: "saving", date: today(), description: "", goalId: "legacy-goal" });
    }
    return s;
  } catch { return structuredClone(initialState); }
}
let cached: State | undefined;
let storageError = false;
const listeners = new Set<() => void>();
export function snapshot(): State {
  if (typeof window === "undefined") return initialState;
  if (!cached) {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) as State : null;
      cached = parsed?.version === 2 && Array.isArray(parsed.transactions) && Array.isArray(parsed.goals) &&
        parsed.profile && Array.isArray(parsed.lessons) && Array.isArray(parsed.quizzes) && Array.isArray(parsed.daily)
        ? parsed : migrate(localStorage.getItem(legacyKey));
    } catch { cached = structuredClone(initialState); storageError = true; }
  }
  return cached;
}
export const serverSnapshot = () => initialState;
export function subscribe(listener: () => void) {
  listeners.add(listener);
  const sync = (event: StorageEvent) => {
    if (event.key === storageKey) { cached = undefined; listeners.forEach(fn => fn()); }
  };
  window.addEventListener("storage", sync);
  return () => { listeners.delete(listener); window.removeEventListener("storage", sync); };
}
export function commit(next: State): boolean {
  cached = next;
  try { localStorage.setItem(storageKey, JSON.stringify(next)); storageError = false; }
  catch { storageError = true; }
  listeners.forEach(fn => fn());
  return !storageError;
}
export const hasStorageError = () => storageError;
