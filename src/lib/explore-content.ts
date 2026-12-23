import type { Text } from "./i18n";
export const exploreCategories = [
  { id: "space", icon: "✦", title: ["Космос и астрономия","Kosmos va astronomiya","Space & astronomy"] },
  { id: "aviation", icon: "✈", title: ["Авиация","Aviatsiya","Aviation"] },
  { id: "science", icon: "∿", title: ["Наука","Fan","Science"] },
  { id: "engineering", icon: "⚙", title: ["Технологии и инженерия","Texnologiya va muhandislik","Technology & engineering"] },
  { id: "earth", icon: "◉", title: ["Природа и Земля","Tabiat va Yer","Nature & Earth"] },
  { id: "history", icon: "⌛", title: ["История открытий","Kashfiyotlar tarixi","History of discoveries"] }
] as const satisfies readonly { id: string; icon: string; title: Text }[];
export type ExploreCategory = typeof exploreCategories[number]["id"];
export type Experience = "planets" | "flight" | "aircraft" | "forces" | "water" | "satellites" | "timeline" | "matter" | "earth" | "patterns" | "ecosystem" | "fractions" | "traffic" | "animals" | "climate";
export type ExploreLesson = {
  id: string; category: ExploreCategory; title: Text; summary: Text; body: Text; fact: Text;
  question: Text; answers: readonly [Text, Text]; correct: 0 | 1;
  level: 0 | 1 | 2; minutes: number; experience: Experience; source: string; verified: string;
};
const sources = {
  planets: "https://science.nasa.gov/solar-system/planet-sizes-and-locations-in-our-solar-system/",
  space: "https://science.nasa.gov/universe/galaxies/",
  black: "https://science.nasa.gov/universe/black-holes/",
  flight: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-aerodynamics/",
  forces: "https://openstax.org/books/physics/pages/4-introduction",
  water: "https://science.nasa.gov/earth/earth-observatory/the-water-cycle/",
  life: "https://science.nasa.gov/learn/heat/big-ideas/big-idea-2-1/",
  satellite: "https://science.nasa.gov/earth/earth-observatory/catalog-of-earth-satellite-orbits/",
  wright: "https://airandspace.si.edu/explore/stories/wright-brothers",
  voyager: "https://science.nasa.gov/mission/voyager/mission-overview/",
  invention: "https://invention.si.edu/invention-stories/thomas-edisons-inventive-life",
  matter: "https://openstax.org/books/chemistry/pages/1-2-phases-and-classification-of-matter",
  ai: "https://science.nasa.gov/science-research/artificial-intelligence-lunar-foundation-model/",
  fractions: "https://openstax.org/books/prealgebra/pages/4-introduction-to-fractions",
  traffic: "https://www.bls.gov/ooh/transportation-and-material-moving/air-traffic-controllers.htm",
  rover: "https://science.nasa.gov/planetary-science/programs/mars-exploration/rover-basics/",
  animals: "https://animals.sandiegozoo.org/animals/camel",
  climate: "https://science.nasa.gov/climate-change/faq/whats-the-difference-between-weather-and-climate/",
  engines: "https://www.grc.nasa.gov/WWW/K-12/UEET/StudentSite/engines.html"
};
const verified = "2026-12-23";
export const exploreLessons: ExploreLesson[] = [
  {
    id: "animal-habitats", category: "earth", level: 0, minutes: 3, experience: "animals", source: sources.animals, verified,
    title: ["Животные и их среда","Hayvonlar va ularning muhiti","Animals and habitats"],
    summary: ["Сравни животных из разных сред.","Turli muhitdagi hayvonlarni solishtiring.","Compare animals from different habitats."],
    body: ["Среда обитания даёт животному пищу и укрытие. Белые медведи связаны с арктическим льдом, дельфины живут в океанах, а верблюды встречаются в засушливых районах. Выбери животное в модели.","Yashash muhiti hayvonga oziq va boshpana beradi. Oq ayiqlar Arktika muzlari bilan bog‘liq, delfinlar okeanlarda, tuyalar esa quruq hududlarda yashaydi. Modelda hayvonni tanlang.","A habitat provides food and shelter. Polar bears depend on Arctic sea ice, dolphins live in oceans and camels occur in dry regions. Select an animal in the model."],
    fact: ["В горбах верблюда хранится жир.","Tuya o‘rkachida yog‘ saqlanadi.","A camel’s hump stores fat."],
    question: ["Что хранится в горбе верблюда?","Tuya o‘rkachida nima saqlanadi?","What does a camel’s hump store?"], answers: [["Жир","Yog‘","Fat"],["Вода","Suv","Water"]], correct: 0
  },
  {
    id: "weather-climate", category: "earth", level: 0, minutes: 3, experience: "climate", source: sources.climate, verified,
    title: ["Погода и климат","Ob-havo va iqlim","Weather and climate"],
    summary: ["Сравни короткие и долгие периоды.","Qisqa va uzoq davrlarni solishtiring.","Compare short and long timescales."],
    body: ["Погода описывает условия сейчас или в ближайшие дни. Климат описывает характерные условия за долгий период. Один дождливый день не определяет климат региона.","Ob-havo hozirgi yoki yaqin kunlardagi sharoitni bildiradi. Iqlim uzoq davrdagi odatiy sharoitni tasvirlaydi. Bitta yomg‘irli kun hudud iqlimini belgilamaydi.","Weather describes conditions now or over days. Climate describes typical conditions over a long period. One rainy day does not define a region’s climate."],
    fact: ["Для изучения климата сравнивают многолетние наблюдения.","Iqlimni o‘rganishda ko‘p yillik kuzatuvlar solishtiriladi.","Climate studies compare observations over many years."],
    question: ["Что описывает климат?","Iqlim nimani tasvirlaydi?","What does climate describe?"], answers: [["Долгосрочные условия","Uzoq muddatli sharoit","Long-term conditions"],["Погоду одного утра","Bir tonggi ob-havoni","One morning’s weather"]], correct: 0
  },
  {
    id: "robot-rover", category: "engineering", level: 0, minutes: 4, experience: "patterns", source: sources.rover, verified,
    title: ["Марсоход как робот","Mars roveri robot sifatida","A rover as a robot"],
    summary: ["Узнай, как робот воспринимает мир.","Robot atrofni qanday sezishini biling.","Explore how a robot observes its surroundings."],
    body: ["Марсоход использует камеры и другие приборы для наблюдений. Компьютер обрабатывает данные, а колёса помогают двигаться. Игра ниже упрощённо показывает распознавание формы.","Mars roveri kuzatish uchun kameralar va boshqa asboblardan foydalanadi. Kompyuter ma’lumotlarni qayta ishlaydi, g‘ildiraklar harakatga yordam beradi. Quyidagi o‘yin shaklni tanishni soddalashtiradi.","A rover uses cameras and other instruments to observe. A computer processes data and wheels enable movement. The game below simplifies recognizing a shape."],
    fact: ["У разных марсоходов разные научные задачи.","Turli roverlarning ilmiy vazifalari turlicha.","Different rovers have different science tasks."],
    question: ["Что помогает роверу видеть?","Roverga ko‘rishga nima yordam beradi?","What helps a rover see?"], answers: [["Камеры","Kameralar","Cameras"],["Колёса","G‘ildiraklar","Wheels"]], correct: 0
  },
  {
    id: "airplane-thrust", category: "aviation", level: 1, minutes: 4, experience: "flight", source: sources.engines, verified,
    title: ["Откуда берётся тяга","Tortish kuchi qayerdan keladi","Where thrust comes from"],
    summary: ["Сравни тягу и сопротивление.","Tortish va qarshilikni solishtiring.","Compare thrust and drag."],
    body: ["Винт или реактивный двигатель помогает самолёту двигаться вперёд. Воздух при этом получает импульс назад. В модели меняй стрелки тяги и сопротивления и сравнивай их длины.","Parrak yoki reaktiv dvigatel samolyotning oldinga yurishiga yordam beradi. Havo orqaga impuls oladi. Modelda tortish va qarshilik strelkalarini o‘zgartirib uzunliklarini solishtiring.","A propeller or jet engine helps move an airplane forward while giving air backward momentum. Change the thrust and drag arrows in the model and compare their lengths."],
    fact: ["Планер может лететь без работающего двигателя.","Planer ishlayotgan dvigatelsiz ucha oladi.","A glider can fly without a running engine."],
    question: ["Что направлено вперёд в простой модели?","Oddiy modelda nima oldinga yo‘naladi?","What points forward in the simple model?"], answers: [["Тяга","Tortish","Thrust"],["Сопротивление","Qarshilik","Drag"]], correct: 0
  },
  {
    id: "fractions", category: "science", level: 0, minutes: 3, experience: "fractions", source: sources.fractions, verified,
    title: ["Доли и дроби","Ulushlar va kasrlar","Parts and fractions"],
    summary: ["Меняй доли на полоске.","Chiziqdagi ulushlarni o‘zgartiring.","Change the parts in a bar."],
    body: ["Дробь показывает части целого. Нижнее число говорит, на сколько равных частей разделено целое. Верхнее показывает, сколько частей выбрано.","Kasr butunning qismlarini bildiradi. Pastki son butun nechta teng qismga bo‘linganini ko‘rsatadi. Yuqori son tanlangan qismlar sonini bildiradi.","A fraction describes parts of a whole. The bottom number shows how many equal parts there are. The top number shows how many are selected."],
    fact: ["Две четверти равны одной второй.","To‘rtdan ikki ikkidan birga teng.","Two quarters equal one half."],
    question: ["Сколько частей выбрано в дроби 3/4?","3/4 kasrida nechta qism tanlangan?","How many parts are selected in 3/4?"], answers: [["Три","Uch","Three"],["Четыре","To‘rt","Four"]], correct: 0
  },
  {
    id: "air-traffic", category: "aviation", level: 0, minutes: 3, experience: "traffic", source: sources.traffic, verified,
    title: ["Работа авиадиспетчера","Havo harakati dispetcheri ishi","Air traffic coordination"],
    summary: ["Узнай, как согласуют движение самолётов.","Samolyotlar harakati qanday muvofiqlashtirilishini biling.","Learn how aircraft movements are coordinated."],
    body: ["Диспетчеры наблюдают за движением и помогают сохранять расстояние между самолётами. Они связываются с экипажами и согласуют движение в своей зоне ответственности.","Dispetcherlar harakatni kuzatib, samolyotlar orasidagi masofani saqlashga yordam beradi. Ular ekipajlar bilan aloqa qilib, o‘z hududidagi harakatni muvofiqlashtiradi.","Controllers monitor traffic and help keep aircraft separated. They communicate with crews and coordinate movement in their area."],
    fact: ["Работа диспетчеров включает зоны рядом с аэропортами и между ними.","Dispetcherlar aeroportlar yaqinida va ular orasidagi hududlarda ishlaydi.","Controllers work both near airports and between them."],
    question: ["Что помогает сохранять диспетчер?","Dispetcher nimani saqlashga yordam beradi?","What do controllers help maintain?"], answers: [["Расстояние между самолётами","Samolyotlar orasidagi masofani","Separation between aircraft"],["Число пассажиров","Yo‘lovchilar sonini","Passenger counts"]], correct: 0
  },
  {
    id: "electric-light", category: "history", level: 1, minutes: 4, experience: "timeline", source: sources.invention, verified,
    title: ["История электрического освещения","Elektr yoritish tarixi","History of electric lighting"],
    summary: ["Исследуй роль изобретателей и команд.","Ixtirochilar va jamoalar rolini o‘rganing.","Explore the work of inventors and teams."],
    body: ["Электрический свет существовал до Эдисона. Его команда работала над системой освещения, включая лампы и распределение электричества. Изобретения часто развиваются благодаря работе многих людей.","Elektr yorug‘ligi Edisondan oldin ham mavjud edi. Uning jamoasi lampalar va elektr taqsimotini o‘z ichiga olgan yoritish tizimini ishlab chiqdi. Ixtirolar ko‘pincha ko‘plarning mehnati bilan rivojlanadi.","Electric lighting existed before Edison. His team developed a lighting system including lamps and electricity distribution. Inventions often develop through the work of many people."],
    fact: ["Эдисон работал над целой системой освещения.","Edison butun yoritish tizimi ustida ishlagan.","Edison worked on a whole lighting system."],
    question: ["Над чем работала команда Эдисона?","Edison jamoasi nima ustida ishlagan?","What did Edison’s team work on?"], answers: [["Над системой освещения","Yoritish tizimi ustida","A lighting system"],["Над первым самолётом","Birinchi samolyot ustida","The first airplane"]], correct: 0
  },
  {
    id: "states-of-matter", category: "science", level: 0, minutes: 3, experience: "matter", source: sources.matter, verified,
    title: ["Три состояния вещества","Moddaning uch holati","Three states of matter"],
    summary: ["Сравни твёрдое тело, жидкость и газ.","Qattiq jism, suyuqlik va gazni solishtiring.","Compare solids, liquids and gases."],
    body: ["Твёрдое тело сохраняет форму и объём. Жидкость сохраняет объём, но принимает форму сосуда. Газ заполняет доступное пространство. Модель показывает расположение частиц упрощённо.","Qattiq jism shakli va hajmini saqlaydi. Suyuqlik hajmini saqlab, idish shaklini oladi. Gaz bo‘sh joyni to‘ldiradi. Model zarrachalarni soddalashtirib ko‘rsatadi.","A solid keeps its shape and volume. A liquid keeps its volume but takes the shape of its container. A gas fills available space. The particle model is simplified."],
    fact: ["Вода встречается как лёд, жидкая вода и водяной пар.","Suv muz, suyuq suv va bug‘ shaklida uchraydi.","Water can be ice, liquid water or vapor."],
    question: ["Что заполняет доступное пространство?","Bo‘sh joyni nima to‘ldiradi?","What fills the available space?"], answers: [["Газ","Gaz","Gas"],["Твёрдое тело","Qattiq jism","A solid"]], correct: 0
  },
  {
    id: "ai-moon", category: "engineering", level: 1, minutes: 3, experience: "patterns", source: sources.ai, verified,
    title: ["ИИ и изучение Луны","SI va Oyni o‘rganish","AI and lunar exploration"],
    summary: ["Узнай, как модели помогают изучать снимки.","Modellar tasvirlarni o‘rganishga qanday yordam berishini biling.","See how models help study images."],
    body: ["Модель может искать повторяющиеся признаки на снимках. Учёные проверяют её выводы по данным. Упрощённая игра ниже показывает выбор признаков, она не является настоящей ИИ-моделью.","Model tasvirlarda takrorlanadigan belgilarni izlaydi. Olimlar xulosalarni ma’lumotlar bilan tekshiradi. Quyidagi oddiy o‘yin belgilarni tanlashni ko‘rsatadi, u haqiqiy SI modeli emas.","A model can look for recurring features in images. Scientists check its conclusions against data. The simple game below illustrates features and is not a real AI model."],
    fact: ["NASA и IBM изучают применение моделей к лунным данным.","NASA va IBM Oy ma’lumotlari uchun modellarni o‘rganmoqda.","NASA and IBM are exploring models for lunar data."],
    question: ["Что стоит сделать с ответом модели?","Model javobi bilan nima qilish kerak?","What should we do with a model’s answer?"], answers: [["Проверить по данным","Ma’lumot bilan tekshirish","Check it against data"],["Всегда считать верным","Doim to‘g‘ri deb bilish","Always assume it is right"]], correct: 0
  },
  {
    id: "solar-system", category: "space", level: 0, minutes: 4, experience: "planets", source: sources.planets, verified,
    title: ["Путешествие по планетам","Sayyoralar bo‘ylab sayohat","Journey through the planets"],
    summary: ["Сравни миры Солнечной системы.","Quyosh tizimi olamlarini solishtiring.","Compare worlds in our solar system."],
    body: ["Вокруг Солнца обращаются восемь планет. Ближе всего к нему Меркурий. Земля занимает третье место, а Юпитер — пятое. Выбери планету и сравни её размер с другой.","Quyosh atrofida sakkizta sayyora aylanadi. Merkuriy eng yaqin. Yer uchinchi, Yupiter beshinchi. Sayyorani tanlab, o‘lchamini boshqasi bilan solishtiring.","Eight planets orbit the Sun. Mercury is closest. Earth is third and Jupiter fifth. Select a planet and compare its size with another."],
    fact: ["Юпитер примерно в 11 раз шире Земли по экватору.","Yupiter ekvatorda Yerdan taxminan 11 baravar keng.","Jupiter is about 11 times as wide as Earth at the equator."],
    question: ["Какая планета третья от Солнца?","Quyoshdan uchinchi sayyora qaysi?","Which planet is third from the Sun?"], answers: [["Земля","Yer","Earth"],["Марс","Mars","Mars"]], correct: 0
  },
  {
    id: "galaxies", category: "space", level: 1, minutes: 4, experience: "planets", source: sources.space, verified,
    title: ["Что такое галактика","Galaktika nima","What is a galaxy"],
    summary: ["Узнай, где находится Солнечная система.","Quyosh tizimi qayerda ekanini biling.","Discover where our solar system lives."],
    body: ["Галактика объединяет звёзды, газ и пыль благодаря гравитации. Солнечная система находится в Млечном Пути. Планеты в модели ниже гораздо меньше галактики.","Galaktikada yulduzlar, gaz va chang tortishish bilan bog‘langan. Quyosh tizimi Somon yo‘lida joylashgan. Quyidagi sayyoralar galaktikadan ancha kichik.","Gravity holds stars, gas and dust together in a galaxy. Our solar system is in the Milky Way. The planets in the model below are much smaller than a galaxy."],
    fact: ["Млечный Путь имеет спиральную структуру.","Somon yo‘li spiral tuzilishga ega.","The Milky Way has a spiral structure."],
    question: ["Что связывает галактику?","Galaktikani nima bog‘laydi?","What holds a galaxy together?"], answers: [["Гравитация","Tortishish","Gravity"],["Свет Солнца","Quyosh nuri","Sunlight"]], correct: 0
  },
  {
    id: "black-holes", category: "space", level: 2, minutes: 5, experience: "planets", source: sources.black, verified,
    title: ["Чёрные дыры","Qora tuynuklar","Black holes"],
    summary: ["Разберись в границе, за которую не выходит свет.","Yorug‘lik chiqolmaydigan chegarani o‘rganing.","Explore the boundary that light cannot escape."],
    body: ["У чёрной дыры есть граница — горизонт событий. Изнутри неё свет не может выйти наружу. Астрономы изучают такие объекты по движению окружающих звёзд и излучению вещества рядом.","Qora tuynukda hodisalar gorizonti deb ataladigan chegara bor. Uning ichidan yorug‘lik chiqa olmaydi. Astronomlar yaqin yulduzlar harakati va modda nurlanishini o‘rganadilar.","A black hole has a boundary called the event horizon. Light cannot escape from inside it. Astronomers study nearby stars and light from surrounding matter."],
    fact: ["Не все чёрные дыры одинакового размера.","Qora tuynuklarning o‘lchamlari turlicha.","Black holes come in different sizes."],
    question: ["Что называют горизонтом событий?","Hodisalar gorizonti nima?","What is the event horizon?"], answers: [["Границу, изнутри которой свет не выходит","Ichidan yorug‘lik chiqmaydigan chegara","The boundary light cannot escape from inside"],["Поверхность планеты","Sayyora sirti","A planet surface"]], correct: 0
  },
  {
    id: "flight-forces", category: "aviation", level: 0, minutes: 4, experience: "flight", source: sources.flight, verified,
    title: ["Почему самолёт летит","Samolyot nega uchadi","Why airplanes fly"],
    summary: ["Поиграй с четырьмя силами полёта.","Parvozning to‘rt kuchini sinab ko‘ring.","Explore the four forces of flight."],
    body: ["Подъёмная сила направлена примерно поперёк потока воздуха. Вес тянет вниз, тяга движет вперёд, сопротивление мешает движению. В простом горизонтальном полёте силы могут уравновешиваться.","Ko‘tarish kuchi havo oqimiga taxminan tik yo‘naladi. Og‘irlik pastga, tortish oldinga, qarshilik esa harakatga teskari ta’sir qiladi. Oddiy tekis parvozda kuchlar muvozanatlashishi mumkin.","Lift acts roughly perpendicular to the airflow. Weight points down, thrust forward and drag opposes motion. In simple level flight the forces can balance."],
    fact: ["Сопротивление воздуха действует и на планер.","Havo qarshiligi planerga ham ta’sir qiladi.","Gliders also experience air resistance."],
    question: ["Какая сила направлена против движения в воздухе?","Havoda harakatga qaysi kuch qarshi?","Which force opposes motion through air?"], answers: [["Сопротивление","Qarshilik","Drag"],["Тяга","Tortish","Thrust"]], correct: 0
  },
  {
    id: "airplane-parts", category: "aviation", level: 0, minutes: 4, experience: "aircraft", source: sources.flight, verified,
    title: ["Как устроен пассажирский самолёт","Yo‘lovchi samolyoti tuzilishi","Inside a passenger airplane"],
    summary: ["Исследуй роль крыла и кабины.","Qanot va kabina vazifasini o‘rganing.","Explore the role of wings and the cabin."],
    body: ["Крыло помогает создавать подъёмную силу. В кабине экипаж видит показания приборов, например высоту и воздушную скорость. Модель ниже показывает силы, упрощая настоящий полёт.","Qanot ko‘tarish kuchini yaratishga yordam beradi. Kabinada ekipaj balandlik va havo tezligi kabi asbob ko‘rsatkichlarini ko‘radi. Quyidagi model haqiqiy parvozni soddalashtiradi.","Wings help produce lift. In the cockpit, the crew reads instruments such as altitude and airspeed. The model below simplifies real flight."],
    fact: ["Воздушная скорость измеряется относительно воздуха.","Havo tezligi havoga nisbatan o‘lchanadi.","Airspeed is measured relative to the air."],
    question: ["Что показывает высотомер?","Balandlik o‘lchagich nimani ko‘rsatadi?","What does an altimeter show?"], answers: [["Высоту","Balandlikni","Altitude"],["Число пассажиров","Yo‘lovchilar sonini","Passenger count"]], correct: 0
  },
  {
    id: "force-lab", category: "science", level: 0, minutes: 4, experience: "forces", source: sources.forces, verified,
    title: ["Лаборатория сил","Kuchlar laboratoriyasi","Force laboratory"],
    summary: ["Меняй силу и массу в модели.","Modelda kuch va massani o‘zgartiring.","Change force and mass in a model."],
    body: ["Ускорение показывает, как быстро меняется скорость. В простой модели результирующая сила равна массе, умноженной на ускорение. При одной силе более тяжёлый предмет ускоряется слабее.","Tezlanish tezlik qanchalik tez o‘zgarishini bildiradi. Oddiy modelda natijaviy kuch massa va tezlanish ko‘paytmasiga teng. Bir xil kuchda og‘irroq jism kamroq tezlanadi.","Acceleration describes how quickly velocity changes. In a simple model, net force equals mass times acceleration. With the same force, a heavier object accelerates less."],
    fact: ["При нулевой результирующей силе скорость не меняется.","Natijaviy kuch nol bo‘lsa tezlik o‘zgarmaydi.","With zero net force, velocity stays constant."],
    question: ["Что будет с ускорением при большей массе и той же силе?","Bir xil kuchda massa oshsa tezlanish nima bo‘ladi?","What happens to acceleration if mass increases at the same force?"], answers: [["Уменьшится","Kamayadi","It decreases"],["Увеличится","Ortadi","It increases"]], correct: 0
  },
  {
    id: "water-lab", category: "science", level: 0, minutes: 4, experience: "water", source: sources.water, verified,
    title: ["Виртуальный круговорот воды","Suv aylanishi modeli","Virtual water cycle"],
    summary: ["Проследи путь воды от океана до облаков.","Suvning okeandan bulutlargacha yo‘lini kuzating.","Follow water from the ocean to clouds."],
    body: ["Солнечная энергия помогает воде испаряться. Водяной пар может охлаждаться и превращаться в капли. Осадки возвращают воду на поверхность, откуда она стекает или просачивается в почву.","Quyosh energiyasi suvning bug‘lanishiga yordam beradi. Bug‘ sovib tomchilarga aylanishi mumkin. Yog‘in suvni yerga qaytaradi, u oqadi yoki tuproqqa singadi.","Sunlight helps water evaporate. Water vapor can cool and form droplets. Precipitation returns water to the surface, where it can flow or soak into the ground."],
    fact: ["Вода может храниться в виде льда.","Suv muz shaklida saqlanishi mumkin.","Water can be stored as ice."],
    question: ["Как называется превращение пара в капли?","Bug‘ning tomchiga aylanishi nima deyiladi?","What is vapor turning into droplets called?"], answers: [["Конденсация","Kondensatsiya","Condensation"],["Испарение","Bug‘lanish","Evaporation"]], correct: 0
  },
  {
    id: "satellite-orbits", category: "engineering", level: 1, minutes: 4, experience: "satellites", source: sources.satellite, verified,
    title: ["Как спутники наблюдают Землю","Sun’iy yo‘ldoshlar Yerni qanday kuzatadi","How satellites observe Earth"],
    summary: ["Сравни простые виды орбит.","Oddiy orbitalarni solishtiring.","Compare basic orbit types."],
    body: ["Спутники на разных орбитах видят Землю по-разному. Полярная орбита проходит над высокими широтами. Геостационарный спутник остаётся примерно над одной точкой экватора для наблюдателя на Земле.","Turli orbitalardagi yo‘ldoshlar Yerni turlicha ko‘radi. Qutbiy orbita yuqori kengliklardan o‘tadi. Geostatsionar yo‘ldosh Yer kuzatuvchisiga ekvatordagi bir nuqta ustida turgandek ko‘rinadi.","Satellites see Earth differently from different orbits. A polar orbit passes over high latitudes. A geostationary satellite appears fixed above one point on the equator."],
    fact: ["Некоторые спутники помогают наблюдать погоду.","Ayrim yo‘ldoshlar ob-havoni kuzatishga yordam beradi.","Some satellites help observe weather."],
    question: ["Какая орбита проходит над высокими широтами?","Qaysi orbita yuqori kengliklardan o‘tadi?","Which orbit passes over high latitudes?"], answers: [["Полярная","Qutbiy","Polar"],["Геостационарная","Geostatsionar","Geostationary"]], correct: 0
  },
  {
    id: "engineering-design", category: "engineering", level: 0, minutes: 3, experience: "forces", source: sources.forces, verified,
    title: ["Инженерия и движение","Muhandislik va harakat","Engineering and motion"],
    summary: ["Посмотри, как масса влияет на движение.","Massa harakatga qanday ta’sir qilishini ko‘ring.","See how mass affects motion."],
    body: ["Инженер сравнивает варианты с помощью моделей. Например, при одинаковой результирующей силе лёгкая тележка получает большее ускорение, чем тяжёлая. Модель помогает предсказать результат до испытания.","Muhandis modellar yordamida variantlarni solishtiradi. Bir xil natijaviy kuchda yengil aravacha og‘iridan ko‘proq tezlanadi. Model sinovdan oldin natijani taxmin qilishga yordam beradi.","Engineers compare designs using models. With the same net force, a light cart accelerates more than a heavy one. A model helps predict results before testing."],
    fact: ["Модель упрощает реальный объект.","Model haqiqiy obyektni soddalashtiradi.","A model simplifies a real object."],
    question: ["Какая тележка быстрее ускорится при той же силе?","Bir xil kuchda qaysi aravacha ko‘proq tezlanadi?","Which cart accelerates more under the same force?"], answers: [["Лёгкая","Yengil","The light one"],["Тяжёлая","Og‘ir","The heavy one"]], correct: 0
  },
  {
    id: "earth-water", category: "earth", level: 0, minutes: 4, experience: "earth", source: sources.water, verified,
    title: ["Вода на нашей планете","Sayyoramizdagi suv","Water on our planet"],
    summary: ["Исследуй связь океана, суши и атмосферы.","Okean, quruqlik va atmosfera bog‘lanishini o‘rganing.","Explore links between ocean, land and atmosphere."],
    body: ["Вода движется между океаном, сушей и атмосферой. После дождя часть воды течёт в реки, а часть проникает в землю. Эти пути зависят от местности и погоды.","Suv okean, quruqlik va atmosfera orasida harakatlanadi. Yomg‘irdan keyin suvning bir qismi daryolarga oqadi, boshqasi tuproqqa singadi. Yo‘llar joy va ob-havoga bog‘liq.","Water moves among ocean, land and atmosphere. After rain, some runs into rivers and some enters the ground. These paths depend on terrain and weather."],
    fact: ["Подземные воды — часть круговорота.","Yerosti suvlari aylanishning bir qismi.","Groundwater is part of the cycle."],
    question: ["Куда может попасть дождь?","Yomg‘ir suvi qayerga ketishi mumkin?","Where can rainwater go?"], answers: [["В почву и реки","Tuproq va daryolarga","Into soil and rivers"],["Только в облака","Faqat bulutlarga","Only into clouds"]], correct: 0
  },
  {
    id: "ecosystems", category: "earth", level: 1, minutes: 4, experience: "ecosystem", source: sources.life, verified,
    title: ["Связи в экосистеме","Ekotizimdagi bog‘lanishlar","Connections in an ecosystem"],
    summary: ["Пойми, как энергия проходит через природу.","Energiya tabiatda qanday o‘tishini biling.","Follow energy through an ecosystem."],
    body: ["Растения используют свет для создания сахаров. Животные получают энергию, питаясь растениями или другими организмами. Разлагатели возвращают вещества в окружающую среду.","O‘simliklar yorug‘lik yordamida shakar hosil qiladi. Hayvonlar o‘simliklar yoki boshqa organizmlar bilan oziqlanib energiya oladi. Parchalovchilar moddalarni muhitga qaytaradi.","Plants use light to make sugars. Animals get energy by eating plants or other organisms. Decomposers return materials to the environment."],
    fact: ["Водоросли тоже могут использовать солнечный свет.","Suv o‘tlari ham quyosh nuridan foydalanadi.","Algae can use sunlight too."],
    question: ["Что растения используют для создания сахаров?","O‘simliklar shakar hosil qilish uchun nimadan foydalanadi?","What do plants use to make sugars?"], answers: [["Свет","Yorug‘lik","Light"],["Звук","Tovush","Sound"]], correct: 0
  },
  {
    id: "wright-history", category: "history", level: 0, minutes: 3, experience: "timeline", source: sources.wright, verified,
    title: ["История полёта братьев Райт","Rayt aka-ukalarining parvoz tarixi","The Wright brothers’ flight"],
    summary: ["Посмотри на один из этапов истории авиации.","Aviatsiya tarixidagi bir bosqichni ko‘ring.","Explore a milestone in aviation history."],
    body: ["Братья Райт изучали полёт и испытывали свои конструкции. В 1903 году их самолёт с двигателем совершил успешные полёты. История авиации складывалась из работы многих исследователей.","Rayt aka-ukalari parvozni o‘rganib, konstruksiyalarini sinagan. 1903 yilda dvigatelli samolyoti muvaffaqiyatli uchgan. Aviatsiya tarixi ko‘plab tadqiqotchilar mehnatiga tayanadi.","The Wright brothers studied flight and tested designs. In 1903 their powered airplane made successful flights. Aviation history reflects the work of many researchers."],
    fact: ["В 1903 году пилоты братьев сменяли друг друга.","1903 yilda aka-ukalar navbat bilan boshqargan.","The brothers alternated as pilots in 1903."],
    question: ["В каком году состоялись известные полёты?","Mashhur parvozlar qaysi yilda bo‘lgan?","In which year did the famous flights take place?"], answers: [["1903","1903","1903"],["1977","1977","1977"]], correct: 0
  },
  {
    id: "voyager-history", category: "history", level: 0, minutes: 3, experience: "timeline", source: sources.voyager, verified,
    title: ["История «Вояджеров»","Voyager tarixi","The Voyager story"],
    summary: ["Проследи путешествие двух аппаратов.","Ikki apparat sayohatini kuzating.","Follow two spacecraft on their journey."],
    body: ["Voyager 1 и 2 отправились в путь в 1977 году. Они изучали далёкие планеты и их спутники. Их данные помогли учёным сравнить внешние миры Солнечной системы.","Voyager 1 va 2 1977 yilda yo‘lga chiqdi. Ular uzoq sayyoralar va yo‘ldoshlarni o‘rgandi. Ma’lumotlari olimlarga tashqi olamlarni solishtirishga yordam berdi.","Voyager 1 and 2 launched in 1977. They studied distant planets and moons. Their data helped scientists compare the outer worlds of the solar system."],
    fact: ["Voyager 2 пролетел мимо всех четырёх внешних планет-гигантов.","Voyager 2 to‘rtta tashqi gigant sayyora yonidan o‘tgan.","Voyager 2 passed all four outer giant planets."],
    question: ["Когда стартовали аппараты Voyager?","Voyager apparatlari qachon uchirilgan?","When did the Voyager spacecraft launch?"], answers: [["1977","1977","1977"],["1903","1903","1903"]], correct: 0
  }
];
export const planets = [
  { name: ["Меркурий","Merkuriy","Mercury"], diameter: 4880, distance: 58, color: "#a9a39b" },
  { name: ["Венера","Venera","Venus"], diameter: 12104, distance: 108, color: "#d5a35c" },
  { name: ["Земля","Yer","Earth"], diameter: 12756, distance: 149.7, color: "#3e9ac7" },
  { name: ["Марс","Mars","Mars"], diameter: 6792, distance: 227.9, color: "#c67450" },
  { name: ["Юпитер","Yupiter","Jupiter"], diameter: 142984, distance: 778, color: "#c09a7e" },
  { name: ["Сатурн","Saturn","Saturn"], diameter: 120536, distance: 1400, color: "#d7bd82" },
  { name: ["Уран","Uran","Uranus"], diameter: 51118, distance: 2900, color: "#7fc4ce" },
  { name: ["Нептун","Neptun","Neptune"], diameter: 49528, distance: 4500, color: "#547ee0" }
] satisfies { name: Text; diameter: number; distance: number; color: string }[];
export const planetSource = sources.planets;

