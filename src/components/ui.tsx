"use client";
import { createContext, useContext, useSyncExternalStore } from "react";
import type { ReactNode, InputHTMLAttributes } from "react";
import { snapshot, subscribe, serverSnapshot, commit, validLedger, type State, type Language } from "@/lib/model";
import { translator, tr, locale, type Text, type Word } from "@/lib/i18n";

type Workspace = {
  s: State; lang: Language; t: (key: Word) => string; text: (v: Text) => string;
  money: (n: number) => string; write: (next: State) => boolean;
  notice: (key: Word) => void;
};
export const Context = createContext<Workspace | null>(null);
export function useWorkspace() {
  const value = useContext(Context);
  if (!value) throw new Error("Workspace provider required");
  return value;
}
export function useData() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
export function makeWorkspace(s: State, notice: (key: Word) => void): Workspace {
  const lang = s.profile.language;
  return {
    s, lang, t: translator(lang), text: v => tr(v, lang),
    money: n => new Intl.NumberFormat(locale[lang]).format(n) + " UZS",
    notice,
    write: next => {
      if (!validLedger(next)) { notice("ledgerError"); return false; }
      if (!commit(next)) notice("storageError");
      return true;
    },
  };
}
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={"finance-card rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6 " + className}>{children}</section>;
}
export const button = "rounded-xl bg-emerald-600 px-4 py-2.5 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50";
export const secondary = "rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-medium text-slate-700 transition hover:bg-slate-50";
export const input = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block space-y-1.5"><span className="block text-sm font-semibold text-slate-700">{label}</span>{children}</label>;
}
export function NumberInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} type="number" min="1" step="1" required className={input} />;
}
export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500">{children}</p>;
}
export function Bar({ value, label }: { value: number; label: string }) {
  const pct = Math.max(0, Math.min(100, value));
  return <div role="progressbar" aria-label={label} aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}
    className="h-3 overflow-hidden rounded-full bg-slate-100"><div className="progress-fill h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500" style={{ width: pct + "%" }} /></div>;
}
export function Title({ title, subtitle }: { title: string; subtitle?: string }) {
  return <div className="mb-6"><h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">{title}</h1>{subtitle && <p className="mt-2 text-slate-500">{subtitle}</p>}</div>;
}
