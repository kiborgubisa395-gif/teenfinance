 "use client";
import { useState } from "react";
import Link from "./site-link";
import { balance, id, positive, savedFor, today, type Goal, type Transaction, type State } from "@/lib/model";
import { categories, categoryLabel } from "@/lib/categories";
import { Bar, Card, Empty, Field, NumberInput, Title, button, secondary, input, useWorkspace } from "./ui";

const newest = (items: Transaction[]) => [...items].reverse().sort((a, b) => b.date.localeCompare(a.date));
export function TransactionList({ items, editable = false }: { items: Transaction[]; editable?: boolean }) {
  const { t, money, lang, s, write } = useWorkspace();
  const [editing, setEditing] = useState<string | null>(null);
  const canEdit = (tx: Transaction) => tx.id !== "opening" &&
    (tx.kind === "income" || tx.kind === "expense" || s.goals.some(g => g.id === tx.goalId));
  if (!items.length) return <Empty>{t("noTransactions")}</Empty>;
  return <div className="space-y-3">{items.map(tx => <div key={tx.id} className="rounded-2xl bg-slate-50 p-4">
    {editing === tx.id ? (tx.kind === "save" || tx.kind === "release"
      ? <TransferForm key={tx.id} existing={tx} onDone={() => setEditing(null)} />
      : <TransactionForm key={tx.id} existing={tx} onDone={() => setEditing(null)} />) : <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="font-semibold">{tx.category === "opening" ? t("openingName") : categoryLabel(tx.category, lang)}</p>
          <p className="text-sm text-slate-500">{t(tx.kind)}{tx.date && " · " + tx.date}</p>
          {tx.description && <p className="mt-1 text-sm text-slate-600">{tx.description}</p>}</div>
        <p className="font-bold text-slate-800">{tx.kind === "income" || tx.kind === "release" ? "+" : "−"}{money(tx.amount)}</p>
      </div>
      {editable && canEdit(tx) &&
        <div className="mt-3 flex gap-2">
          <button className={secondary} onClick={() => setEditing(tx.id)}>{t("edit")}</button>
          <button className={secondary} onClick={() => {
            if (window.confirm(t("confirm"))) write({ ...s, transactions: s.transactions.filter(x => x.id !== tx.id) });
          }}>{t("delete")}</button>
        </div>}
    </>}
  </div>)}</div>;
}
function TransferForm({ existing, onDone }: { existing: Transaction; onDone: () => void }) {
  const { s, t, write, notice } = useWorkspace();
  const [amount, setAmount] = useState(String(existing.amount));
  const [date, setDate] = useState(existing.date);
  const [description, setDescription] = useState(existing.description);
  return <form className="grid gap-3 sm:grid-cols-2" onSubmit={e => {
    e.preventDefault();
    const value = Number(amount);
    if (!positive(value) || !date) { notice("invalid"); return; }
    const updated = { ...existing, amount: value, date, description: description.trim() };
    if (write({ ...s, transactions: s.transactions.map(tx => tx.id === existing.id ? updated : tx) })) onDone();
  }}>
    <Field label={t("amount")}><NumberInput value={amount} onChange={e => setAmount(e.target.value)} /></Field>
    <Field label={t("date")}><input className={input} type="date" required value={date} onChange={e => setDate(e.target.value)} /></Field>
    <Field label={t("description")}><input className={input} value={description} onChange={e => setDescription(e.target.value)} /></Field>
    <div className="flex gap-2"><button className={button}>{t("apply")}</button>
      <button type="button" className={secondary} onClick={onDone}>{t("cancel")}</button></div>
  </form>;
}
export function Recent() {
  const { s } = useWorkspace();
  return <TransactionList items={newest(s.transactions).slice(0, 5)} />;
}
export function TransactionForm({ existing, onDone, incomeOnly = false }: {
  existing?: Transaction; onDone?: () => void; incomeOnly?: boolean;
}) {
  const { s, write, t, lang, notice } = useWorkspace();
  const [kind, setKind] = useState<"income" | "expense">(existing?.kind === "expense" ? "expense" : "income");
  const [amount, setAmount] = useState(existing ? String(existing.amount) : "");
  const [category, setCategory] = useState(existing?.category.startsWith("cat:") ? existing.category : existing ? "custom" : "cat:other");
  const [custom, setCustom] = useState(existing && !existing.category.startsWith("cat:") ? existing.category : "");
  const [date, setDate] = useState(existing?.date || "");
  const [description, setDescription] = useState(existing?.description || "");
  return <form className="grid gap-3 sm:grid-cols-2" onSubmit={event => {
    event.preventDefault();
    const value = Number(amount);
    const cat = category.startsWith("cat:") ? category : custom.trim();
    if (!positive(value) || !cat) { notice("invalid"); return; }
    const tx: Transaction = { id: existing?.id || id(), kind: incomeOnly ? "income" : kind,
      amount: value, category: cat, date: date || today(), description: description.trim() };
    const next: State = { ...s, transactions: existing
      ? s.transactions.map(x => x.id === existing.id ? tx : x) : [...s.transactions, tx] };
    if (write(next)) {
      if (onDone) onDone();
      else { setAmount(""); setDescription(""); setDate(""); setCustom(""); setCategory("cat:other"); }
    }
  }}>
    {!incomeOnly && <Field label={t("kind")}><select className={input} value={kind} onChange={e => setKind(e.target.value as "income" | "expense")}>
      <option value="income">{t("income")}</option><option value="expense">{t("expense")}</option>
    </select></Field>}
    <Field label={t("amount")}><NumberInput value={amount} onChange={e => setAmount(e.target.value)} /></Field>
    <Field label={t("category")}><select className={input} value={category.startsWith("cat:") ? category : "custom"} onChange={e => setCategory(e.target.value)}>
      {Object.keys(categories).filter(k => k !== "opening").map(k => <option key={k} value={"cat:" + k}>{categoryLabel("cat:" + k, lang)}</option>)}
      <option value="custom">{t("name")}</option>
    </select></Field>
    {!category.startsWith("cat:") && <Field label={t("name")}><input className={input} required value={custom} onChange={e => setCustom(e.target.value)} /></Field>}
    <Field label={t("date")}><input className={input} type="date" value={date} onChange={e => setDate(e.target.value)} /></Field>
    <Field label={t("description")}><input className={input} value={description} onChange={e => setDescription(e.target.value)} /></Field>
    <div className="flex flex-wrap gap-2 sm:col-span-2"><button className={button} type="submit">{t("apply")}</button>
      {onDone && <button type="button" className={secondary} onClick={onDone}>{t("cancel")}</button>}</div>
  </form>;
}
export function Wallet() {
  const { s, t, money } = useWorkspace();
  const income = s.transactions.filter(x => x.kind === "income" && x.id !== "opening").reduce((n,x) => n+x.amount, 0);
  const expense = s.transactions.filter(x => x.kind === "expense").reduce((n,x) => n+x.amount, 0);
  return <><Title title={t("wallet")} subtitle={t("virtual")} />
    <div className="grid gap-4 md:grid-cols-3">{[[t("balance"), balance(s)], [t("income"), income], [t("expense"), expense]].map(([label, n]) =>
      <Card key={label}><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-2xl font-bold">{money(Number(n))}</p></Card>)}</div>
    <Card><h2 className="mb-4 text-xl font-bold">{t("addMoney")}</h2><TransactionForm incomeOnly /></Card>
    <Card><h2 className="mb-4 text-xl font-bold">{t("recent")}</h2><Recent />
      <Link className={secondary + " mt-4 inline-block"} href="/transactions">{t("transactions")}</Link></Card>
  </>;
}
export function Transactions() {
  const { s, t, lang } = useWorkspace();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const [category, setCategory] = useState("all");
  const cats = [...new Set(s.transactions.map(x => x.category))];
  const filtered = newest(s.transactions).filter(x => (kind === "all" || x.kind === kind) &&
    (category === "all" || x.category === category) &&
    [categoryLabel(x.category, lang), x.description, x.date, String(x.amount)].join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()));
  return <><Title title={t("transactions")} /><Card><h2 className="mb-4 text-xl font-bold">{t("add")}</h2><TransactionForm /></Card>
    <Card><div className="mb-4 grid gap-3 sm:grid-cols-3">
      <Field label={t("search")}><input className={input} value={query} onChange={e => setQuery(e.target.value)} /></Field>
      <Field label={t("kind")}><select className={input} value={kind} onChange={e => setKind(e.target.value)}>
        <option value="all">{t("all")}</option>{(["income","expense","save","release"] as const).map(k => <option key={k} value={k}>{t(k)}</option>)}
      </select></Field>
      <Field label={t("category")}><select className={input} value={category} onChange={e => setCategory(e.target.value)}>
        <option value="all">{t("all")}</option>{cats.map(c => <option key={c} value={c}>{c === "opening" ? t("openingName") : categoryLabel(c, lang)}</option>)}
      </select></Field>
    </div><TransactionList items={filtered} editable /></Card>
  </>;
}
function GoalCard({ goal }: { goal: Goal }) {
  const { s, t, money, write, notice } = useWorkspace();
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(goal.name);
  const [target, setTarget] = useState(String(goal.target));
  const [amount, setAmount] = useState("");
  const saved = savedFor(s, goal.id);
  function transfer(release: boolean) {
    const value = Number(amount);
    if (!positive(value)) { notice("invalid"); return; }
    if (value > (release ? saved : balance(s))) { notice("insufficient"); return; }
    const tx: Transaction = { id: id(), kind: release ? "release" : "save", amount: value,
      category: goal.name, date: today(), description: "", goalId: goal.id };
    if (write({ ...s, transactions: [...s.transactions, tx] })) setAmount("");
  }
  return <Card><div className="flex flex-wrap justify-between gap-2"><h2 className="text-xl font-bold">{goal.name || t("goal")}</h2>
    <span className="text-sm font-semibold text-emerald-700">{Math.min(100, Math.floor(saved / goal.target * 100))}%</span></div>
    <p className="my-3">{money(saved)} / {money(goal.target)}</p><Bar value={saved / goal.target * 100} label={t("progress")} />
    {saved >= goal.target && <p className="mt-3 font-semibold text-emerald-700">{t("reached")}</p>}
    {edit ? <form className="mt-4 space-y-3" onSubmit={e => {
      e.preventDefault(); const n = Number(target);
      if (!name.trim() || !positive(n)) { notice("invalid"); return; }
      if (n < saved) { notice("goalLimit"); return; }
      if (write({ ...s, goals: s.goals.map(g => g.id === goal.id ? { ...g, name: name.trim(), target: n } : g) })) setEdit(false);
    }}>
      <Field label={t("goalName")}><input className={input} required value={name} onChange={e => setName(e.target.value)} /></Field>
      <Field label={t("target")}><NumberInput value={target} onChange={e => setTarget(e.target.value)} /></Field>
      <button className={button}>{t("apply")}</button> <button type="button" className={secondary} onClick={() => setEdit(false)}>{t("cancel")}</button>
    </form> : <div className="mt-4 space-y-3">
      <Field label={t("amount")}><NumberInput value={amount} onChange={e => setAmount(e.target.value)} /></Field>
      <div className="flex flex-wrap gap-2"><button className={button} onClick={() => transfer(false)}>{t("contribute")}</button>
        <button className={secondary} disabled={!saved} onClick={() => transfer(true)}>{t("withdraw")}</button>
        <button className={secondary} onClick={() => { setName(goal.name); setTarget(String(goal.target)); setEdit(true); }}>{t("edit")}</button>
        <button className={secondary} onClick={() => {
          if (!window.confirm(t("deleteGoal"))) return;
          const release: Transaction[] = saved ? [{ id: id(), kind: "release", amount: saved, category: goal.name,
            date: today(), description: "", goalId: goal.id }] : [];
          write({ ...s, goals: s.goals.filter(g => g.id !== goal.id), transactions: [...s.transactions, ...release] });
        }}>{t("delete")}</button></div>
    </div>}
  </Card>;
}
export function Goals() {
  const { s, t, write, notice } = useWorkspace();
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  return <><Title title={t("goals")} /><Card><h2 className="mb-4 text-xl font-bold">{t("createGoal")}</h2>
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={e => {
      e.preventDefault(); const n = Number(target);
      if (!name.trim() || !positive(n)) { notice("invalid"); return; }
      if (write({ ...s, goals: [...s.goals, { id: id(), name: name.trim(), target: n }] })) { setName(""); setTarget(""); }
    }}>
      <Field label={t("goalName")}><input className={input} required value={name} onChange={e => setName(e.target.value)} /></Field>
      <Field label={t("target")}><NumberInput value={target} onChange={e => setTarget(e.target.value)} /></Field>
      <div><button className={button}>{t("createGoal")}</button></div>
    </form></Card>
    {!s.goals.length && <Empty>{t("noGoals")}</Empty>}
    <div className="grid gap-4 md:grid-cols-2">{s.goals.map(g => <GoalCard key={g.id} goal={g} />)}</div>
  </>;
}
