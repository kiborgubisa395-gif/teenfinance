"use client";
import Link from "./site-link";
import { useEffect, useState } from "react";
import { sections, hasStorageError, type Section } from "@/lib/model";
import { Context, makeWorkspace, useData } from "./ui";
import { Dashboard, Analytics } from "./overview";
import { Wallet, Transactions, Goals } from "./finance";
import { Academy, Challenges, Profile } from "./learning";
import { tr, type Word } from "@/lib/i18n";
import { SectionIcon } from "./visuals";

const views = { dashboard: Dashboard, wallet: Wallet, transactions: Transactions, goals: Goals,
  academy: Academy, challenges: Challenges, analytics: Analytics, profile: Profile };
export const hrefFor = (section: Section) => section === "dashboard" ? "/finance" : "/" + section;

export default function Workspace({ section }: { section: Section }) {
  const s = useData();
  const [notice, setNotice] = useState<Word | null>(null);
  const ctx = makeWorkspace(s, setNotice);
  const View = views[section];
  useEffect(() => { document.documentElement.lang = s.profile.language; }, [s.profile.language]);
  return <Context.Provider value={ctx}>
    <div className="workspace-shell min-h-screen text-slate-900">
      <aside className="sidebar border-b lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-r lg:border-b-0">
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="brand-mark grid h-11 w-11 place-items-center rounded-2xl bg-emerald-500 text-2xl font-bold text-white">↗</div>
          <div><Link href="/" className="text-xl font-bold tracking-tight text-white">TeenFuture</Link><div className="text-xs text-slate-300">TeenFinance</div></div>
        </div>
        <nav aria-label={ctx.t("menu")} className="flex gap-2 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
          {sections.map(item => <Link key={item} href={hrefFor(item)} aria-current={section === item ? "page" : undefined}
            className={"flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition " +
              (section === item ? "bg-emerald-300 text-emerald-950" : "text-slate-300 hover:bg-slate-800 hover:text-white")}>
            <SectionIcon section={item} />{ctx.t(item)}
          </Link>)}
        </nav>
        <div className="hidden px-5 pt-6 text-xs text-slate-400 lg:block">{ctx.t("virtual")}</div>
      </aside>
      <main className="min-w-0 lg:ml-64">
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-8 md:py-8">
          <Link href="/" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50">
            <span aria-hidden="true">←</span> {tr(["На главную TeenFuture", "TeenFuture bosh sahifasiga", "TeenFuture home"], s.profile.language)}
          </Link>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">{ctx.t("virtual")}</span>
            <Link href={hrefFor("profile")} className="rounded-full bg-white/70 px-3 py-1.5 text-sm font-semibold text-slate-800">{s.profile.avatar} {s.profile.name || ctx.t("profile")}</Link>
          </div>
          {(notice || hasStorageError()) && <div role="alert" className="flex justify-between gap-3 rounded-xl bg-red-50 p-3 text-red-800">
            <span>{ctx.t(notice || "storageError")}</span><button onClick={() => setNotice(null)} aria-label={ctx.t("cancel")}>×</button>
          </div>}
          <div key={section} className="page-enter space-y-6"><View /></div>
        </div>
      </main>
    </div>
  </Context.Provider>;
}
