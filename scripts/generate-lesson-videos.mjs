import { createRequire } from "node:module";
import { mkdir, writeFile, mkdtemp, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import os from "node:os";

// Run from the project root with an ffmpeg executable and an output directory.
const [ffmpeg, output] = process.argv.slice(2);
if (!ffmpeg || !output) throw new Error("Usage: node scripts/generate-lesson-videos.mjs FFMPEG OUTPUT");
const require = createRequire(path.resolve("package.json"));
const sharp = require("sharp");
const scenes = {
  budget: {
    ru: [["План на месяц","Представь, что у тебя есть 50 000 UZS. Бюджет поможет решить, куда они пойдут."],["Раздели сумму","Например, 30 000 на нужды, 10 000 на желания и 10 000 в накопления."],["Проверь итог","30 000 + 10 000 + 10 000 = 50 000. План укладывается в доступную сумму."],["Твой выбор","Категории и суммы выбираешь ты. Если планы изменились, пересмотри бюджет."]],
    uz: [["Oylik reja","Tasavvur qiling, sizda 50 000 UZS bor. Budjet pulni qayerga sarflashni rejalashga yordam beradi."],["Summani taqsimlang","Masalan, 30 000 ehtiyojga, 10 000 istakka va 10 000 jamg‘armaga."],["Jami tekshiring","30 000 + 10 000 + 10 000 = 50 000. Reja mavjud summaga mos."],["Tanlov sizniki","Toifalar va summalarni o‘zingiz tanlaysiz. Rejalar o‘zgarsa, budjetni qayta ko‘ring."]],
    en: [["A monthly plan","Imagine you have 50,000 UZS. A budget helps you decide where it goes."],["Divide the amount","For example, 30,000 for needs, 10,000 for wants and 10,000 for savings."],["Check the total","30,000 + 10,000 + 10,000 = 50,000. The plan fits your available money."],["Your choice","You choose the categories and amounts. Review the plan when things change."]]
  },
  saving: {
    ru: [["Выбери цель","Допустим, ты хочешь накопить 60 000 UZS на книгу. Назови цель и запиши сумму."],["Разбей на части","Если откладывать по 10 000 UZS каждую неделю, можно отслеживать прогресс."],["Посчитай время","60 000 ÷ 10 000 = 6. При таком плане понадобится шесть недель."],["План можно менять","Выбирай удобную сумму сам. Если взносы меняются, пересчитай срок."]],
    uz: [["Maqsad tanlang","Masalan, kitob uchun 60 000 UZS jamg‘armoqchisiz. Maqsad nomi va summani yozing."],["Qismlarga bo‘ling","Har hafta 10 000 UZS ajratsangiz, jamg‘arma o‘sishini kuzatishingiz mumkin."],["Muddatni hisoblang","60 000 ÷ 10 000 = 6. Bu reja bilan olti hafta kerak bo‘ladi."],["Reja o‘zgarishi mumkin","Qulay summani o‘zingiz tanlang. Badallar o‘zgarsa, muddatni qayta hisoblang."]],
    en: [["Choose a goal","Suppose you want to save 60,000 UZS for a book. Write down the goal and amount."],["Break it into parts","Saving 10,000 UZS each week lets you track how your savings grow."],["Calculate the time","60,000 ÷ 10,000 = 6. At that rate, the goal takes six weeks."],["Adjust your plan","Choose an amount that works for you. Recalculate if contributions change."]]
  },
  inflation: {
    ru: [["Что такое инфляция?","Инфляция — общий рост цен со временем. Не все товары дорожают одинаково."],["Пример с ценой","Если тетрадь стоила 5 000 UZS, а стала стоить 6 000, цена выросла."],["Сила денег","На 30 000 UZS раньше можно было купить 6 таких тетрадей, теперь — 5."],["Сравнивай цены","При долгом планировании проверяй актуальные цены и при необходимости меняй цель."]],
    uz: [["Inflyatsiya nima?","Inflyatsiya — vaqt o‘tishi bilan narxlarning umumiy oshishi. Barcha narxlar bir xil oshmaydi."],["Narx misoli","Daftar 5 000 UZS edi, keyin 6 000 bo‘ldi. Uning narxi oshdi."],["Pulning xarid kuchi","30 000 UZS ga avval 6 ta daftar olish mumkin edi, endi esa 5 ta."],["Narxlarni solishtiring","Uzoq muddatli rejada joriy narxlarni tekshiring va kerak bo‘lsa maqsadni yangilang."]],
    en: [["What is inflation?","Inflation is a general rise in prices over time. Individual prices can change differently."],["A price example","A notebook used to cost 5,000 UZS and now costs 6,000. Its price has risen."],["Purchasing power","With 30,000 UZS you could buy 6 notebooks before. Now you can buy 5."],["Compare prices","When planning ahead, check current prices and adjust your target if needed."]]
  },
  banking: {
    ru: [["Что делает банк?","Банк может хранить деньги на счёте и проводить платежи. Здесь мы используем виртуальный счёт."],["Условия важны","У банковских услуг могут быть комиссии, лимиты и возрастные условия."],["Сравни пример","Если перевод стоит 1 000 UZS, то за перевод 20 000 общая сумма будет 21 000."],["Перед решением","Прочитай условия вместе с доверенным взрослым. В TeenFinance реальных платежей нет."]],
    uz: [["Bank nima qiladi?","Bank hisobda pul saqlashi va to‘lovlarni amalga oshirishi mumkin. Bu yerda hisob virtual."],["Shartlar muhim","Bank xizmatlarida komissiya, limit va yoshga oid shartlar bo‘lishi mumkin."],["Misolni solishtiring","20 000 UZS o‘tkazma uchun komissiya 1 000 bo‘lsa, jami 21 000 bo‘ladi."],["Qarordan oldin","Shartlarni ishonchli katta bilan o‘qing. TeenFinance da haqiqiy to‘lovlar yo‘q."]],
    en: [["What does a bank do?","A bank can hold money in an account and process payments. This classroom account is virtual."],["Terms matter","Banking services may have fees, limits and age requirements."],["Compare an example","If a 20,000 UZS transfer costs 1,000 UZS in fees, the total is 21,000."],["Before deciding","Read the terms with a trusted adult. TeenFinance does not make real payments."]]
  },
  investing: {
    ru: [["Что такое инвестиции?","Инвестиция — вложение в актив, стоимость которого может меняться."],["Цена меняется","Актив может подорожать или подешеветь. Возможная прибыль не гарантирована."],["Пример риска","Если условный актив стоил 10 000, а стал стоить 8 000 UZS, его стоимость снизилась."],["Помни о риске","Распределение между активами может уменьшить часть рисков. Потери всё равно возможны."]],
    uz: [["Investitsiya nima?","Investitsiya — qiymati o‘zgarishi mumkin bo‘lgan aktivga mablag‘ kiritish."],["Qiymat o‘zgaradi","Aktiv qimmatlashishi yoki arzonlashishi mumkin. Foyda kafolatlanmaydi."],["Xavfga misol","Aktiv 10 000 UZS dan 8 000 ga tushsa, uning qiymati kamaygan bo‘ladi."],["Xavfni eslang","Turli aktivlarga taqsimlash ayrim xavflarni kamaytirishi mumkin. Zarar ehtimoli qoladi."]],
    en: [["What is investing?","Investing means putting money into an asset whose value can change."],["Prices can move","An asset may rise or fall in value. A return is never guaranteed."],["An example of risk","If an example asset falls from 10,000 to 8,000 UZS, its value has decreased."],["Remember the risk","Spreading across assets may reduce some risks. Losses are still possible."]]
  },
  "financial-safety": {
    ru: [["Осторожно с обещаниями","Предложение гарантированной высокой прибыли может быть тревожным признаком."],["Сделай паузу","Если тебя торопят с оплатой, остановись. У тебя есть время подумать."],["Проверь условия","Спроси, кто предлагает услугу и какие есть риски. Обсуди предложение с доверенным взрослым."],["Не плати под давлением","Сомнительное обещание можно отклонить. Решение должно быть спокойным и обдуманным."]],
    uz: [["Va’dalarga ehtiyot bo‘ling","Kafolatlangan katta foyda va’dasi shubhali belgi bo‘lishi mumkin."],["To‘xtab o‘ylang","To‘lovga shoshirishsa, to‘xtang. O‘ylash uchun vaqtingiz bor."],["Shartlarni tekshiring","Xizmatni kim taklif qilayotgani va xavflarni so‘rang. Ishonchli katta bilan muhokama qiling."],["Bosim ostida to‘lamang","Shubhali taklifni rad etish mumkin. Qarorni xotirjam o‘ylab qabul qiling."]],
    en: [["Be wary of promises","A promise of guaranteed high returns can be a warning sign."],["Pause first","If someone pressures you to pay quickly, stop. Take time to think."],["Check the terms","Ask who offers the service and what the risks are. Discuss it with a trusted adult."],["Avoid pressure","You can decline a questionable offer. Make decisions calmly and thoughtfully."]]
  }
};
const labels = { ru: ["TeenFinance · Академия", "Шаг"], uz: ["TeenFinance · Akademiya", "Qadam"], en: ["TeenFinance · Academy", "Step"] };
const escape = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function wrap(s, max) {
  const lines = [""];
  for (const word of s.split(" ")) {
    const i = lines.length - 1;
    if (lines[i] && (lines[i] + " " + word).length > max) lines.push(word);
    else lines[i] += (lines[i] ? " " : "") + word;
  }
  return lines;
}
function slide(title, body, lang, index) {
  const heading = wrap(title, 25);
  const lines = wrap(body, 39);
  const text = (rows, y, size, gap, color, weight) => rows.map((line, i) =>
    `<text x="48" y="${y+i*gap}" font-size="${size}" font-weight="${weight}" fill="${color}">${escape(line)}</text>`).join("");
  const bars = [58, 93, 76, 125].map((h, i) =>
    `<rect x="${582+i*39}" y="${337-h}" width="25" height="${h}" rx="7" fill="${["#34d399","#6ee7b7","#10b981","#a7f3d0"][i]}" opacity=".9"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#102437"/><stop offset="1" stop-color="#10483e"/></linearGradient>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#a7f3d0" stroke-opacity=".08"/></pattern></defs>
    <rect width="800" height="450" fill="url(#bg)"/><rect width="800" height="450" fill="url(#grid)"/>
    <g font-family="Arial, sans-serif">
      <rect x="38" y="28" width="255" height="35" rx="17" fill="#1d5149"/>
      <text x="52" y="51" fill="#a7f3d0" font-size="17" font-weight="bold">${labels[lang][0]}</text>
      ${text(heading, 116, 35, 40, "#ffffff", "bold")}
      ${text(lines, 124+heading.length*40, 23, 31, "#e2e8f0", "normal")}
      <circle cx="649" cy="238" r="103" fill="#1b5c50" opacity=".5"/>
      <path d="M566 339h198" stroke="#6ee7b7" stroke-opacity=".45" stroke-width="2"/>
      ${bars}
      <path d="M583 249l43-34 38 14 63-68" stroke="#a7f3d0" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M714 162l15-3-3 16" stroke="#a7f3d0" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="48" y="416" font-size="16" fill="#a7f3d0">${labels[lang][1]} ${index+1} / 4</text>
      ${[0,1,2,3].map(i=>`<rect x="${206+i*138}" y="407" width="126" height="6" rx="3" fill="${i<=index?"#6ee7b7":"#31534e"}"/>`).join("")}
    </g></svg>`;
}
await mkdir(output, { recursive: true });
const temp = await mkdtemp(path.join(os.tmpdir(), "teenfinance-video-"));
try {
  for (const [id, languages] of Object.entries(scenes)) for (const [lang, frames] of Object.entries(languages)) {
    await sharp(Buffer.from(slide(...frames[0], lang, 0))).webp({ quality: 85 })
      .toFile(path.join(output, `${id}-${lang}.webp`));
    const timestamp = seconds => `00:00:${String(seconds).padStart(2, "0")}.000`;
    const captions = "WEBVTT\n\n" + frames.map(([title, body], i) =>
      `${timestamp(i*8)} --> ${timestamp((i+1)*8)}\n${title}. ${body}\n`).join("\n");
    await writeFile(path.join(output, `${id}-${lang}.vtt`), captions);
    if (process.argv.includes("--assets-only")) continue;
    const images = [];
    for (let i=0; i<frames.length; i++) {
      const file = path.join(temp, `slide-${i}.png`);
      await sharp(Buffer.from(slide(...frames[i], lang, i))).png().toFile(file);
      images.push(file);
    }
    const filters = images.map((_, i) => `[${i}:v]zoompan=z='1+0.00015*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=160:s=800x450:fps=20,fade=t=in:st=0:d=0.25,fade=t=out:st=7.75:d=0.25[v${i}]`).join(";");
    const concat = images.map((_,i)=>`[v${i}]`).join("") + "concat=n=4:v=1:a=0,format=yuv420p[out]";
    const args = ["-hide_banner","-loglevel","error","-y","-filter_complex_threads","1",
      ...images.flatMap(file=>["-i",file]), "-filter_complex",filters+";"+concat, "-map","[out]",
      "-c:v","libx264","-threads","2","-preset","fast","-crf","25","-movflags","+faststart","-an",
      path.join(output, `${id}-${lang}.mp4`)];
    const result = spawnSync(ffmpeg, args, { encoding: "utf8", maxBuffer: 4e6 });
    if (result.status !== 0) throw new Error(result.stderr || String(result.error));
    console.log(`${id}-${lang}.mp4`);
  }
} finally { await rm(temp, { recursive: true, force: true }); }
