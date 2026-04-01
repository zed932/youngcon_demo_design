import React, { useState } from "react";
import {
  Map as MapIcon,
  Calendar,
  User,
  Search,
  Play,
  MapPin,
  Coffee,
  Mic,
  Gamepad2,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  QrCode,
  Briefcase,
  Star,
  Zap,
  X,
  Code,
  Maximize,
  Minimize,
} from "lucide-react";
import appLogo from "./assets/images/logos/app-logo.png";

const scheduleData = [
  {
    id: 1,
    time: "11:00 - 12:30",
    title: "Открытие YoungCon: Будущее бигтеха",
    speaker: "Топ-менеджмент Яндекса",
    role: "Ключевые спикеры",
    location: "LIVE Арена (Главная)",
    tags: ["Лекция", "Бизнес", "Main"],
    streamAvailable: true,
    description:
      "Ежегодное открытие фестиваля. Поговорим о том, куда движутся технологии, какие навыки будут востребованы через 5 лет и как ИИ меняет наши продукты прямо сейчас.",
    speakerBio:
      "Лидеры направлений, визионеры и создатели ключевых продуктов. Они задают тренды в индустрии, формируют вектор развития технологий и знают, как построить сервисы, которыми будут пользоваться миллионы людей каждый день.",
  },
  {
    id: 2,
    time: "13:00 - 14:00",
    title: "Как мы переписали бэкенд на Go и выжили",
    speaker: "Алексей Смирнов",
    role: "Lead Backend Engineer, Yandex Go",
    location: "Лекторий B",
    tags: ["Hardcore", "Backend"],
    streamAvailable: true,
    description:
      "Реальный кейс перехода с монолита на микросервисы. Разберем ошибки, архитектурные решения и профит, который мы получили.",
    speakerBio:
      "Алексей имеет 10+ лет опыта в бэкенд-разработке. Последние 4 года руководит командой кор-инфраструктуры в Yandex Go. Любит Go, Kubernetes и когда графики в Grafana зеленые. В свободное время контрибьютит в опенсорс и катается на сноуборде.",
  },
  {
    id: 3,
    time: "14:30 - 16:00",
    title: "Дизайн-ревью: Приноси свои макеты",
    speaker: "Команда дизайна Поиска",
    role: "UX/UI Designers",
    location: "Воркшоп зона",
    tags: ["Интерактив", "Дизайн"],
    streamAvailable: false,
    description:
      "Разбираем работы участников в прямом эфире. Честный фидбек, советы по композиции и сеткам.",
    speakerBio:
      "Команда экспертов, отвечающая за визуальный язык крупнейшего поисковика. Ребята каждый день решают задачи на стыке аналитики, типографики и психологии пользователей. Победители престижных международных дизайн-премий.",
  },
  {
    id: 4,
    time: "16:30 - 17:30",
    title: "ML в рекомендательных системах Музыки",
    speaker: "Елена Кузнецова",
    role: "Data Scientist, Яндекс Музыка",
    location: "Лекторий А",
    tags: ["ML", "Лекция"],
    streamAvailable: true,
    description:
      "Под капотом Моей Волны. Как мы анализируем миллионы прослушиваний и угадываем настроение пользователя с первых нот.",
    speakerBio:
      "Лена разрабатывает ML-модели, которые заставляют пользователей говорить 'Ого, откуда они знают, что я хочу это послушать?'. Эксперт в области нейросетей, обработки аудиосигналов и графовых моделей. Преподает машинное обучение в ШАД.",
  },
];

const mapLocations = [
  {
    id: "main",
    title: "Главная сцена",
    icon: Mic,
    color: "bg-[#FCFF72]",
    top: "25%",
    left: "35%",
    floor: 1,
    description: "Ключевые выступления, открытие и хедлайнеры YoungCon.",
  },
  {
    id: "food",
    title: "Фуд-корт",
    icon: Coffee,
    color: "bg-[#FF87BB]",
    top: "75%",
    left: "25%",
    floor: 1,
    description: "Кофе-споты и быстрые перекусы между сессиями.",
  },
  {
    id: "chill",
    title: "Зона отдыха",
    icon: Gamepad2,
    color: "bg-[#C59EFF]",
    top: "65%",
    left: "60%",
    floor: 2,
    description: "Лаунж, настолки и неформальный нетворкинг.",
  },
  {
    id: "lect",
    title: "Лектории А и В",
    icon: MapPin,
    color: "bg-[#C59EFF]",
    top: "35%",
    left: "50%",
    floor: 2,
    description: "Потоковые доклады по разработке, дизайну и ML.",
  },
  {
    id: "hack",
    title: "Зона Вузов",
    icon: Code,
    color: "bg-white",
    top: "55%",
    left: "55%",
    floor: 1,
    description: "Стенды университетов и программы стажировок.",
  },
];

