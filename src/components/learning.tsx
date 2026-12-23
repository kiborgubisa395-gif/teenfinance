 "use client";
import { useState, useSyncExternalStore } from "react";
import { lessons, type Lesson } from "@/lib/academy";
import { level, today, xp, type Language } from "@/lib/model";
import { Bar, Card, Empty, Field, Title, button, secondary, input, useWorkspace } from "./ui";

function Quiz({ lesson, daily = false, day = "" }: { lesson: Lesson; daily?: boolean; day?: string }) {
  const { s, t, text, write } = useWorkspace();
  const [answer, setAnswer] = useState<number | null>(null);
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const completed = daily ? s.daily.includes(day) : s.quizzes.includes(lesson.id);
  return <Card><h2 className="text-xl font-bold">{daily ? t("daily") : text(lesson.title)}</h2>
    <p className="my-4">{text(lesson.question)}</p>
    <form onSubmit={e => {
      e.preventDefault();
      if (answer === null) return;
      if (answer !== lesson.correct) { setResult("incorrect"); return; }
      if (!completed) {
        const next = daily ? { ...s, daily: [...s.daily, day] } : { ...s, quizzes: [...s.quizzes, lesson.id] };
        if (!write(next)) return;
      }
      setResult("correct");
    }} className="space-y-3">
      {lesson.answers.map((a, i) => <label key={i} className="flex cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-3">
        <input type="radio" name={"quiz-" + (daily ? "daily" : lesson.id)} checked={answer === i} onChange={() => { setAnswer(i); setResult(null); }} required />
        {text(a)}
      </label>)}
      <button className={button} type="submit">{t("submit")}</button>
    </form>
    {result && <p role="status" className={"mt-3 font-semibold " + (result === "correct" ? "text-emerald-700" : "text-amber-700")}>{t(result)}</p>}
    {completed && <p className="mt-2 text-sm text-emerald-700">{t("done")} · +{daily ? 10 : 30} XP</p>}
  </Card>;
}
function LessonCard({ lesson }: { lesson: Lesson }) {
  const { s, t, text, write, lang } = useWorkspace();
  const [open, setOpen] = useState(false);
  const done = s.lessons.includes(lesson.id);
  const videoPath = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/lesson-videos/" + lesson.id + "-" + lang;
  return <Card className={open ? "md:col-span-2" : ""}><h2 className="text-xl font-bold">{text(lesson.title)}</h2>
    {done && <p className="mt-2 text-sm font-semibold text-emerald-700">{t("completed")} · +20 XP</p>}
    <button className={secondary + " mt-4"} onClick={() => setOpen(!open)} aria-expanded={open}>{open ? t("menu") : t("start")}</button>
    {open && <div className="mt-4 space-y-4">
      <div className="max-w-3xl space-y-2">
        <h3 className="font-semibold">{t("videoLesson")}</h3>
        <p className="text-sm text-slate-500">{t("videoSilent")}</p>
        <video key={lang} className="aspect-video w-full rounded-2xl bg-slate-900" controls playsInline
          preload="none" poster={videoPath + ".webp"} src={videoPath + ".mp4"}
          aria-label={t("videoLesson") + ": " + text(lesson.title)}>
          <track kind="captions" src={videoPath + ".vtt"} srcLang={lang} label={t("videoCaptions")} />
          <a href={videoPath + ".mp4"}>{t("videoFallback")}</a>
        </video>
      </div>
      <p className="leading-relaxed text-slate-700">{text(lesson.body)}</p>
      <button className={button} disabled={done} onClick={() => {
        if (!done) write({ ...s, lessons: [...s.lessons, lesson.id] });
      }}>{done ? t("completed") : t("complete")}</button></div>}
  </Card>;
}
export function Academy() {
  const { s, t } = useWorkspace();
  return <><Title title={t("academy")} subtitle={t("intro")} />
    <Card><p className="mb-3 font-semibold">{t("progress")} · {s.lessons.length} / {lessons.length}</p>
      <Bar value={s.lessons.length / lessons.length * 100} label={t("progress")} /></Card>
    <div className="grid gap-4 md:grid-cols-2">{lessons.map(l => <LessonCard key={l.id} lesson={l} />)}</div>
  </>;
}
const subscribeDay = (fn: () => void) => { const timer = window.setInterval(fn, 60000); return () => window.clearInterval(timer); };
const noDay = () => "";
export function Challenges() {
  const { s, t } = useWorkspace();
  const day = useSyncExternalStore(subscribeDay, today, noDay);
  const dailyLesson = lessons[day ? Math.floor(new Date(day + "T12:00:00").getTime() / 86400000) % lessons.length : 0];
  return <><Title title={t("challenges")} /><Card>
    <div className="flex flex-wrap justify-between gap-2 font-semibold"><span>{t("level")} {level(s)}</span><span>{xp(s)} XP</span></div>
    <div className="mt-3"><Bar value={xp(s) % 100} label={t("next")} /></div>
    <p className="mt-2 text-sm text-slate-500">{t("next")}: {100 - xp(s) % 100} XP</p>
  </Card>
    {day && <Quiz key={day} lesson={dailyLesson} daily day={day} />}
    <h2 className="text-2xl font-bold">{t("lessons")}</h2>
    <div className="grid gap-4 md:grid-cols-2">{lessons.map(l => <Quiz key={l.id} lesson={l} />)}</div>
  </>;
}
const avatars = ["🌱", "🦊", "🐼", "🐯", "🚀", "⭐"];
const languages: { value: Language; label: string }[] = [
  { value: "ru", label: "Русский" }, { value: "uz", label: "O‘zbekcha" }, { value: "en", label: "English" },
];
export function Profile() {
  const { s, t, write } = useWorkspace();
  const badges = [
    { key: "firstLesson" as const, earned: s.lessons.length > 0 },
    { key: "firstGoal" as const, earned: s.goals.length > 0 },
    { key: "firstQuiz" as const, earned: s.quizzes.length > 0 },
  ];
  return <><Title title={t("profile")} /><Card>
    <p className="text-4xl">{s.profile.avatar}</p><p className="mt-3 text-xl font-bold">{s.profile.name || t("profile")}</p>
    <p className="mt-2 text-emerald-700">{t("level")} {level(s)} · {xp(s)} XP</p>
  </Card>
    <Card><h2 className="mb-4 text-xl font-bold">{t("settings")}</h2>
      <form key={s.profile.name} className="space-y-3" onSubmit={e => {
        e.preventDefault();
        const name = String(new FormData(e.currentTarget).get("name") || "").trim().slice(0, 40);
        write({ ...s, profile: { ...s.profile, name } });
      }}>
        <Field label={t("username")}><input className={input} name="name" maxLength={40} defaultValue={s.profile.name} /></Field>
        <button className={button}>{t("apply")}</button>
      </form>
      <div className="mt-5"><p className="mb-2 font-semibold">{t("avatar")}</p><div className="flex flex-wrap gap-2">{avatars.map(a =>
        <button key={a} aria-pressed={s.profile.avatar === a} className={secondary + (s.profile.avatar === a ? " ring-2 ring-emerald-500" : "")}
          onClick={() => write({ ...s, profile: { ...s.profile, avatar: a } })}>{a}</button>)}</div></div>
      <div className="mt-5"><Field label={t("language")}><select className={input} value={s.profile.language}
        onChange={e => write({ ...s, profile: { ...s.profile, language: e.target.value as Language } })}>
        {languages.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
      </select></Field></div>
    </Card>
    <Card><h2 className="mb-4 text-xl font-bold">{t("achievements")}</h2>
      {badges.some(b => b.earned) ? <div className="flex flex-wrap gap-2">{badges.filter(b => b.earned).map(b =>
        <span key={b.key} className="rounded-full bg-emerald-100 px-3 py-2 text-sm font-semibold text-emerald-800">★ {t(b.key)}</span>)}</div>
        : <Empty>{t("empty")}</Empty>}
    </Card>
  </>;
}
