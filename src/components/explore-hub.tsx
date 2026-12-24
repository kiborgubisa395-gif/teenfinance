"use client";
import Link from "./site-link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { exploreCategories, exploreLessons, type ExploreCategory, type ExploreLesson } from "@/lib/explore-content";
import { commit, snapshot, hasStorageError, type State } from "@/lib/model";
import { tr, type Text } from "@/lib/i18n";
import { useData } from "./ui";
import { SiteHeader } from "./future-home";
import ExploreLab from "./explore-lab";

const copy = {
  home: ["Главная","Bosh sahifa","Home"], lessons: ["Уроки","Darslar","Lessons"],
  challenges: ["Викторина","Viktorina","Challenges"], progress: ["Прогресс","Jarayon","Progress"],
  welcome: ["Открой мир заново","Dunyoni yangidan kashf eting","Discover the world anew"],
  intro: ["Исследуй космос, полёт и природу через короткие уроки и интерактивные модели. Всё бесплатно.","Kosmos, parvoz va tabiatni qisqa darslar hamda interaktiv modellar orqali o‘rganing. Barchasi bepul.","Explore space, flight and nature through short lessons and interactive models. Everything is free."],
  search: ["Найти урок","Darsni topish","Find a lesson"],
  categories: ["Направления","Yo‘nalishlar","Categories"],
  featured: ["Избранные открытия","Tanlangan kashfiyotlar","Featured discoveries"],
  daily: ["Факт дня","Kun fakti","Fact of the day"],
  recent: ["Недавно просмотренные","So‘nggi ko‘rilganlar","Recently viewed"],
  continue: ["Продолжить обучение","O‘rganishni davom ettirish","Continue learning"],
  all: ["Все уроки","Barcha darslar","All lessons"],
  open: ["Исследовать","O‘rganish","Explore"],
  model: ["Попробуй модель","Modelni sinang","Try the model"],
  quiz: ["Проверь себя","O‘zingizni tekshiring","Check your knowledge"],
  retry: ["Попробуй ещё раз.","Yana urinib ko‘ring.","Try again."],
  success: ["Верно! Урок завершён.","To‘g‘ri! Dars tugallandi.","Correct! Lesson complete."],
  explanation: ["Объяснение","Tushuntirish","Explanation"],
  source: ["Источник","Manba","Source"], checked: ["Проверено","Tekshirilgan","Verified"],
  minutes: ["мин","daq","min"], objective: ["Чему научишься","Nimani o‘rganasiz","Learning objective"],
  beginner: ["Начальный","Boshlang‘ich","Beginner"], intermediate: ["Средний","O‘rta","Intermediate"], advanced: ["Продвинутый","Ilg‘or","Advanced"],
  empty: ["Пока ничего нет. Открой первый урок.","Hozircha hech narsa yo‘q. Birinchi darsni oching.","Nothing here yet. Open your first lesson."],
  noResults: ["Ничего не найдено. Попробуй другой запрос.","Hech narsa topilmadi. Boshqa so‘rovni sinang.","No results. Try another search."],
  achievements: ["Достижения","Yutuqlar","Achievements"],
  first: ["Первое открытие","Birinchi kashfiyot","First discovery"],
  five: ["Пять уроков","Beshta dars","Five lessons"],
  broad: ["Все направления","Barcha yo‘nalishlar","Every category"],
  saved: ["Прогресс хранится в этом браузере.","Jarayon shu brauzerda saqlanadi.","Progress is saved in this browser."],
  storage: ["Не удалось сохранить прогресс.","Jarayonni saqlab bo‘lmadi.","Progress could not be saved."],
  completed: ["Завершено","Tugallangan","Completed"],
  next: ["Следующий вопрос","Keyingi savol","Next question"],
  challengeDone: ["Все вопросы пройдены!","Barcha savollar tugallandi!","All questions completed!"],
  restart: ["Начать заново","Qayta boshlash","Start again"]
} satisfies Record<string, Text>;
type Copy = keyof typeof copy;
const subscribeDay = (fn: () => void) => { const timer = window.setInterval(fn, 60000); return () => window.clearInterval(timer); };
const daySnapshot = () => Math.floor(Date.now() / 86400000);
const dayServer = () => 0;

