"use client";
import { useState } from "react";
import { planets, type Experience } from "@/lib/explore-content";
import { tr, type Text } from "@/lib/i18n";
import type { Language } from "@/lib/model";

const labels = {
  compare: ["Сравнить с","Bilan solishtirish","Compare with"],
  diameter: ["Диаметр, км","Diametr, km","Diameter, km"],
  distance: ["Среднее расстояние от Солнца, млн км","Quyoshdan o‘rtacha masofa, mln km","Mean distance from Sun, million km"],
  scale: ["Размеры планет показаны схематично.","Sayyoralar o‘lchami sxematik ko‘rsatilgan.","Planet sizes are schematic."],
  lift: ["Подъёмная сила","Ko‘tarish kuchi","Lift"], weight: ["Вес","Og‘irlik","Weight"],
  thrust: ["Тяга","Tortish","Thrust"], drag: ["Сопротивление","Qarshilik","Drag"],
  force: ["Сила, Н","Kuch, N","Force, N"], mass: ["Масса, кг","Massa, kg","Mass, kg"],
  accel: ["Ускорение, м/с²","Tezlanish, m/s²","Acceleration, m/s²"],
  ideal: ["Упрощённая модель прямолинейного движения.","To‘g‘ri chiziqli harakatning sodda modeli.","A simplified straight-line motion model."],
  balance: ["Сравни длины стрелок. Модель не рассчитывает реальный полёт.","Strelkalar uzunligini solishtiring. Model haqiqiy parvozni hisoblamaydi.","Compare arrow lengths. This model does not calculate real flight."],
  water: ["Путь воды","Suv yo‘li","Water journey"],
  evaporation: ["Испарение","Bug‘lanish","Evaporation"], condensation: ["Конденсация","Kondensatsiya","Condensation"],
  rain: ["Осадки","Yog‘in","Precipitation"], runoff: ["Сток","Oqim","Runoff"],
  evaporationInfo: ["Жидкая вода переходит в водяной пар.","Suyuq suv bug‘ga aylanadi.","Liquid water becomes water vapor."],
  condensationInfo: ["Пар охлаждается и образует капли.","Bug‘ sovib tomchilarga aylanadi.","Vapor cools and forms droplets."],
  rainInfo: ["Капли или кристаллы льда падают на поверхность.","Tomchilar yoki muz kristallari yerga tushadi.","Drops or ice crystals fall to the surface."],
  runoffInfo: ["Часть воды течёт по поверхности к рекам и океану.","Suvning bir qismi daryolar va okeanga oqadi.","Some water flows across land toward rivers and oceans."],
  polar: ["Полярная","Qutbiy","Polar"], geo: ["Геостационарная","Geostatsionar","Geostationary"],
  polarInfo: ["Орбита проходит над высокими широтами.","Orbita yuqori kengliklardan o‘tadi.","The orbit passes over high latitudes."],
  geoInfo: ["Спутник кажется неподвижным над экватором.","Yo‘ldosh ekvator ustida harakatsizdek ko‘rinadi.","The satellite appears fixed above the equator."],
  solid: ["Твёрдое","Qattiq","Solid"], liquid: ["Жидкое","Suyuq","Liquid"], gas: ["Газ","Gaz","Gas"],
  solidInfo: ["Сохраняет форму и объём.","Shakl va hajmni saqlaydi.","Keeps shape and volume."],
  liquidInfo: ["Принимает форму сосуда, сохраняя объём.","Hajmini saqlab idish shaklini oladi.","Takes the container’s shape while keeping volume."],
  gasInfo: ["Заполняет доступное пространство.","Bo‘sh joyni to‘ldiradi.","Fills the available space."],
  pattern: ["Выбери изображённый признак","Tasvirlangan belgini tanlang","Choose the illustrated feature"],
  circle: ["Круг","Doira","Circle"], line: ["Линия","Chiziq","Line"],
  map: ["Схематичная карта мира","Dunyoning sxematik xaritasi","Schematic world map"],
  pacific: ["Тихий океан","Tinch okeani","Pacific Ocean"], atlantic: ["Атлантический океан","Atlantika okeani","Atlantic Ocean"],
  asia: ["Азия","Osiyo","Asia"], ocean: ["Океан обменивается водой и энергией с атмосферой.","Okean atmosfera bilan suv va energiya almashadi.","The ocean exchanges water and energy with the atmosphere."],
  land: ["На суше вода может стекать в реки или проникать в почву.","Quruqlikda suv daryolarga oqishi yoki tuproqqa singishi mumkin.","On land water can run into rivers or soak into soil."],
  timeline: ["Хронология","Vaqt chizig‘i","Timeline"],
  wright: ["Полёты братьев Райт","Rayt aka-ukalarining parvozlari","Wright brothers’ flights"],
  voyager: ["Старт аппаратов Voyager","Voyager apparatlari uchirilishi","Voyager launches"],
  wing: ["Крыло","Qanot","Wing"], cabin: ["Кабина","Kabina","Cockpit"], tail: ["Хвост","Dum","Tail"],
  wingInfo: ["Крыло создаёт подъёмную силу.","Qanot ko‘tarish kuchini hosil qiladi.","The wing produces lift."],
  cabinInfo: ["В кабине экипаж видит показания приборов.","Kabinada ekipaj asboblar ko‘rsatkichlarini ko‘radi.","The crew reads instruments in the cockpit."],
  tailInfo: ["Хвост помогает устойчивости самолёта.","Dum samolyot barqarorligiga yordam beradi.","The tail helps stabilize the airplane."],
  plant: ["Растения","O‘simliklar","Plants"], animal: ["Животные","Hayvonlar","Animals"], decomposer: ["Разлагатели","Parchalovchilar","Decomposers"],
  plantInfo: ["Растения получают энергию света.","O‘simliklar yorug‘lik energiyasini oladi.","Plants capture energy from light."],
  animalInfo: ["Животные получают энергию из пищи.","Hayvonlar energiyani oziqdan oladi.","Animals get energy from food."],
  decomposerInfo: ["Разлагатели возвращают вещества в среду.","Parchalovchilar moddalarni muhitga qaytaradi.","Decomposers return materials to the environment."],
  total: ["Всего частей","Jami qismlar","Total parts"], chosen: ["Выбрано частей","Tanlangan qismlar","Selected parts"],
  tower: ["Рядом с аэропортом","Aeroport yaqinida","Near an airport"], enroute: ["На маршруте","Yo‘nalishda","En route"],
  towerInfo: ["Диспетчеры координируют движение в районе аэропорта.","Dispetcherlar aeroport atrofidagi harakatni muvofiqlashtiradi.","Controllers coordinate movement around an airport."],
  enrouteInfo: ["Другие диспетчеры следят за движением между районами аэропортов.","Boshqa dispetcherlar aeroportlar orasidagi harakatni kuzatadi.","Other controllers monitor traffic between airport areas."],
  lighting: ["Электрическое освещение","Elektr yoritish","Electric lighting"], century: ["XIX век","XIX asr","19th century"],
  bear: ["Белый медведь","Oq ayiq","Polar bear"], camel: ["Верблюд","Tuya","Camel"], dolphin: ["Дельфин","Delfin","Dolphin"],
  bearInfo: ["Арктический морской лёд. Густой мех помогает сохранять тепло.","Arktika dengiz muzlari. Qalin jun issiqlikni saqlaydi.","Arctic sea ice. Thick fur helps retain heat."],
  camelInfo: ["Засушливые районы. В горбах хранится жир.","Quruq hududlar. O‘rkachida yog‘ saqlanadi.","Dry regions. Humps store fat."],
  dolphinInfo: ["Океаны. Дельфин дышит воздухом у поверхности.","Okeanlar. Delfin suv yuzasida havo bilan nafas oladi.","Oceans. Dolphins breathe air at the surface."],
  weather: ["Погода","Ob-havo","Weather"], climate: ["Климат","Iqlim","Climate"],
  weatherInfo: ["Условия сегодня и в ближайшие дни.","Bugun va yaqin kunlardagi sharoit.","Conditions today and over the next few days."],
  climateInfo: ["Типичные условия за много лет.","Ko‘p yillardagi odatiy sharoit.","Typical conditions over many years."],
  source: ["Источник","Manba","Source"]
} satisfies Record<string, Text>;
type Label = keyof typeof labels;
export default function ExploreLab({ kind, lang, onInteract }: { kind: Experience; lang: Language; onInteract: () => void }) {
  const t = (key: Label) => tr(labels[key], lang);
  const [selected, setSelected] = useState(0);
  const [compare, setCompare] = useState(2);
  const [force, setForce] = useState(10);
  const [mass, setMass] = useState(2);
  const [forces, setForces] = useState([5, 5, 5, 5]);
  const [pattern, setPattern] = useState(false);
  const [matched, setMatched] = useState(false);
  const [parts, setParts] = useState(4);
  const [chosen, setChosen] = useState(2);
  const choose = (i: number) => { setSelected(i); onInteract(); };
  const buttons = (keys: Label[]) => <div className="explore-options">{keys.map((k,i) =>
    <button key={k} aria-pressed={selected === i} onClick={() => choose(i)}>{t(k)}</button>)}</div>;
  if (kind === "planets") {
    const p = planets[selected], q = planets[compare];
    return <div className="explore-lab"><div className="explore-options">{planets.map((p,i) =>
      <button key={i} aria-pressed={selected === i} onClick={() => choose(i)}>{tr(p.name, lang)}</button>)}</div>
      <label>{t("compare")} <select value={compare} onChange={e => { setCompare(+e.target.value); onInteract(); }}>
        {planets.map((p,i) => <option value={i} key={i}>{tr(p.name, lang)}</option>)}</select></label>
      <div className="planet-compare">{[p,q].map((v,i) => <div key={i}><i style={{ background: v.color, width: 35 + 105 * v.diameter / 142984, height: 35 + 105 * v.diameter / 142984 }}/><strong>{tr(v.name,lang)}</strong><span>{t("diameter")} · {v.diameter.toLocaleString(lang)}</span></div>)}</div>
      <p>{t("distance")} · {p.distance.toLocaleString(lang)}</p><small>{t("scale")}</small></div>;
  }
  if (kind === "animals") return <div className="explore-lab">{buttons(["bear","camel","dolphin"])}
    <svg viewBox="0 0 320 130" className="lab-svg" aria-hidden="true">
      <rect width="320" height="130" rx="14" fill={["#b8dce9","#e5c58e","#479bc1"][selected]}/>
      {selected === 0 ? <g fill="#f4f5e8" stroke="#91b4c7" strokeWidth="2">
        <ellipse cx="150" cy="66" rx="66" ry="29"/><circle cx="211" cy="54" r="23"/><circle cx="204" cy="33" r="8"/>
        <path d="M102 78 l-5 30 h19 l12 -29 M165 81 l5 27 h20 l-2 -31"/>
      </g> : selected === 1 ? <g fill="#b77b43" stroke="#986337" strokeWidth="2">
        <path d="M70 73 Q82 49 111 54 Q126 19 151 50 Q170 32 185 57 L207 46 219 23 237 27 241 40 223 46 214 78 184 87 104 87Z"/>
        <path d="M101 79 l-8 36 h10 l17 -33 M168 81 l6 33 h10 l2 -38"/>
      </g> : <g fill="#c4e6ee" stroke="#81b9d2" strokeWidth="2">
        <path d="M55 77 Q95 35 175 52 L206 36 198 57 Q226 58 248 71 L267 76 242 81 Q177 100 100 80 L66 101 72 80Z"/>
        <path d="M137 78 l-10 24 32 -20 M150 53 l16 -21 11 22"/>
      </g>}
    </svg>
    <p role="status">{t((["bearInfo","camelInfo","dolphinInfo"] as const)[selected])}</p>
    <a className="explore-source" href={["https://animals.sandiegozoo.org/animals/polar-bear","https://animals.sandiegozoo.org/animals/camel","https://animals.sandiegozoo.org/animals/dolphin"][selected]} target="_blank" rel="noreferrer">{t("source")} ↗</a>
  </div>;
  if (kind === "climate") return <div className="explore-lab">{buttons(["weather","climate"])}
    <div className="fraction-bar" aria-hidden="true">{Array.from({length:selected ? 12 : 3},(_,i) => <i key={i} style={{ background: selected ? "#7765d9" : "#5dbcae" }}/>)}</div>
    <p role="status">{t(selected ? "climateInfo" : "weatherInfo")}</p></div>;
  if (kind === "fractions") return <div className="explore-lab">
    <label className="lab-range">{t("total")} <input type="range" min="2" max="10" value={parts} onChange={e => { const n=+e.target.value; setParts(n); setChosen(Math.min(chosen,n)); onInteract(); }}/><b>{parts}</b></label>
    <label className="lab-range">{t("chosen")} <input type="range" min="0" max={parts} value={chosen} onChange={e => { setChosen(+e.target.value); onInteract(); }}/><b>{chosen}</b></label>
    <div className="fraction-bar">{Array.from({length:parts},(_,i) => <i key={i} style={{background: i < chosen ? "#7765d9" : "#d8e1f4"}}/>)}</div>
    <p role="status">{chosen} / {parts}</p></div>;
  if (kind === "traffic") return <div className="explore-lab">{buttons(["tower","enroute"])}
    <svg viewBox="0 0 320 120" className="lab-svg" aria-hidden="true">
      <path d="M15 85 Q90 15 160 58 T305 30" stroke="#899fe2" strokeWidth="3" strokeDasharray="6 5" fill="none"/>
      <circle cx={selected ? 220 : 62} cy={selected ? 54 : 48} r="12" fill="#5ce0d0"/>
      <circle cx="160" cy="58" r="8" fill="#a998ff"/><circle cx="290" cy="34" r="8" fill="#a998ff"/>
    </svg><p role="status">{t(selected ? "enrouteInfo" : "towerInfo")}</p></div>;
  if (kind === "aircraft") return <div className="explore-lab">
    <svg viewBox="0 0 360 150" className="lab-svg" aria-hidden="true">
      <path d="M30 78 Q55 55 115 61 L286 64 L320 45 L313 75 L278 87 L95 91 Q48 91 30 78Z" fill={selected===1 ? "#a998ff" : "#9dc5ef"}/>
      <path d="M140 68 L192 24 L214 24 L178 73 L214 120 L190 120Z" fill={selected===0 ? "#5ce0d0" : "#6386ca"}/>
      <path d="M278 66 L300 31 L318 31 L309 72Z" fill={selected===2 ? "#5ce0d0" : "#6386ca"}/>
      <circle cx="65" cy="72" r={selected===1 ? 8 : 4} fill="#263c70"/>
    </svg>{buttons(["wing","cabin","tail"])}
    <p role="status">{t((["wingInfo","cabinInfo","tailInfo"] as const)[selected])}</p></div>;
  if (kind === "ecosystem") return <div className="explore-lab">
    <svg viewBox="0 0 320 100" className="lab-svg" aria-hidden="true">
      <circle cx="55" cy="50" r="25" fill={selected===0 ? "#5ce0d0" : "#6d9c8f"}/>
      <path d="M88 50 H125 M119 44 L125 50 119 56 M191 50 H228 M222 44 L228 50 222 56" stroke="#a998ff" strokeWidth="4" fill="none"/>
      <circle cx="158" cy="50" r="25" fill={selected===1 ? "#5ce0d0" : "#8b87bf"}/>
      <circle cx="260" cy="50" r="25" fill={selected===2 ? "#5ce0d0" : "#b99c78"}/>
    </svg>{buttons(["plant","animal","decomposer"])}
    <p role="status">{t((["plantInfo","animalInfo","decomposerInfo"] as const)[selected])}</p></div>;
  if (kind === "flight") return <div className="explore-lab">
    <svg viewBox="0 0 360 230" className="lab-svg" role="img" aria-label={t("balance")}>
      <path d="M66 119 Q93 99 146 104 L245 108 L282 95 L278 116 L248 127 L115 132 Q79 131 66 119Z" fill="#9dc5ef"/>
      <path d="M145 111 L194 78 L213 78 L187 115 L211 142 L194 142 L155 124Z" fill="#6386ca"/>
      {[[175,95,0,-1],[175,137,0,1],[258,117,1,0],[80,117,-1,0]].map(([x,y,dx,dy],i) => {
        const len = 18 + forces[i]*5, ex=x+dx*len, ey=y+dy*len;
        return <g key={i} stroke={["#40d5bc","#ffb879","#a999ff","#80baff"][i]} strokeWidth="4" fill="none"><path d={`M${x} ${y} L${ex} ${ey} M${ex-dx*8-dy*5} ${ey-dy*8+dx*5} L${ex} ${ey} L${ex-dx*8+dy*5} ${ey-dy*8-dx*5}`}/></g>;
      })}</svg>
    {(["lift","weight","thrust","drag"] as const).map((k,i) => <label className="lab-range" key={k}>{t(k)} <input type="range" min="0" max="10" value={forces[i]} onChange={e => { setForces(forces.map((v,j) => i===j ? +e.target.value : v)); onInteract(); }}/><b>{forces[i]}</b></label>)}
    <small>{t("balance")}</small></div>;
  if (kind === "forces") return <div className="explore-lab">
    <label className="lab-range">{t("force")} <input type="range" min="0" max="20" value={force} onChange={e => { setForce(+e.target.value); onInteract(); }}/><b>{force}</b></label>
    <label className="lab-range">{t("mass")} <input type="range" min="1" max="10" value={mass} onChange={e => { setMass(+e.target.value); onInteract(); }}/><b>{mass}</b></label>
    <div className="lab-track"><i style={{ width: Math.min(100, force/mass*5)+"%" }}/></div>
    <p role="status">{t("accel")} · {(force/mass).toLocaleString(lang,{maximumFractionDigits:2})}</p><small>{t("ideal")}</small></div>;
  if (kind === "water") return <div className="explore-lab">
    {buttons(["evaporation","condensation","rain","runoff"])}
    <svg viewBox="0 0 320 130" className="lab-svg" aria-hidden="true"><circle cx="44" cy="32" r="20" fill="#f6cf73"/>
      <path d="M0 100 Q50 85 100 100 T200 100 T320 100 V130 H0Z" fill="#3f94c5"/>
      <path d="M173 42 Q180 20 200 33 Q220 12 240 36 Q268 30 274 50 H171Z" fill="#d5e9ff"/>
      <path d={["M85 90 Q95 48 167 42","M165 42 Q200 20 241 42","M225 53 L225 92","M260 105 Q210 112 150 106"][selected]} stroke="#5ce0d0" strokeWidth="5" fill="none" strokeDasharray="7 5"/></svg>
    <p role="status">{t((["evaporationInfo","condensationInfo","rainInfo","runoffInfo"] as const)[selected])}</p></div>;
  if (kind === "satellites") return <div className="explore-lab">{buttons(["polar","geo"])}
    <svg viewBox="0 0 320 150" className="lab-svg" aria-hidden="true"><circle cx="160" cy="75" r="45" fill="#368fbd"/>
      <ellipse cx="160" cy="75" rx={selected ? 125 : 54} ry={selected ? 26 : 70} fill="none" stroke="#a593ff" strokeWidth="3" strokeDasharray="5 4"/>
      <circle cx={selected ? 285 : 160} cy={selected ? 75 : 5} r="7" fill="#62e3cc"/></svg>
    <p role="status">{t(selected ? "geoInfo" : "polarInfo")}</p></div>;
  if (kind === "matter") return <div className="explore-lab">{buttons(["solid","liquid","gas"])}
    <svg viewBox="0 0 320 140" className="lab-svg" aria-hidden="true"><rect x="55" y="8" width="210" height="124" rx="12" fill="none" stroke="#a9b8df" strokeWidth="2"/>
      {Array.from({length:24},(_,i) => <circle key={i} cx={selected===0 ? 110+(i%6)*19 : selected===1 ? 75+(i%8)*23+(Math.floor(i/8)%2)*4 : 70+((i*67)%180)}
        cy={selected===0 ? 76+Math.floor(i/6)*14 : selected===1 ? 85+Math.floor(i/8)*17+(i%2)*3 : 18+((i*37)%105)} r="6" fill="#8f9eff"/>)}</svg>
    <p>{t((["solidInfo","liquidInfo","gasInfo"] as const)[selected])}</p></div>;
  if (kind === "patterns") return <div className="explore-lab"><p>{t("pattern")}</p>
    <svg viewBox="0 0 200 85" className="lab-svg" aria-hidden="true">{pattern ? <path d="M55 42 H145" stroke="#5dd9cf" strokeWidth="7"/> : <circle cx="100" cy="42" r="28" fill="#a998ff"/>}</svg>
    {(["circle","line"] as const).map((k,i) => <button className="lab-choice" key={k} onClick={() => { setMatched(i === (pattern ? 1 : 0)); onInteract(); }}>{t(k)}</button>)}
    <button className="lab-choice" onClick={() => { setPattern(!pattern); setMatched(false); onInteract(); }}>↻</button>
    {matched && <p role="status">✓</p>}</div>;
  if (kind === "earth") return <div className="explore-lab"><p>{t("map")}</p>
    <svg viewBox="0 0 360 180" className="lab-svg" aria-hidden="true"><rect width="360" height="180" rx="12" fill="#286b9e"/>
      <g fill="#67a893"><path d="M20 42 L55 25 95 34 119 56 93 70 73 91 56 80 42 65Z"/><path d="M90 90 L116 91 132 110 121 144 106 164 96 137Z"/>
      <path d="M153 44 L184 28 210 37 230 29 283 35 323 52 296 77 259 72 239 91 211 72 182 68Z"/><path d="M169 72 L198 75 211 100 192 139 175 122 160 91Z"/><path d="M277 114 L307 108 327 128 301 142 279 132Z"/></g>
      <circle cx={[22,143,250][selected]} cy={[95,80,55][selected]} r="7" fill="#ffe087"/></svg>
    {buttons(["pacific","atlantic","asia"])}<p>{t(selected===2 ? "land" : "ocean")}</p></div>;
  return <div className="explore-lab"><p>{t("timeline")}</p>{buttons(["lighting","wright","voyager"])}
    <div className="timeline-event"><strong>{selected === 0 ? t("century") : selected === 1 ? "1903" : "1977"}</strong><p>{t((["lighting","wright","voyager"] as const)[selected])}</p></div></div>;
}