const stickersData = [
  {
    id: 1,
    name: "Ранняя пташка",
    icon: Zap,
    unlocked: true,
    color: "text-black bg-[#FCFF72]",
    description: "Пришел на площадку в первые 30 минут после открытия фестиваля.",
  },
  {
    id: 2,
    name: "Слушатель",
    icon: Mic,
    unlocked: true,
    color: "text-white bg-[#C59EFF]",
    description: "Посетил минимум 3 доклада и сохранил их в расписании.",
  },
  {
    id: 3,
    name: "Кофеман",
    icon: Coffee,
    unlocked: false,
    color: "text-gray-500 bg-gray-800",
    description: "Забрал фирменный кофе в партнерской зоне и отсканировал бейдж.",
  },
  {
    id: 4,
    name: "Нетворкер",
    icon: User,
    unlocked: true,
    color: "text-black bg-[#C59EFF]",
    description: "Познакомился с 5 участниками и обменялся контактами в приложении.",
  },
  {
    id: 5,
    name: "Квест пройден",
    icon: Star,
    unlocked: false,
    color: "text-gray-500 bg-gray-800",
    description: "Закрыл все задания квеста и нашел секретную локацию на карте.",
  },
  {
    id: 6,
    name: "Оффер в кармане!",
    icon: Briefcase,
    unlocked: false,
    color: "text-gray-500 bg-gray-800",
    description: "Успешно прошел Fast Track и получил приглашение на собеседование.",
  },
];

export default function YoungConApp() {
  const [activeTab, setActiveTab] = useState("schedule");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeStream, setActiveStream] = useState(null);
  const [favorites, setFavorites] = useState([1]);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);

  const filteredSchedule = scheduleData.filter(
    (event) =>
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.speaker.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  return (
    <div className="relative mx-auto flex h-screen max-w-md flex-col overflow-hidden border-x border-gray-800 bg-[#0F1019] text-white shadow-2xl selection:bg-[#FCFF72] selection:text-black">
      <header
        className={`sticky top-0 z-40 flex items-center justify-between px-5 pt-12 pb-4 transition-all duration-300 ${
          isHeaderScrolled
            ? "border-b border-white/25 bg-[#353754]/55 shadow-[0_10px_30px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-2xl"
            : "border-b border-white/15 bg-[#353754]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl"
        }`}
      >
        {isSearchOpen ? (
          <div className="flex w-full items-center rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-lg">
            <Search size={20} className="text-[#FCFF72]" />
            <input
              autoFocus
              type="text"
              placeholder="Спикер, тема, тег..."
              className="ml-3 flex-1 border-none bg-transparent text-sm text-white placeholder-gray-500 outline-none"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <button
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery("");
              }}
            >
              <X size={20} className="text-gray-400 hover:text-white" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center">
              <img src={appLogo} alt="Young Con" className="h-[42px] w-auto object-contain" />
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setIsSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#151621] transition-colors hover:bg-[#FCFF72] hover:text-black hover:shadow-[0_0_18px_rgba(252,255,114,0.45)]"
              >
                <Search size={18} />
              </button>
            </div>
          </>
        )}
      </header>

      <main
        className="scroll-smooth flex-1 overflow-y-auto pb-28"
        onScroll={(event) => setIsHeaderScrolled(event.currentTarget.scrollTop > 12)}
      >
        {activeTab === "map" && <MapSection />}
        {activeTab === "schedule" && (
          <ScheduleSection
            events={filteredSchedule}
            onSelectEvent={setSelectedEvent}
            onPlayStream={setActiveStream}
            favorites={favorites}
          />
        )}
        {activeTab === "badge" && <BadgeSection />}
      </main>

      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onPlayStream={() => {
            setSelectedEvent(null);
            setActiveStream(selectedEvent);
          }}
          isFavorite={favorites.includes(selectedEvent.id)}
          onToggleFavorite={() => toggleFavorite(selectedEvent.id)}
        />
      )}

      {activeStream && <StreamPlayer event={activeStream} onClose={() => setActiveStream(null)} />}

      <nav className="absolute bottom-0 z-50 w-full max-w-md border-t border-white/10 bg-[#0F1019]/80 px-6 pt-3 pb-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <TabItem icon={MapIcon} label="Карта" isActive={activeTab === "map"} onClick={() => setActiveTab("map")} />
          <TabItem
            icon={Calendar}
            label="Расписание"
            isActive={activeTab === "schedule"}
            onClick={() => setActiveTab("schedule")}
          />
          <TabItem icon={User} label="Мой бейдж" isActive={activeTab === "badge"} onClick={() => setActiveTab("badge")} />
        </div>
      </nav>
    </div>
  );
}