function DiscoveryArt() {
  return <svg className="explore-art" viewBox="0 0 400 280" aria-hidden="true">
    <defs><radialGradient id="planet-shade" cx=".28" cy=".25"><stop stopColor="#8bf4e3"/><stop offset=".55" stopColor="#468ee7"/><stop offset="1" stopColor="#383380"/></radialGradient></defs>
    <g className="orbit-lines" fill="none" stroke="#a7b9ff" strokeOpacity=".38"><ellipse cx="210" cy="140" rx="175" ry="63" transform="rotate(-20 210 140)"/><ellipse cx="210" cy="140" rx="145" ry="48" transform="rotate(-20 210 140)"/></g>
    <circle cx="210" cy="138" r="72" fill="url(#planet-shade)"/>
    <path d="M149 108 Q180 90 210 109 T271 110 M140 137 Q178 121 216 140 T280 141 M151 169 Q195 157 259 174" fill="none" stroke="#c8fff1" strokeOpacity=".28" strokeWidth="9"/>
    <circle cx="70" cy="177" r="10" fill="#72e4d0"/><circle cx="350" cy="81" r="14" fill="#a997ff"/>
    {[[35,40],[108,56],[319,220],[370,150],[65,95],[260,30]].map(([x,y],i) => <path key={i} d={`M${x-4} ${y} h8 M${x} ${y-4} v8`} stroke="#d9e4ff" strokeWidth="2"/>)}
  </svg>;
}
export default function ExploreHub({ section = "home", id }: { section?: "home" | "lessons" | "category" | "lesson" | "progress" | "challenges"; id?: string }) {
  const state = useData(), lang = state.profile.language;
  const t = (k: Copy) => tr(copy[k], lang);
  const tx = (v: Text) => tr(v, lang);
  const progress: NonNullable<State["explore"]> = state.explore || { lessons: {}, recent: [] };
  const [query, setQuery] = useState("");
  const [wrong, setWrong] = useState(false);
  const [error, setError] = useState(false);
  const day = useSyncExternalStore(subscribeDay, daySnapshot, dayServer);
  const lesson = section === "lesson" ? exploreLessons.find(l => l.id === id) : undefined;
  const currentId = lesson?.id;
  useEffect(() => {
    if (!currentId) return;
    const s = snapshot(), p = s.explore || { lessons: {}, recent: [] };
    if (p.recent[0] === currentId && p.lessons[currentId]?.started) return;
    commit({ ...s, explore: { ...p, lessons: { ...p.lessons, [currentId]: { ...(p.lessons[currentId] ?? { explored: false, complete: false }), started: true } },
      recent: [currentId, ...p.recent.filter(x => x !== currentId)].slice(0, 12) } });
  }, [currentId]);
  const update = (lessonId: string, patch: Partial<{ started: boolean; explored: boolean; complete: boolean }>) => {
    const s = snapshot(), p = s.explore || { lessons: {}, recent: [] };
    setError(!commit({ ...s, explore: { ...p, lessons: { ...p.lessons, [lessonId]: {
      ...(p.lessons[lessonId] ?? { started: true, explored: false, complete: false }), ...patch
    } } } }));
  };
  const complete = exploreLessons.filter(l => progress.lessons[l.id]?.complete);
  const percent = Math.round(complete.length / exploreLessons.length * 100);
  const recent = progress.recent.map(x => exploreLessons.find(l => l.id === x)).filter(l => !!l);
  const next = recent.find(l => !progress.lessons[l.id]?.complete) || exploreLessons.find(l => !progress.lessons[l.id]?.complete);
  const daily = exploreLessons[day % exploreLessons.length];
  const category = section === "category" ? exploreCategories.find(c => c.id === id) : undefined;
  const filtered = exploreLessons.filter(l => (!category || l.category === category.id) &&
    [l.title, l.summary].some(v => v.some(x => x.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))));
  const categoryName = (cat: ExploreCategory) => tx(exploreCategories.find(c => c.id === cat)!.title);
  const card = (l: ExploreLesson) => <Link className="explore-card explore-link" key={l.id} href={"/explore/lessons/" + l.id}>
    <span className="explore-tag">{categoryName(l.category)}</span><h3>{tx(l.title)}</h3><p>{tx(l.summary)}</p>
    <small>{t((["beginner","intermediate","advanced"] as const)[l.level])} · {l.minutes} {t("minutes")}</small>
    <b>{progress.lessons[l.id]?.complete ? t("completed") : t("open")} →</b>
  </Link>;
  const meter = <div className="explore-meter"><div role="progressbar" aria-label={t("progress")} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{ width: percent + "%" }}/></div>
    <span>{complete.length} / {exploreLessons.length} · {percent}%</span></div>;
  const categoryCards = <div className="explore-grid">{exploreCategories.map(c => <Link key={c.id} className="explore-card explore-link" href={"/explore/category/" + c.id}>
    <span className="explore-icon">{c.icon}</span><h3>{tx(c.title)}</h3><small>{exploreLessons.filter(l => l.category === c.id).length} {t("lessons")}</small></Link>)}</div>;
  return <div className="explore-site"><SiteHeader active="explore"/>
    <main className="explore-main"><nav className="explore-nav" aria-label="TeenExplore">
      {(["home","lessons","challenges","progress"] as const).map(k => <Link key={k} aria-current={section === k ? "page" : undefined} href={k === "home" ? "/explore" : "/explore/" + k}>{t(k)}</Link>)}
    </nav>
    {(error || hasStorageError()) && <p role="alert" className="explore-alert">{t("storage")}</p>}
    {section === "home" && <>
      <section className="explore-hero"><div><p className="explore-kicker">TeenExplore</p><h1>{t("welcome")}</h1><p>{t("intro")}</p>
        <label className="explore-search"><span className="sr-only">{t("search")}</span><input type="search" placeholder={t("search")} value={query} onChange={e => setQuery(e.target.value)}/></label>
        {next && <Link className="explore-button" href={"/explore/lessons/" + next.id}>{t("continue")} →</Link>}
      </div><DiscoveryArt/></section>
      {query.trim() ? <section className="explore-section"><h2>{t("lessons")}</h2>{filtered.length ? <div className="explore-grid">{filtered.map(card)}</div> : <p>{t("noResults")}</p>}</section> : <>
        <section className="explore-section"><h2>{t("categories")}</h2>{categoryCards}</section>
        <section className="explore-section explore-fact"><p className="explore-kicker">✦ {t("daily")}</p><h2>{tx(daily.fact)}</h2><Link href={"/explore/lessons/" + daily.id}>{t("open")} →</Link></section>
        <section className="explore-section"><h2>{t("featured")}</h2><div className="explore-grid">{[exploreLessons.find(l => l.id === "solar-system")!, exploreLessons.find(l => l.id === "flight-forces")!, exploreLessons.find(l => l.id === "water-lab")!].map(card)}</div></section>
        {recent.length > 0 && <section className="explore-section"><h2>{t("recent")}</h2><div className="explore-grid">{recent.map(card)}</div></section>}
        <section className="explore-section explore-card"><h2>{t("progress")}</h2>{meter}</section>
      </>}
    </>}
    {(section === "lessons" || section === "category") && <section className="explore-section">
      <h1>{category ? tx(category.title) : t("all")}</h1><label className="explore-search light"><span className="sr-only">{t("search")}</span>
        <input type="search" placeholder={t("search")} value={query} onChange={e => setQuery(e.target.value)}/></label>
      <div className="explore-options"><Link href="/explore/lessons">{t("all")}</Link>{exploreCategories.map(c => <Link key={c.id} href={"/explore/category/" + c.id} aria-current={id === c.id ? "page" : undefined}>{tx(c.title)}</Link>)}</div>
      {filtered.length ? <div className="explore-grid">{filtered.map(card)}</div> : <p>{t("noResults")}</p>}
    </section>}
    {lesson && <article className="explore-detail"><Link href={"/explore/category/" + lesson.category}>← {categoryName(lesson.category)}</Link>
      <p className="explore-kicker">{categoryName(lesson.category)} · {t((["beginner","intermediate","advanced"] as const)[lesson.level])} · {lesson.minutes} {t("minutes")}</p>
      <h1>{tx(lesson.title)}</h1><div className="explore-card"><small>{t("objective")}</small><p>{tx(lesson.summary)}</p><p>{tx(lesson.body)}</p>
        <aside className="explore-fact">✦ {tx(lesson.fact)}</aside>
        <p className="explore-source"><a href={lesson.source} target="_blank" rel="noreferrer">{t("source")} ↗</a> · {t("checked")} {lesson.verified}</p></div>
      <div className="explore-card"><h2>{t("model")}</h2><ExploreLab key={lesson.id} kind={lesson.experience} lang={lang}
        onInteract={() => { if (!progress.lessons[lesson.id]?.explored) update(lesson.id, { explored: true }); }}/></div>
      <div className="explore-card"><h2>{t("quiz")}</h2>
        {progress.lessons[lesson.id]?.complete ? <p className="explore-success" role="status">{t("success")}</p> : <>
          <p>{tx(lesson.question)}</p><div className="explore-options">{lesson.answers.map((a,i) => <button key={i} onClick={() => {
            if (i === lesson.correct) { setWrong(false); update(lesson.id, { complete: true }); } else setWrong(true);
          }}>{tx(a)}</button>)}</div>{wrong && <p role="status">{t("retry")}</p>}</>}
        {progress.lessons[lesson.id]?.complete && <p><strong>{t("explanation")}.</strong> {tx(lesson.body)}</p>}
      </div>
    </article>}
    {section === "progress" && <section className="explore-section"><h1>{t("progress")}</h1>
      <div className="explore-card">{meter}<p>{t("saved")}</p></div>
      <h2>{t("achievements")}</h2><div className="explore-grid">
        {([["first",complete.length >= 1],["five",complete.length >= 5],["broad",exploreCategories.every(c => complete.some(l => l.category === c.id))]] as const).map(([k,earned]) =>
          <div key={k} className={"explore-card " + (earned ? "explore-earned" : "")}><span className="explore-icon">{earned ? "★" : "☆"}</span><h3>{t(k)}</h3></div>)}
      </div><h2>{t("recent")}</h2>{recent.length ? <div className="explore-grid">{recent.map(card)}</div> : <p>{t("empty")}</p>}
      {next && <Link className="explore-button" href={"/explore/lessons/" + next.id}>{t("continue")} →</Link>}
    </section>}
    {section === "challenges" && <Challenge lang={lang}/>}
    </main></div>;
}

function Challenge({ lang }: { lang: ReturnType<typeof useData>["profile"]["language"] }) {
  const t = (k: Copy) => tr(copy[k], lang);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const lesson = exploreLessons[index];
  return <section className="explore-section"><h1>{t("challenges")}</h1><div className="explore-card">
    {lesson ? <><small>{index + 1} / {exploreLessons.length}</small><h2>{tr(lesson.question,lang)}</h2>
      <div className="explore-options">{lesson.answers.map((a,i) => <button key={i} disabled={answer === lesson.correct} onClick={() => setAnswer(i)}>{tr(a,lang)}</button>)}</div>
      {answer !== null && <p role="status">{answer === lesson.correct ? tr(lesson.body,lang) : t("retry")}</p>}
      {answer === lesson.correct && <button className="explore-button" onClick={() => { setIndex(index+1); setAnswer(null); }}>{t("next")} →</button>}
    </> : <><p>{t("challengeDone")}</p><button className="explore-button" onClick={() => { setIndex(0); setAnswer(null); }}>{t("restart")}</button></>}
  </div></section>;
}

