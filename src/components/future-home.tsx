"use client";

import Link from "./site-link";
import { useEffect } from "react";
import { commit, type Language } from "@/lib/model";
import { tr, type Text } from "@/lib/i18n";
import { useData } from "./ui";

export function SiteHeader({ active }: { active: "home" | "explore" | "about" }) {
  const s = useData();
  const lang = s.profile.language;
  const t = (v: Text) => tr(v, lang);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return <header className="future-header"><div className="future-nav">
    <Link href="/" className="future-brand"><span className="future-logo">↗</span>TeenFuture</Link>
    <nav className="future-links" aria-label={t(["Навигация","Navigatsiya","Navigation"])}>
      <Link href="/" aria-current={active === "home" ? "page" : undefined}>{t(["Главная","Bosh sahifa","Home"])}</Link>
      <Link href="/finance">TeenFinance</Link>
      <Link href="/explore" aria-current={active === "explore" ? "page" : undefined}>TeenExplore</Link>
      <Link href="/about" aria-current={active === "about" ? "page" : undefined}>{t(["О платформе","Platforma haqida","About"])}</Link>
    </nav>
    <select className="future-language" aria-label={t(["Язык","Til","Language"])} value={lang}
      onChange={e => commit({ ...s, profile: { ...s.profile, language: e.target.value as Language } })}>
      <option value="ru">RU</option><option value="uz">UZ</option><option value="en">EN</option>
    </select>
  </div></header>;
}
function Illustration() {
  return <svg viewBox="0 0 420 310" className="future-art" aria-hidden="true">
    <defs><linearGradient id="art" x2="1" y2="1"><stop stopColor="#4059a8"/><stop offset="1" stopColor="#183853"/></linearGradient></defs>
    <circle cx="220" cy="150" r="125" fill="#a9a5ff" opacity=".12"/>
    <circle cx="220" cy="150" r="105" fill="none" stroke="#b8caff" strokeOpacity=".3"/>
    <path d="M35 250 Q190 195 378 64" fill="none" stroke="#79e3db" strokeWidth="2" strokeDasharray="5 7"/>
    <g transform="rotate(-8 200 150)"><rect x="103" y="65" width="207" height="180" rx="20" fill="url(#art)" stroke="#aabcf9"/>
      <rect x="124" y="87" width="58" height="8" rx="4" fill="#8be8d6"/>
      <path d="M126 209 L162 173 L192 184 L231 133 L256 146 L288 108" fill="none" stroke="#6ce4c7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
    </g><g transform="rotate(10 317 214)"><rect x="273" y="177" width="88" height="75" rx="17" fill="#ad9cff"/>
      <path d="M297 203 l-10 12 10 12 M333 203 l10 12 -10 12 M321 198 l-13 34" fill="none" stroke="#292253" strokeWidth="4" strokeLinejoin="round"/>
    </g><circle cx="68" cy="124" r="6" fill="#77e2d1"/>
  </svg>;
}
export default function FutureHome({ page = "home" }: { page?: "home" | "about" }) {
  const { profile } = useData();
  const t = (v: Text) => tr(v, profile.language);
  return <div className="future-site"><SiteHeader active={page} />
    <main className="future-main">
      {page === "home" ? <>
        <section className="future-hero"><div><p className="future-kicker">TeenFuture</p>
          <h1>{t(["Твоё будущее начинается сегодня.","Kelajaging bugun boshlanadi.","Your Future Starts Today."])}</h1>
          <p className="future-intro">{t(["Бесплатные уроки о финансах, науке и открытиях. Исследуй мир и учись в своём темпе.","Moliya, fan va kashfiyotlar haqida bepul darslar. Dunyoni o‘z sur’atingizda o‘rganing.","Free lessons in finance, science and discoveries. Explore the world at your own pace."])}</p>
          <a className="future-cta" href="#pathways">{t(["Выбрать направление","Yo‘nalishni tanlash","Choose a pathway"])} ↓</a>
        </div><Illustration /></section>
        <section id="pathways" className="future-section"><h2>{t(["Два направления","Ikki yo‘nalish","Two pathways"])}</h2>
          <div className="future-cards">
            {([
              ["TeenFinance", ["Финансовая грамотность","Moliyaviy savodxonlik","Financial literacy"], ["Бюджет, накопления и виртуальный кошелёк.","Budjet, jamg‘armalar va virtual hamyon.","Budgeting, savings and a virtual wallet."], "/finance", "↗"],
              ["TeenExplore", ["Наука и открытия","Fan va kashfiyotlar","Science and discoveries"], ["Исследуй космос, авиацию, природу и науку с интерактивными моделями.","Kosmos, aviatsiya, tabiat va fanni interaktiv modellar orqali o‘rganing.","Explore space, aviation, nature and science through interactive models."], "/explore", "✦"]
            ] as const).map(([name, title, desc, href, icon]) => <article className="future-card" key={name}>
              <span className="future-icon" aria-hidden="true">{icon}</span><p className="future-label">{name}</p>
              <h3>{t(title)}</h3><p>{t(desc)}</p><Link className="future-card-link" href={href}>{t(["Открыть","Ochish","Open"])} →</Link>
            </article>)}
          </div>
        </section>
      </> : <section className="future-card future-section"><p className="future-label">TeenFuture</p>
        <h1>{t(["Наша миссия","Bizning maqsadimiz","Our mission"])}</h1>
        <p>{t(["TeenFuture помогает подросткам Узбекистана бесплатно изучать финансы, науку и открытия. Практические уроки доступны каждому независимо от финансового положения семьи.","TeenFuture O‘zbekiston o‘smirlariga moliya, fan va kashfiyotlarni bepul o‘rganishga yordam beradi. Amaliy darslar oilaning moliyaviy holatidan qat’i nazar hamma uchun ochiq.","TeenFuture helps teenagers in Uzbekistan learn finance, science and discoveries for free. Practical lessons are open to everyone regardless of family finances."])}</p>
        <div className="future-cards"><Link className="future-card-link" href="/finance">TeenFinance →</Link><Link className="future-card-link" href="/explore">TeenExplore →</Link></div>
      </section>}
    </main><footer className="future-footer"><span>TeenFuture · {t(["Бесплатная образовательная платформа","Bepul ta’lim platformasi","Free educational platform"])}</span>
      <Link href="/about">{t(["О платформе","Platforma haqida","About"])}</Link></footer>
  </div>;
}