function MapSection() {
  const [focusedLoc, setFocusedLoc] = useState(null);
  const [floor, setFloor] = useState(1);
  const currentLocations = mapLocations.filter((loc) => loc.floor === floor);
  const focusedLocation = currentLocations.find((loc) => loc.id === focusedLoc) ?? null;

  const getMapTransform = () => {
    if (!focusedLoc) return "rotateX(55deg) rotateZ(-35deg) translateZ(-30px) scale(1)";
    const loc = currentLocations.find((item) => item.id === focusedLoc);
    if (!loc) return "rotateX(55deg) rotateZ(-35deg) translateZ(-30px) scale(1)";
    const tx = (50 - parseInt(loc.left, 10)) * 2;
    const ty = (50 - parseInt(loc.top, 10)) * 2;
    return `rotateX(45deg) rotateZ(-35deg) translateZ(20px) translateX(${tx}px) translateY(${ty}px) scale(1.6)`;
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 fade-in duration-500 pb-10">
      <div className="p-5">
        <h2 className="yc-heading mb-6 text-4xl font-black tracking-tight uppercase text-[#FCFF72]">Локации</h2>
        <div className="yc-surface-1 group perspective-[1200px] relative mb-8 flex h-[520px] w-full items-center justify-center overflow-hidden rounded-3xl shadow-2xl">
          <div className="yc-surface-3 absolute top-1/2 left-4 z-30 flex -translate-y-1/2 flex-col items-center gap-2 rounded-2xl px-2 py-3 shadow-xl backdrop-blur-md">
            <button
              onClick={() => {
                setFloor(2);
                setFocusedLoc(null);
              }}
              disabled={floor === 2}
              className={`rounded-xl p-2 transition-colors ${floor === 2 ? "cursor-not-allowed text-gray-700" : "text-white hover:bg-white/10 hover:text-[#FCFF72]"}`}
            >
              <ChevronUp size={24} />
            </button>
            <div className="my-1 flex flex-col items-center">
              <span className="text-2xl leading-none font-black text-[#FCFF72]">{floor}</span>
              <span className="mt-1 text-[9px] font-bold tracking-widest text-gray-400 uppercase">Этаж</span>
            </div>
            <button
              onClick={() => {
                setFloor(1);
                setFocusedLoc(null);
              }}
              disabled={floor === 1}
              className={`rounded-xl p-2 transition-colors ${floor === 1 ? "cursor-not-allowed text-gray-700" : "text-white hover:bg-white/10 hover:text-[#FCFF72]"}`}
            >
              <ChevronDown size={24} />
            </button>
          </div>

          <div
            className="relative h-[360px] w-[280px] transition-transform duration-700 ease-in-out group-hover:scale-105"
            style={{ transformStyle: "preserve-3d", transform: getMapTransform() }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] border-[6px] border-[#353754] bg-[#151621] shadow-[15px_15px_0px_rgba(0,0,0,0.8)]">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(#444 2px, transparent 2px), linear-gradient(90deg, #444 2px, transparent 2px)",
                  backgroundSize: "30px 30px",
                }}
              />
              {floor === 1 ? (
                <>
                  <div className="absolute top-[10%] left-[10%] flex h-[40%] w-[40%] items-center justify-center rounded-2xl border border-[#FCFF72]/30 bg-[#FCFF72]/10">
                    <span className="pointer-events-none rotate-45 transform text-3xl font-black text-[#FCFF72]/20">MAIN</span>
                  </div>
                  <div className="absolute bottom-[15%] left-[15%] h-[20%] w-[25%] rounded-full border border-[#FF87BB]/30 bg-[#FF87BB]/10" />
                </>
              ) : (
                <>
                  <div className="absolute top-[20%] left-[40%] flex h-[35%] w-[45%] items-center justify-center rounded-2xl border border-[#C59EFF]/30 bg-[#C59EFF]/10">
                    <span className="pointer-events-none rotate-45 transform text-2xl font-black text-[#C59EFF]/20">ЛЕКТОРИЙ</span>
                  </div>
                  <div className="absolute right-[15%] bottom-[20%] h-[30%] w-[35%] rounded-2xl border border-[#C59EFF]/30 bg-[#C59EFF]/10" />
                </>
              )}
            </div>

            {currentLocations.map((loc) => {
              const isFocused = focusedLoc === loc.id;
              return (
                <div
                  key={loc.id}
                  onClick={() => setFocusedLoc(isFocused ? null : loc.id)}
                  className={`absolute flex cursor-pointer flex-col items-center justify-end transition-all duration-300 hover:z-50 hover:scale-125 ${isFocused ? "z-50 scale-125" : focusedLoc ? "opacity-50" : ""}`}
                  style={{
                    top: loc.top,
                    left: loc.left,
                    transform: "translate(-50%, -100%) rotateZ(35deg) rotateX(-55deg) translateZ(20px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div
                    className="absolute bottom-[-5px] h-4 w-12 rounded-full bg-black/80 blur-[4px]"
                    style={{ transform: "rotateX(55deg) rotateZ(-35deg) translateZ(-10px)" }}
                  />
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border-4 ${loc.color} ${isFocused ? "border-[#FCFF72]" : "border-[#0F1019]"} shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-colors`}
                  >
                    <div className="absolute inset-0 bg-white/20" />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-black/10" />
                    <loc.icon size={24} className="relative z-10 text-black drop-shadow-md" />
                  </div>
                  <span className="relative z-10 mt-3 whitespace-nowrap rounded-lg border border-white/20 bg-[#151621]/90 px-3 py-1.5 text-[11px] font-black tracking-wider text-white uppercase shadow-xl backdrop-blur-md">
                    {loc.title}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="absolute bottom-0 left-0 z-20 w-full bg-gradient-to-t from-[#151621] via-[#151621]/80 to-transparent px-4 pt-10 pb-4">
            <h3 className="yc-heading mb-3 text-xs font-bold tracking-widest text-gray-400 uppercase">Навигация</h3>
            <div className="no-scrollbar flex snap-x gap-3 overflow-x-auto pb-2 pr-4">
              {currentLocations.map((loc) => (
                <div
                  key={`legend-${loc.id}`}
                  onClick={() => setFocusedLoc(focusedLoc === loc.id ? null : loc.id)}
                  className={`snap-center min-w-[160px] shrink-0 cursor-pointer items-center gap-3 rounded-2xl border p-3 backdrop-blur-md transition-colors ${focusedLoc === loc.id ? "border-[#FCFF72] bg-[#353754]" : "border-white/10 bg-[#151621]/90 hover:border-white/30"} flex`}
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${loc.color} shadow-lg`}>
                    <loc.icon size={18} className="text-black" />
                  </div>
                  <span className="text-sm leading-tight font-bold text-white">{loc.title}</span>
                </div>
              ))}
              {currentLocations.length === 0 && (
                <div className="snap-center shrink-0 py-2 text-sm font-medium text-gray-500">
                  На этом этаже пока нет локаций
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-2">
          {focusedLocation && (
            <div className="yc-surface-2 yc-animate-rise mb-3 rounded-2xl p-3">
              <p className="yc-caption mb-1 text-white/70">Выбрана локация</p>
              <p className="yc-heading text-sm font-bold text-white">{focusedLocation.title}</p>
              <p className="mt-1 text-xs text-white/80">{focusedLocation.description}</p>
            </div>
          )}
          <h3 className="yc-heading mb-3 text-sm font-black tracking-wider text-white/80 uppercase">О локациях</h3>
          <div className="grid grid-cols-1 gap-3">
            {currentLocations.map((loc) => (
              <div
                key={`desc-${loc.id}`}
                className="yc-surface-1 rounded-2xl p-3"
              >
                <div className="mb-2 flex items-center gap-2">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${loc.color}`}>
                    <loc.icon size={14} className="text-black" />
                  </div>
                  <p className="yc-heading text-sm font-bold text-white">{loc.title}</p>
                </div>
                <p className="text-xs leading-relaxed text-gray-300">{loc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScheduleSection({ events, onSelectEvent, onPlayStream, favorites }) {
  const [activeFilter, setActiveFilter] = useState("Все");
  const filters = ["Все", "Избранное", "Live", "Лекция", "Бизнес", "Интерактив", "Backend", "ML"];
  const filteredEvents =
    activeFilter === "Все"
      ? events
      : activeFilter === "Избранное"
        ? events.filter((e) => favorites.includes(e.id))
        : activeFilter === "Live"
          ? events.filter((e) => e.streamAvailable)
          : events.filter((e) => e.tags.includes(activeFilter));

  return (
    <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
      <div className="px-5 pt-5 pb-6">
        <h2 className="yc-heading text-4xl font-black tracking-tighter uppercase text-[#FCFF72]">
          Расписание
        </h2>
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-6">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`flex items-center whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-bold transition-all ${activeFilter === filter ? "border-[#FCFF72] bg-[#FCFF72] text-black shadow-[0_0_20px_rgba(252,255,114,0.35)]" : filter === "Избранное" ? "border-[#FCFF72]/30 bg-[#151621] text-white hover:border-[#FCFF72]/80" : filter === "Live" ? "border-[#FC3F1D]/30 bg-[#151621] text-white hover:border-[#FC3F1D]/80" : "border-white/10 bg-[#151621] text-gray-400 hover:border-white/30"}`}
          >
            {filter === "Live" && <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-[#FC3F1D]" />}
            {filter}
          </button>
        ))}
      </div>

      <div className="relative space-y-4 px-5 pb-6 before:absolute before:top-1 before:bottom-2 before:left-[22px] before:w-px before:bg-white/10">
        {filteredEvents.length === 0 ? (
          <div className="rounded-3xl border border-white/5 bg-[#151621] py-16 text-center text-gray-500">
            {activeFilter === "Избранное" ? (
              <Star className="mx-auto mb-3 opacity-20" size={48} />
            ) : (
              <Calendar className="mx-auto mb-3 opacity-20" size={48} />
            )}
            <p className="font-medium">
              {activeFilter === "Избранное" ? "У вас пока нет избранных событий" : "Ничего не найдено"}
            </p>
          </div>
        ) : (
          filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="yc-surface-1 group yc-animate-rise relative ml-6 cursor-pointer overflow-hidden rounded-3xl p-6 transition-all hover:-translate-y-0.5 hover:border-[#C59EFF]/50 hover:shadow-[0_14px_30px_rgba(0,0,0,0.24)] active:translate-y-0"
            >
              <span className="absolute top-5 -left-[29px] h-2.5 w-2.5 rounded-full bg-[#C59EFF] shadow-[0_0_10px_rgba(197,158,255,0.7)]" />
              <div className="pointer-events-none absolute top-0 right-0 h-32 w-32 rounded-full bg-[#C59EFF] opacity-0 blur-[60px] transition-opacity group-hover:opacity-20" />
              <div className="relative z-10 mb-3 flex items-center gap-2">
                <span className="text-sm font-semibold text-white/80">{event.time}</span>
                {event.streamAvailable && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FC3F1D]" />}
              </div>
              <h3
                className="relative z-10 mb-4 text-xl leading-tight font-bold transition-colors group-hover:text-[#FCFF72]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {event.title}
              </h3>
              <div className="relative z-10 mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#353754]">
                  <User size={18} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{event.speaker}</p>
                  <p className="text-xs text-gray-500">{event.role}</p>
                </div>
              </div>
              <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-1.5 text-sm font-medium text-gray-400">
                  <MapPin size={16} className="text-[#C59EFF]" />
                  <span>{event.location}</span>
                </div>
                {event.streamAvailable ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayStream(event);
                    }}
                    className="yc-btn-primary flex h-9 w-9 items-center justify-center rounded-full"
                    title="Смотреть трансляцию"
                  >
                    <Play size={14} fill="currentColor" />
                  </button>
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5">
                    <ChevronRight size={16} className="text-gray-500" />
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function BadgeSection() {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [selectedSticker, setSelectedSticker] = useState(null);

  return (
    <div className="animate-in slide-in-from-bottom-4 fade-in relative p-5 duration-500">
      <div className="relative mb-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[#353754] p-7 text-white shadow-2xl">
        <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-[#C59EFF]/20 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#FF87BB]/15 blur-2xl" />
        <div className="relative z-10">
          <div className="mb-10 flex items-end justify-between gap-3">
            <div>
              <p className="yc-heading mb-2 text-xs font-black tracking-widest text-white/70 uppercase">Участник / 2026</p>
              <h2 className="yc-heading text-4xl leading-none font-black tracking-tighter uppercase">
                Алексей
                <br />
                Смирнов
              </h2>
              <p className="mt-3 text-xs font-semibold text-white/90">Frontend Developer</p>
            </div>
            <div
              onClick={() => setIsQRModalOpen(true)}
              className="flex h-[116px] w-[116px] shrink-0 cursor-pointer items-center justify-center rounded-2xl border-2 border-transparent bg-white p-2.5 shadow-lg transition-all duration-300 hover:scale-105 hover:border-[#FCFF72]"
              title="Нажмите для увеличения"
            >
              <QrCode className="pointer-events-none h-full w-full text-black" strokeWidth={1.5} />
            </div>
          </div>
          <div className="flex gap-4 text-xs font-bold text-white/90">
            <span>#YY-1024</span>
            <span className="yc-heading tracking-wider uppercase">VIP Pass</span>
          </div>
        </div>
      </div>

      <div className="yc-surface-1 rounded-3xl p-6">
        <div className="mb-6 flex items-end justify-between">
          <h3 className="yc-heading text-xl font-black tracking-tight text-white uppercase">Ачивки</h3>
          <span className="yc-btn-primary rounded-full px-3 py-1.5 text-xs">3 / 6 СОБРАНО</span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {stickersData.map((sticker) => (
            <button
              key={sticker.id}
              onClick={() => setSelectedSticker(sticker)}
              className={`flex flex-col items-center justify-center rounded-2xl p-4 transition-all ${sticker.unlocked ? "yc-surface-2 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.18)]" : "yc-surface-1 opacity-50"}`}
            >
              <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full ${sticker.color} ${!sticker.unlocked ? "grayscale" : ""}`}>
                <sticker.icon size={20} />
              </div>
              <span className="text-center text-[10px] leading-tight font-bold tracking-wider text-gray-300 uppercase">{sticker.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-center text-xs font-medium text-gray-500">Собери все стикеры и получи мерч на стенде!</p>
      </div>

      {selectedSticker && (
        <div
          className="animate-in fade-in fixed inset-0 z-[105] flex items-end justify-center bg-black/80 p-4 backdrop-blur-md duration-300 sm:items-center"
          onClick={() => setSelectedSticker(null)}
        >
          <div
            className="yc-surface-1 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl animate-in slide-in-from-bottom-8 duration-300 sm:zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${selectedSticker.color}`}>
                  <selectedSticker.icon size={20} />
                </div>
                <div>
                  <h4 className="yc-heading text-base font-black text-white">{selectedSticker.name}</h4>
                  <p className={`text-xs font-semibold ${selectedSticker.unlocked ? "text-[#FCFF72]" : "text-gray-400"}`}>
                    {selectedSticker.unlocked ? "Разблокировано" : "Пока не разблокировано"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedSticker(null)}
                className="yc-btn-secondary rounded-full p-2 text-gray-300"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-gray-300">{selectedSticker.description}</p>
          </div>
        </div>
      )}

      {isQRModalOpen && (
        <div
          className="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6 backdrop-blur-md duration-300"
          onClick={() => setIsQRModalOpen(false)}
        >
          <div
            className="yc-surface-1 animate-in zoom-in-95 flex w-full max-w-[320px] flex-col items-center rounded-[2rem] p-8 shadow-2xl duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex w-full items-center justify-between">
              <h3 className="yc-heading text-xl font-black tracking-tight text-white uppercase">Отсканируй</h3>
              <button
                onClick={() => setIsQRModalOpen(false)}
                className="yc-btn-secondary rounded-full p-2 text-white"
              >
                <X size={20} />
              </button>
            </div>
            <div className="rounded-xl border border-white/20 bg-white p-2">
              <QrCode size={240} className="text-black" />
            </div>
            <p className="mt-6 text-center text-sm font-medium text-gray-300">Покажи этот код на входе или на стендах партнеров</p>
            <div className="yc-surface-2 mt-6 w-full rounded-xl py-3 text-center text-sm font-bold tracking-wider text-white uppercase">
              #YY-1024
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TabItem({ icon: Icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-24 flex-col items-center justify-center gap-1.5 transition-all duration-300 ${isActive ? "-translate-y-1 transform text-[#FCFF72]" : "text-gray-500 hover:text-gray-300"}`}
    >
      <div className={`rounded-2xl p-2.5 transition-all duration-300 ${isActive ? "bg-[#FCFF72]/10 shadow-[0_0_18px_rgba(252,255,114,0.25)]" : "bg-transparent"}`}>
        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
      </div>
      <span className={`text-[10px] font-bold tracking-wider uppercase ${isActive ? "text-[#FCFF72]" : "text-gray-500"}`}>
        {label}
      </span>
    </button>
  );
}

function EventModal({ event, onClose, onPlayStream, isFavorite, onToggleFavorite }) {
  const [showSpeakerProfile, setShowSpeakerProfile] = useState(false);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center px-4 pb-4 sm:items-center sm:p-0">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="yc-surface-1 relative z-10 flex min-h-[500px] w-full max-w-md flex-col overflow-hidden rounded-[2.5rem] p-7 shadow-2xl animate-in slide-in-from-bottom-8 duration-300 sm:zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className={`flex flex-1 flex-col transition-all duration-300 ${showSpeakerProfile ? "pointer-events-none absolute -translate-x-full opacity-0" : "relative translate-x-0 opacity-100"}`}>
          <div className="mb-6 pt-2">
            <span className="mb-4 inline-block rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/85">
              {event.time}
            </span>
            <h2 className="yc-heading mb-4 text-2xl leading-tight font-black tracking-tight text-white uppercase">{event.title}</h2>
            <div className="w-fit rounded-xl border border-white/5 bg-black/30 px-3 py-2 text-sm font-medium text-gray-400 flex items-center gap-2">
              <MapPin size={16} className="text-[#C59EFF]" />
              <span>{event.location}</span>
            </div>
          </div>
          <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-300">{event.description}</p>
          <div
            onClick={() => setShowSpeakerProfile(true)}
            className="group mb-8 flex cursor-pointer items-center justify-between rounded-2xl border border-white/5 bg-black/40 p-4 transition-all hover:border-[#FCFF72]/30 hover:bg-black/60"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-[#353754] shadow-inner transition-colors group-hover:border-[#FCFF72]/30">
                <User size={24} className="text-gray-400 group-hover:text-[#FCFF72]" />
              </div>
              <div>
                <p className="text-lg font-bold text-white transition-colors group-hover:text-[#FCFF72]">{event.speaker}</p>
                <p className="mt-1 text-xs font-semibold text-[#FCFF72] uppercase">{event.role}</p>
              </div>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 transition-colors group-hover:bg-[#FCFF72]/10">
              <ChevronRight size={18} className="text-gray-500 group-hover:text-[#FCFF72]" />
            </div>
          </div>
          <div className="mt-auto flex gap-3">
            {event.streamAvailable && (
              <button
                onClick={onPlayStream}
                className="yc-btn-primary yc-heading flex flex-1 items-center justify-center gap-2 rounded-2xl py-4 uppercase hover:scale-[1.02]"
              >
                <Play size={18} fill="currentColor" />
                Трансляция
              </button>
            )}
            <button
              onClick={onToggleFavorite}
              className={`${event.streamAvailable ? "w-16" : "flex-1"} yc-btn-secondary flex items-center justify-center rounded-2xl py-4`}
              title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
            >
              <Star
                size={20}
                className={isFavorite ? "text-[#FCFF72]" : event.streamAvailable ? "text-gray-400 hover:text-[#FCFF72]" : "mr-2 text-[#FCFF72]"}
                fill={isFavorite ? "currentColor" : "none"}
              />
              {!event.streamAvailable && (isFavorite ? "В избранном" : "В избранное")}
            </button>
          </div>
        </div>

        <div
          className={`absolute inset-0 z-20 flex flex-col bg-[#151621] p-7 pt-9 transition-all duration-300 ${showSpeakerProfile ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-full opacity-0"}`}
        >
          <button
            onClick={() => setShowSpeakerProfile(false)}
            className="mb-6 flex w-fit items-center gap-2 text-gray-400 transition-colors hover:text-white"
          >
            <ChevronLeft size={20} />
            <span className="text-sm font-bold tracking-wider uppercase">К событию</span>
          </button>
          <div className="no-scrollbar flex-1 overflow-y-auto pb-6">
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-[#353754] shadow-inner">
              <User size={40} className="text-gray-500" />
              <div className="absolute -right-2 -bottom-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#151621] bg-[#FCFF72]">
                <Star size={14} className="text-black" fill="currentColor" />
              </div>
            </div>
            <h3 className="yc-heading mb-2 text-3xl leading-none font-black tracking-tight text-white uppercase">{event.speaker}</h3>
            <div className="mb-8 inline-block rounded-lg border border-[#FCFF72]/20 bg-black px-3 py-1.5 text-xs font-semibold text-[#FCFF72] shadow-sm">
              {event.role}
            </div>
            <h4 className="yc-heading mb-3 border-b border-white/5 pb-2 text-xs font-black tracking-widest text-gray-500 uppercase">
              О спикере
            </h4>
            <p className="mb-6 text-sm leading-relaxed text-gray-300">
              {event.speakerBio ||
                "Подробная информация о спикере появится чуть позже. Следите за обновлениями в приложении!"}
            </p>
            <div className="flex gap-2">
              <button className="yc-heading w-full rounded-xl bg-white py-3 text-xs font-black tracking-wider text-black uppercase shadow-lg transition-colors hover:bg-[#FCFF72]">
                Вопрос спикеру
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StreamPlayer({ event, onClose }) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (isFullscreen) {
    return (
      <div className="animate-in fade-in fixed inset-0 z-[120] flex flex-col bg-black duration-300">
        <div className="absolute top-0 z-20 flex w-full items-center justify-between bg-gradient-to-b from-black/80 to-transparent p-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-lg bg-[#FC3F1D] px-2.5 py-1.5 text-xs font-bold text-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
              LIVE
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsFullscreen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <Minimize size={20} />
            </button>
            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <div className="relative flex flex-1 items-center justify-center bg-[#00020A]">
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at center, #FCFF72 0%, transparent 50%)" }}
          />
          <div className="relative z-10 flex flex-col items-center text-center text-gray-500">
            <div className="mb-6 flex h-20 w-20 animate-pulse items-center justify-center rounded-full border border-white/10 bg-white/5">
              <Play size={40} className="ml-2 text-[#FCFF72]" fill="currentColor" />
            </div>
            <p className="mb-2 text-sm font-semibold tracking-widest text-[#FCFF72] uppercase">Медиаплеер</p>
            <p className="max-w-[200px] text-xs leading-relaxed opacity-60">Полноэкранный режим видеопотока</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-4 sm:items-center sm:p-0">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative z-10 flex w-full max-w-md flex-col overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#151621] shadow-2xl animate-in slide-in-from-bottom-8 duration-300 sm:zoom-in-95">
        <div className="group relative flex h-64 items-center justify-center bg-[#00020A]">
          <div className="absolute top-4 z-20 flex w-full items-center justify-between px-4">
            <div className="flex items-center gap-1.5 rounded-xl border border-[#FC3F1D]/50 bg-[#FC3F1D]/80 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
              Прямой эфир
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsFullscreen(true)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <Maximize size={16} />
              </button>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <X size={16} />
              </button>
            </div>
          </div>
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at center, #FCFF72 0%, transparent 50%)" }}
          />
          <div className="relative z-10 mt-4 flex flex-col items-center text-center text-gray-500">
            <div
              className="mb-3 flex h-14 w-14 cursor-pointer animate-pulse items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white/10"
              onClick={() => setIsFullscreen(true)}
            >
              <Play size={24} className="ml-1 text-[#FCFF72]" fill="currentColor" />
            </div>
            <p className="text-[10px] font-semibold tracking-widest text-[#FCFF72] uppercase">Медиаплеер</p>
          </div>
        </div>
        <div className="border-t border-white/5 bg-[#0F1019] p-6">
          <h3 className="yc-heading mb-3 text-xl font-black text-white uppercase">{event.title}</h3>
          <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-[#151621] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#353754]">
              <User size={16} className="text-gray-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white">{event.speaker}</span>
              <span className="text-xs text-gray-500">{event.location}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
