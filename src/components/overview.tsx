 "use client";
import Link from "./site-link";
import { balance, level, savedFor, xp, type Transaction } from "@/lib/model";
import { categoryLabel } from "@/lib/categories";
import { Bar, Card, Empty, Title, secondary, useWorkspace } from "./ui";
import { Recent } from "./finance";
import { WalletIllustration } from "./visuals";

const total = (items: Transaction[]) => items.reduce((n, x) => n + x.amount, 0);
export function Dashboard() {
  const { s, t, money } = useWorkspace();
  const saved = s.goals.reduce((n, g) => n + savedFor(s, g.id), 0);
  return <>
    <section className="finance-hero relative overflow-hidden rounded-3xl p-6 text-white shadow-xl md:p-10">
      <div className="hero-grid" aria-hidden="true" />
      <div className="relative grid items-center gap-4 md:grid-cols-[1fr_0.75fr]">
        <div><p className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold text-emerald-200"><span className="hero-dot" />{t("subtitle")}</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">{t("dashboard")}</h1>
          <p className="mt-3 text-slate-300">{t("slogan")}</p>
          <p className="mt-8 text-sm text-slate-300">{t("balance")}</p>
          <p className="mt-1 text-3xl font-bold tracking-tight md:text-5xl">{money(balance(s))}</p>
          <Link href="/wallet" className="hero-link mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-300 px-4 py-2.5 font-semibold text-emerald-950">{t("wallet")} <span aria-hidden="true">→</span></Link>
        </div>
        <WalletIllustration />
      </div>
    </section>
    <div className="grid gap-5 md:grid-cols-2">
      <Card><h2 className="text-xl font-bold">{t("savings")}</h2><p className="my-4 text-3xl font-bold">{money(saved)}</p>
        {s.goals.length ? s.goals.map(g => <div key={g.id} className="mb-4"><p className="mb-2 font-medium">{g.name || t("goal")}</p>
          <Bar value={savedFor(s, g.id) / g.target * 100} label={t("progress")} />
          <p className="mt-1 text-sm text-slate-500">{money(savedFor(s, g.id))} / {money(g.target)}</p></div>)
          : <Empty>{t("noGoals")}</Empty>}
        <Link href="/goals" className={secondary + " mt-4 inline-block"}>{t("goals")} →</Link>
      </Card>
      <Card><h2 className="text-xl font-bold">{t("academy")}</h2>
        <p className="mt-4 text-3xl font-bold">{t("level")} {level(s)}</p>
        <p className="my-3 text-emerald-700">{xp(s)} XP</p><Bar value={xp(s) % 100} label={t("progress")} />
        <p className="mt-3 text-sm text-slate-500">{t("lessons")}: {s.lessons.length} / 6</p>
        <Link href="/academy" className={secondary + " mt-4 inline-block"}>{t("start")} →</Link>
      </Card>
    </div>
    <Card><h2 className="text-xl font-bold">{t("aboutPlatform")}</h2>
      <p className="mt-2 text-slate-600">{t("platformDescription")}</p>
      <Link href="/academy" className={secondary + " mt-4 inline-block"}>{t("academy")} →</Link>
    </Card>
    <Card><h2 className="mb-4 text-xl font-bold">{t("recent")}</h2><Recent />
      <Link href="/transactions" className={secondary + " mt-4 inline-block"}>{t("transactions")} →</Link></Card>
  </>;
}
export function Analytics() {
  const { s, t, money, lang } = useWorkspace();
  const incomes = s.transactions.filter(x => x.kind === "income" && x.id !== "opening");
  const expenses = s.transactions.filter(x => x.kind === "expense");
  const byCategory = new Map<string, number>();
  expenses.forEach(x => byCategory.set(x.category, (byCategory.get(x.category) || 0) + x.amount));
  const rows = [...byCategory.entries()].sort((a,b) => b[1]-a[1]);
  const incomeTotal = total(incomes);
  const expenseTotal = total(expenses);
  const flowMax = Math.max(1, incomeTotal, expenseTotal);
  const ordered = [...s.transactions].sort((a,b) => a.date.localeCompare(b.date));
  const points = ordered.reduce<{ date: string; value: number }[]>((acc, x) => {
    const previous = acc.length ? acc[acc.length - 1].value : 0;
    const delta = x.kind === "income" || x.kind === "release" ? x.amount : -x.amount;
    return [...acc, { date: x.date, value: previous + delta }];
  }, []);
  const max = Math.max(1, ...points.map(p => p.value));
  const min = Math.min(0, ...points.map(p => p.value));
  const coords = points.map((p,i) => (points.length === 1 ? 0 : i / (points.length-1) * 600) + "," +
    (145 - (p.value-min) / (max-min) * 130)).join(" ");
  return <><Title title={t("analytics")} />
    <div className="grid gap-4 md:grid-cols-3">{[
      [t("income"), total(incomes)], [t("expense"), total(expenses)], [t("balance"), balance(s)]
    ].map(([label, value]) => <Card key={label}><p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold">{money(Number(value))}</p></Card>)}</div>
    <Card><h2 className="mb-4 text-xl font-bold">{t("flow")}</h2>
      {[[t("income"), incomeTotal, "bg-emerald-500"], [t("expense"), expenseTotal, "bg-sky-500"]].map(([label, value, color]) =>
        <div key={String(label)} className="mb-4"><div className="mb-2 flex justify-between gap-2"><span>{label}</span><b>{money(Number(value))}</b></div>
          <div className="h-4 overflow-hidden rounded-full bg-slate-100"><div className={"h-full rounded-full " + color} style={{ width: Number(value) / flowMax * 100 + "%" }} /></div>
        </div>)}
    </Card>
    <Card><h2 className="mb-4 text-xl font-bold">{t("trend")}</h2>
      {points.length ? <><svg viewBox="0 0 600 160" role="img" aria-label={t("trend")} className="w-full overflow-visible">
        {[15, 80, 145].map(y => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#e2e8f0" />)}
        <polyline points={coords} fill="none" stroke="#059669" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p,i) => <circle key={i} cx={points.length === 1 ? 0 : i/(points.length-1)*600} cy={145-(p.value-min)/(max-min)*130} r="3" fill="#059669" />)}
      </svg><div className="flex justify-between text-xs text-slate-500"><span>{points[0].date}</span><span>{points[points.length-1].date}</span></div></>
      : <Empty>{t("empty")}</Empty>}
    </Card>
    <Card><h2 className="mb-4 text-xl font-bold">{t("breakdown")}</h2>
      {rows.length ? rows.map(([name, value]) => <div key={name} className="mb-4">
        <div className="mb-2 flex justify-between gap-2"><span>{categoryLabel(name, lang)}</span><b>{money(value)}</b></div>
        <Bar value={value / total(expenses) * 100} label={categoryLabel(name, lang)} /></div>) : <Empty>{t("empty")}</Empty>}
    </Card>
    <Card><h2 className="text-xl font-bold">{t("habits")}</h2><p className="mt-2 text-slate-600">{t("habitNote")}</p>
      <p className="mt-3 font-semibold">{rows.length ? t("largest") + ": " + categoryLabel(rows[0][0], lang) + " · " + money(rows[0][1]) : t("noExpenses")}</p>
    </Card>
  </>;
}
