import React, { useState } from "react";
import {
  Map as MapIcon,
  Calendar,
  User,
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
    time: "11:00 – 12:30",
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
    time: "13:00 – 14:00",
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
    time: "14:30 – 16:00",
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
    time: "16:30 – 17:30",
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
    color: "text-black bg-[#FF87BB]",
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
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeStream, setActiveStream] = useState(null);
  const [favorites, setFavorites] = useState([1]);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  return (
    <div className="relative mx-auto flex h-screen max-w-md flex-col overflow-hidden border-x border-white/[0.04] bg-[#0A0B12] text-white selection:bg-[#FCFF72] selection:text-black">
      {/* Grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-[200] opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* Ambient glow blobs */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 z-0 h-80 w-80 rounded-full opacity-30 blur-[100px]"
        style={{ background: "radial-gradient(circle, #C59EFF, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 z-0 h-72 w-72 rounded-full opacity-20 blur-[90px]"
        style={{
          background: "radial-gradient(circle, #FCFF72, transparent 70%)",
          animationDelay: "3s",
        }}
      />

      {/* Header */}
      <header
        className={`relative z-40 flex items-center justify-between px-5 pt-12 pb-4 transition-all duration-500 ${
          isHeaderScrolled
            ? "bg-[#0A0B12]/70 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        {isHeaderScrolled && (
          <div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #FCFF72 30%, #C59EFF 70%, transparent)",
              opacity: 0.4,
            }}
          />
        )}
        
        <div className="flex w-full items-center justify-between">
          <div className="relative flex items-center gap-2.5">
            <div className="pointer-events-none absolute -inset-3 rounded-2xl opacity-30 blur-xl" style={{ background: "radial-gradient(circle, #FCFF72, transparent 70%)" }} />
            <img
              src={appLogo}
              alt="Young Con"
              className="relative h-9 w-auto object-contain drop-shadow-[0_0_8px_rgba(252,255,114,0.3)]"
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main
        className="relative z-10 flex-1 overflow-y-auto pb-28 scroll-smooth"
        onScroll={(e) => setIsHeaderScrolled(e.currentTarget.scrollTop > 8)}
      >
        {activeTab === "schedule" && (
          <ScheduleSection
            events={scheduleData}
            onSelectEvent={setSelectedEvent}
            onPlayStream={setActiveStream}
            favorites={favorites}
          />
        )}
        {activeTab === "map" && <MapSection />}
        {activeTab === "badge" && <BadgeSection />}
      </main>

      {/* Modals */}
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
      {activeStream && (
        <StreamPlayer event={activeStream} onClose={() => setActiveStream(null)} />
      )}

      {/* Bottom nav */}
      <nav className="absolute bottom-0 z-50 w-full max-w-md border-t border-white/10 bg-[#0A0B12]/80 px-6 pt-3 pb-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <TabItem 
            icon={MapIcon} 
            label="Карта" 
            isActive={activeTab === "map"} 
            onClick={() => setActiveTab("map")} 
          />
          <TabItem
            icon={Calendar}
            label="Расписание"
            isActive={activeTab === "schedule"}
            onClick={() => setActiveTab("schedule")}
          />
          <TabItem 
            icon={User} 
            label="Бейдж" 
            isActive={activeTab === "badge"} 
            onClick={() => setActiveTab("badge")} 
          />
        </div>
      </nav>

      {/* Custom animations */}
      <style>{`
        @keyframes gradient-flow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes subtle-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .gradient-text-flow {
          background: linear-gradient(135deg, #FCFF72 0%, #C59EFF 35%, #FF87BB 65%, #FCFF72 100%);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient-flow 5s ease infinite;
        }
        .sticker-tag {
          display: inline-flex;
          align-items: center;
          transform: rotate(-1.5deg);
          transition: transform 0.2s ease;
        }
        .sticker-tag:hover {
          transform: rotate(0deg) scale(1.05);
        }
        .sticker-tag-alt {
          transform: rotate(1.2deg);
        }
        .float-anim {
          animation: subtle-float 4s ease-in-out infinite;
        }
        .pulse-ring::after {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          border: 1.5px solid #FC3F1D;
          animation: pulse-ring 1.5s ease-out infinite;
        }
        ::-webkit-scrollbar { display: none; }
        * { scrollbar-width: none; }
      `}</style>
    </div>
  );
}

/* ─── Schedule ─────────────────────────────────────────────── */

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
    <div className="relative">
      {/* Hero header */}
      <div className="relative px-5 pt-6 pb-2">
        <h2 className="gradient-text-flow relative text-5xl font-black tracking-tighter uppercase leading-[0.95]">
          Расписание
        </h2>
      </div>

      {/* Filters */}
      <div className="mt-5 flex gap-2 overflow-x-auto px-5 pb-6">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`relative shrink-0 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold tracking-wide uppercase transition-all duration-300 ${
                isActive
                  ? "border-[#FCFF72]/40 bg-[#FCFF72] text-black shadow-[0_0_24px_rgba(252,255,114,0.25)]"
                  : filter === "Избранное"
                    ? "border-[#FCFF72]/15 bg-[#FCFF72]/[0.04] text-[#FCFF72]/70 hover:border-[#FCFF72]/30 hover:text-[#FCFF72]"
                    : filter === "Live"
                      ? "border-[#FC3F1D]/15 bg-[#FC3F1D]/[0.04] text-[#FC3F1D]/70 hover:border-[#FC3F1D]/30 hover:text-[#FC3F1D]"
                      : "border-white/[0.06] bg-white/[0.02] text-white/35 hover:border-white/[0.15] hover:text-white/60"
              }`}
            >
              {filter === "Live" && (
                <span className="relative mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#FC3F1D]">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#FC3F1D]" />
                </span>
              )}
              {filter === "Избранное" && (
                <Star 
                  size={11} 
                  className="mr-1.5 inline" 
                  fill={isActive ? "currentColor" : "none"} 
                />
              )}
              {filter}
            </button>
          );
        })}
      </div>

      {/* Event list */}
      <div className="relative space-y-4 pl-4 pr-5 pb-6">
        {filteredEvents.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-3xl border border-white/[0.04] bg-white/[0.01] py-20 text-center">
            {activeFilter === "Избранное" ? (
              <Star size={36} className="mb-4 text-white/[0.06]" />
            ) : (
              <Calendar size={36} className="mb-4 text-white/[0.06]" />
            )}
            <p className="text-sm font-medium text-white/20">
              {activeFilter === "Избранное"
                ? "Нажмите ★ чтобы добавить"
                : "Ничего не найдено"}
            </p>
          </div>
        ) : (
          filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.06] bg-[#12131E]/80 p-6 transition-all duration-300 hover:border-[#C59EFF]/50 active:translate-y-0"
            >
              {/* Старый hover-эффект свечения */}
              <div className="pointer-events-none absolute top-0 right-0 h-32 w-32 rounded-full bg-[#C59EFF] opacity-0 blur-[60px] transition-opacity group-hover:opacity-20" />

              {/* Сохраненная градиентная полоска слева */}
              <div
                className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full opacity-40 transition-opacity group-hover:opacity-80"
                style={{
                  background:
                    event.id === 1
                      ? "linear-gradient(to bottom, #FCFF72, #C59EFF)"
                      : event.id === 2
                        ? "linear-gradient(to bottom, #FF87BB, #C59EFF)"
                        : event.id === 3
                          ? "linear-gradient(to bottom, #FCFF72, #FF87BB)"
                          : "linear-gradient(to bottom, #C59EFF, #FCFF72)",
                }}
              />

              {/* Сохраненная timeline-точка слева */}
              <span
                className="absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[#0A0B12]"                style={{
                  background:
                    event.id === 1
                      ? "#FCFF72"
                      : event.id === 2
                        ? "#FF87BB"
                        : event.id === 3
                          ? "#FCFF72"
                          : "#C59EFF",
                  boxShadow:
                    event.id === 1
                      ? "0 0 12px rgba(252,255,114,0.5)"
                      : event.id === 2
                        ? "0 0 12px rgba(255,135,187,0.5)"
                        : event.id === 3
                          ? "0 0 12px rgba(252,255,114,0.5)"
                          : "0 0 12px rgba(197,158,255,0.5)",
                }}
              />

              {/* Контент карточки возвращен как во втором варианте */}
              <div className="relative z-10">
                {/* Time & Live indicator */}
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-sm font-semibold text-white/80">{event.time}</span>
                  {event.streamAvailable && (
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FC3F1D]" />
                  )}
                </div>

                {/* Title */}
                <h3
                  className="mb-4 text-xl leading-tight font-bold transition-colors group-hover:text-[#FCFF72]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {event.title}
                </h3>

                {/* Speaker */}
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#353754]">
                    <User size={18} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{event.speaker}</p>
                    <p className="text-xs text-gray-500">{event.role}</p>
                  </div>
                </div>

                {/* Bottom Row */}
                <div className="flex items-center justify-between border-t border-white/10 pt-5">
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
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#FCFF72]"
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
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ─── Map ──────────────────────────────────────────────────── */
function MapSection() {
  const [focusedLoc, setFocusedLoc] = useState(null);
  const [floor, setFloor] = useState(1);
  const currentLocations = mapLocations.filter((loc) => loc.floor === floor);
  const focusedLocation = mapLocations.find((loc) => loc.id === focusedLoc) ?? null;

  // Закрываем окно при смене этажа
  const handleFloorChange = (newFloor) => {
    setFloor(newFloor);
    setFocusedLoc(null);
  };

  return (
    <div className="relative flex h-full min-h-[500px] flex-col pb-2">
      {/* Заголовок */}
      <div className="relative shrink-0 px-5 pt-6 pb-2">
        <h2 className="gradient-text-flow relative text-5xl font-black tracking-tighter uppercase leading-[0.95]">
          Локации
        </h2>
        <p className="relative mt-2 text-xs font-semibold tracking-[0.15em] text-white/25 uppercase">
          Навигация по площадке
        </p>
      </div>

      {/* Контейнер карты растягивается до футера */}
      <div className="relative mx-5 mb-4 mt-2 flex flex-1 items-center justify-center rounded-3xl border border-white/[0.06] bg-[#12131E]/60">
        
        {/* Переключатель этажей */}
        <div className="absolute left-4 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-1 rounded-2xl border border-white/[0.06] bg-[#0A0B12]/90 px-2 py-3 shadow-xl backdrop-blur-xl">
          <button
            onClick={() => handleFloorChange(2)}
            disabled={floor === 2}
            className={`rounded-lg p-1.5 transition-colors ${floor === 2 ? "text-white/15" : "text-white/50 hover:bg-white/[0.06] hover:text-[#FCFF72]"}`}
          >
            <ChevronUp size={20} />
          </button>
          <div className="my-1 flex flex-col items-center">
            <span
              className="text-2xl leading-none font-black"
              style={{
                background: "linear-gradient(180deg, #FCFF72, #C59EFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {floor}
            </span>
            <span className="mt-0.5 text-[8px] font-bold tracking-[0.2em] text-white/20 uppercase">
              Этаж
            </span>
          </div>
          <button
            onClick={() => handleFloorChange(1)}
            disabled={floor === 1}
            className={`rounded-lg p-1.5 transition-colors ${floor === 1 ? "text-white/15" : "text-white/50 hover:bg-white/[0.06] hover:text-[#FCFF72]"}`}
          >
            <ChevronDown size={20} />
          </button>
        </div>

        {/* 2D Карта */}
        <div className="relative h-[85%] max-h-[500px] w-[75%] max-w-[320px] ml-8">
          {/* Слой с фоном и комнатами */}
          <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] border-[5px] border-white/[0.06] bg-[#0E0F1A] shadow-inner">
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            {floor === 1 ? (
              <>
                <div className="absolute top-[10%] left-[10%] flex h-[40%] w-[40%] items-center justify-center rounded-2xl border border-[#FCFF72]/10 bg-[#FCFF72]/[0.03]">
                  <span className="pointer-events-none text-xl font-black text-[#FCFF72]/[0.08] uppercase">
                    Main
                  </span>
                </div>
                <div className="absolute bottom-[15%] left-[15%] h-[20%] w-[25%] rounded-full border border-[#FF87BB]/10 bg-[#FF87BB]/[0.03]" />
                <div className="absolute top-[50%] left-[50%] h-[20%] w-[35%] rounded-xl border border-white/10 bg-white/[0.02]" />
              </>
            ) : (
              <>
                <div className="absolute top-[20%] left-[30%] flex h-[35%] w-[45%] items-center justify-center rounded-2xl border border-[#C59EFF]/10 bg-[#C59EFF]/[0.03]">
                  <span className="pointer-events-none text-sm font-black text-[#C59EFF]/[0.08] uppercase">
                    Лекторий
                  </span>
                </div>
                <div className="absolute bottom-[20%] right-[15%] h-[30%] w-[35%] rounded-2xl border border-[#C59EFF]/10 bg-[#C59EFF]/[0.03]" />
              </>
            )}
          </div>

          {/* Иконки (Пины) */}
          {currentLocations.map((loc) => (
            <div
              key={loc.id}
              onClick={(e) => {
                e.stopPropagation();
                setFocusedLoc(loc.id === focusedLoc ? null : loc.id);
              }}
              className={`absolute z-20 flex cursor-pointer flex-col items-center justify-center transition-all duration-300 ${
                focusedLoc === loc.id ? "z-30 scale-110" : "hover:scale-105"
              }`}
              style={{
                top: loc.top,
                left: loc.left,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div
                className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border-2 transition-colors ${
                  focusedLoc === loc.id
                    ? "border-[#FCFF72] shadow-[0_0_15px_rgba(252,255,114,0.4)]"
                    : "border-[#0A0B12] shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                } ${loc.color}`}
              >
                <div className="absolute inset-0 bg-white/20" />
                <loc.icon size={16} className="relative z-10 text-black drop-shadow-sm" />
              </div>
              {/* Прячем нижнюю подпись, если открыто окошко */}
              {focusedLoc !== loc.id && (
                <span className="absolute top-full mt-1 whitespace-nowrap rounded-md border border-white/[0.08] bg-[#0A0B12]/90 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-white/80 uppercase shadow-md backdrop-blur-md">
                  {loc.title}
                </span>
              )}
            </div>
          ))}

          {/* Всплывающее мини-окошко над иконкой */}
          {focusedLocation && (
            <div
              className="absolute z-50 w-[200px] animate-in fade-in zoom-in-95 duration-200"
              style={{
                top: focusedLocation.top,
                left: focusedLocation.left,
                // Смещаем окошко ровно над центром иконки
                transform: "translate(-50%, calc(-100% - 24px))",
              }}
              onClick={(e) => e.stopPropagation()} // чтобы клик внутри не закрывал окно
            >
              <div className="relative rounded-2xl border border-white/[0.1] bg-[#0A0B12]/95 p-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                
                {/* Шапка окошка */}
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${focusedLocation.color}`}>
                      <focusedLocation.icon size={14} className="text-black" />
                    </div>
                    <h4 className="text-[13px] font-bold text-white leading-tight">
                      {focusedLocation.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setFocusedLoc(null)}
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.05] text-white/40 transition-colors hover:bg-white/[0.1] hover:text-white"
                  >
                    <X size={12} />
                  </button>
                </div>
                
                {/* Текст описания */}
                <p className="text-[10px] leading-relaxed text-white/50">
                  {focusedLocation.description}
                </p>
                
                {/* Декоративный «хвостик» (стрелочка вниз) */}
                <div className="absolute left-1/2 -bottom-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-white/[0.1] bg-[#0A0B12]/95 backdrop-blur-xl" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Badge ────────────────────────────────────────────────── */

function BadgeSection() {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [selectedSticker, setSelectedSticker] = useState(null);
  const unlockedCount = stickersData.filter((s) => s.unlocked).length;

  return (
    <div className="relative p-5">
      {/* Badge card */}
      <div className="relative mb-8 overflow-hidden rounded-[1.75rem] border border-white/[0.06] bg-[#12131E] p-7">
        {/* Gradient border glow effect */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[1.75rem]"
          style={{
            background:
              "linear-gradient(135deg, rgba(252,255,114,0.15), transparent 35%, transparent 65%, rgba(197,158,255,0.15))",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1px",
          }}
        />

        {/* Decorative blobs */}
        <div
          className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-20 blur-[60px]"
          style={{ background: "radial-gradient(circle, #C59EFF, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full opacity-15 blur-[50px]"
          style={{ background: "radial-gradient(circle, #FF87BB, transparent 70%)" }}
        />

        <div className="relative z-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[0.25em] text-white/20 uppercase">
                Участник / 2026
              </p>
              <h2 className="text-4xl leading-[0.95] font-black tracking-tighter uppercase text-white">
                Алексей
                <br />
                Смирнов
              </h2>
              <p className="mt-2.5 text-xs font-semibold text-white/40">
                Frontend Developer
              </p>
            </div>

            {/* QR with corner marks */}
            <button
              onClick={() => setIsQRModalOpen(true)}
              className="group relative shrink-0 transition-transform duration-300 hover:scale-105"
            >
              {/* Corner marks */}
              <div className="absolute -top-1.5 -left-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#FCFF72]/50" />
              <div className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[#FCFF72]/50" />
              <div className="absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#FCFF72]/50" />
              <div className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#FCFF72]/50" />
              <div className="flex h-[110px] w-[110px] items-center justify-center rounded-xl bg-white p-2.5 shadow-lg transition-shadow duration-300 group-hover:shadow-[0_0_30px_rgba(252,255,114,0.2)]">
                <QrCode
                  className="h-full w-full text-black"
                  strokeWidth={1.5}
                />
              </div>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-white/25 tabular-nums">
              #YY-1024
            </span>
            <div className="h-3 w-px bg-white/10" />
            <span
              className="sticker-tag rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
              style={{
                background: "linear-gradient(135deg, #FCFF72, #C59EFF)",
                color: "#000",
              }}
            >
              VIP Pass
            </span>
          </div>
        </div>
      </div>

      {/* Achievements section */}
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.06] bg-[#12131E] p-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h3 className="text-xl font-black tracking-tight text-white uppercase">
              Ачивки
            </h3>
            <p className="mt-0.5 text-[11px] text-white/20">
              Собери все — получи мерч
            </p>
          </div>
          <span
            className="sticker-tag-alt sticker-tag rounded-lg px-3 py-1.5 text-[11px] font-black uppercase tracking-wider"
            style={{
              background: "linear-gradient(135deg, #FCFF72, #FF87BB)",
              color: "#000",
            }}
          >
            {unlockedCount}/{stickersData.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.04]">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${(unlockedCount / stickersData.length) * 100}%`,
              background: "linear-gradient(90deg, #FCFF72, #C59EFF, #FF87BB)",
            }}
          />
        </div>

        {/* Sticker grid */}
        <div className="grid grid-cols-3 gap-3">
          {stickersData.map((sticker) => (
            <button
              key={sticker.id}
              onClick={() => setSelectedSticker(sticker)}
              className={`relative flex flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 ${
                sticker.unlocked ? "" : "border-white/[0.02] bg-transparent opacity-30"
              }`}
            >
              <div
                className={`mb-2.5 flex h-11 w-11 items-center justify-center rounded-full ${sticker.color} ${
                  !sticker.unlocked ? "grayscale" : ""
                }`}
              >
                <sticker.icon size={18} />
              </div>
              <span className="text-center text-[9px] leading-tight font-bold tracking-wider text-white/40 uppercase">
                {sticker.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Sticker detail modal */}
      {selectedSticker && (
        <div
          className="fixed inset-0 z-[105] flex items-end justify-center bg-black/85 p-4 backdrop-blur-md sm:items-center"
          onClick={() => setSelectedSticker(null)}
        >
          <div
            className="w-full max-w-sm rounded-[2rem] border border-white/[0.08] bg-[#12131E] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${selectedSticker.color} ${
                    !selectedSticker.unlocked ? "grayscale" : ""
                  }`}
                >
                  <selectedSticker.icon size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">
                    {selectedSticker.name}
                  </h4>
                  <p
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      selectedSticker.unlocked
                        ? "text-[#FCFF72]"
                        : "text-white/20"
                    }`}
                  >
                    {selectedSticker.unlocked
                      ? "✓ Разблокировано"
                      : "Заблокировано"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedSticker(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] text-white/30 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <X size={14} />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-white/40">
              {selectedSticker.description}
            </p>
          </div>
        </div>
      )}

      {/* QR modal */}
      {isQRModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6 backdrop-blur-md"
          onClick={() => setIsQRModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[300px] overflow-hidden rounded-[2rem] border border-white/[0.06] bg-[#12131E] p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gradient border accent */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[2rem]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(252,255,114,0.2), transparent 40%, transparent 60%, rgba(197,158,255,0.2))",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
                padding: "1px",
              }}
            />

            <div className="relative z-10">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-black tracking-tight text-white uppercase">
                  Отсканируй
                </h3>
                <button
                  onClick={() => setIsQRModalOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] text-white/30 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              {/* QR with corner marks */}
              <div className="relative mx-auto w-fit">
                <div className="absolute -top-2 -left-2 h-4 w-4 border-l-2 border-t-2 border-[#FCFF72]" />
                <div className="absolute -top-2 -right-2 h-4 w-4 border-r-2 border-t-2 border-[#FCFF72]" />
                <div className="absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 border-[#FCFF72]" />
                <div className="absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-[#FCFF72]" />
                <div className="rounded-xl bg-white p-3">
                  <QrCode size={200} className="text-black" />
                </div>
              </div>

              <p className="mt-6 text-center text-xs font-medium text-white/30">
                Покажите этот код на входе или на стендах партнёров
              </p>
              <div
                className="mt-4 w-full rounded-xl py-3 text-center text-sm font-bold tracking-wider text-white/60 uppercase"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(252,255,114,0.08), rgba(197,158,255,0.08))",
                  border: "1px solid rgba(252,255,114,0.1)",
                }}
              >
                #YY-1024
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Tab Item ─────────────────────────────────────────────── */
function TabItem({ icon: Icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative flex w-24 flex-col items-center justify-center gap-1.5 transition-transform duration-300 ${
        isActive ? "-translate-y-1 transform text-[#FCFF72]" : "text-gray-500 hover:text-gray-300"
      }`}
    >
      <div className="relative flex items-center justify-center p-2">
        {/* Компактное эллиптическое свечение */}
        <div 
          className={`pointer-events-none absolute top-1/2 left-1/2 h-8 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md transition-opacity duration-500 ${
            isActive ? "opacity-50" : "opacity-0"
          }`} 
          style={{ background: "radial-gradient(ellipse at center, #FCFF72 0%, transparent 70%)" }} 
        />
        
        {/* Иконка */}
        <Icon 
          size={24} 
          strokeWidth={isActive ? 2.5 : 2} 
          className={`relative z-10 transition-all duration-300 ${
            isActive ? "drop-shadow-[0_0_8px_rgba(252,255,114,0.6)]" : ""
          }`}
        />
      </div>
      
      <span className={`text-[10px] font-bold tracking-wider uppercase transition-colors duration-300 ${
        isActive ? "text-[#FCFF72]" : "text-gray-500"
      }`}>
        {label}
      </span>
    </button>
  );
}

/* ─── Event Modal ──────────────────────────────────────────── */

function EventModal({
  event,
  onClose,
  onPlayStream,
  isFavorite,
  onToggleFavorite,
}) {
  const [showSpeakerProfile, setShowSpeakerProfile] = useState(false);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center px-4 pb-4 sm:items-center sm:p-0">
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 flex min-h-[480px] w-full max-w-md flex-col overflow-hidden rounded-[2rem] border border-white/[0.06] bg-[#0E0F1A] shadow-2xl">
        {/* Gradient border accent */}
        <div
          className="pointer-events-none absolute inset-0 z-0 rounded-[2rem]"
          style={{
            background:
              "linear-gradient(160deg, rgba(252,255,114,0.12), transparent 30%, transparent 70%, rgba(197,158,255,0.12))",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1px",
          }}
        />

        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-30 flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-white/30 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <X size={16} />
        </button>

        {/* Event detail view */}
        <div
          className={`relative z-10 flex flex-1 flex-col p-7 transition-all duration-300 ${
            showSpeakerProfile
              ? "pointer-events-none absolute -translate-x-full opacity-0"
              : "translate-x-0 opacity-100"
          }`}
        >
          <div className="mb-5 pt-1">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-bold tracking-wide text-white/50 tabular-nums">
                {event.time}
              </span>
              {event.streamAvailable && (
                <span className="flex items-center gap-1.5 rounded-lg bg-[#FC3F1D]/10 px-2.5 py-1.5 text-[11px] font-bold text-[#FC3F1D] uppercase tracking-wider">
                  <span className="relative h-1.5 w-1.5 rounded-full bg-[#FC3F1D]">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#FC3F1D]" />
                  </span>
                  Live
                </span>
              )}
            </div>
            <h2 className="text-2xl leading-tight font-black tracking-tight text-white/90">
              {event.title}
            </h2>
          </div>

          <div className="mb-5 flex items-center gap-2 rounded-xl border border-white/[0.04] bg-white/[0.02] px-3 py-2.5">
            <MapPin size={14} className="text-white/20" />
            <span className="text-xs font-medium text-white/35">
              {event.location}
            </span>
          </div>

          <p className="mb-6 flex-1 text-sm leading-relaxed text-white/40">
            {event.description}
          </p>

          {/* Speaker card */}
          <div
            onClick={() => setShowSpeakerProfile(true)}
            className="group mb-6 flex cursor-pointer items-center justify-between rounded-2xl border border-white/[0.04] bg-white/[0.02] p-4 transition-all hover:border-[#FCFF72]/15 hover:bg-white/[0.04]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.03] transition-colors group-hover:border-[#FCFF72]/20">
                <User
                  size={20}
                  className="text-white/15 transition-colors group-hover:text-[#FCFF72]/50"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-white/70 transition-colors group-hover:text-white/90">
                  {event.speaker}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#FCFF72]/60 uppercase tracking-wider">
                  {event.role}
                </p>
              </div>
            </div>
            <ChevronRight
              size={16}
              className="text-white/10 transition-colors group-hover:text-[#FCFF72]/50"
            />
          </div>

             {/* Actions */}
          <div className="flex gap-3">
            {event.streamAvailable && (
              <button
                onClick={onPlayStream}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FCFF72] py-3.5 text-sm font-black uppercase tracking-wider text-black shadow-[0_0_24px_rgba(252,255,114,0.25)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Play size={15} fill="currentColor" className="ml-0.5" />
                Трансляция
              </button>
            )}
            <button
              onClick={onToggleFavorite}
              className="flex flex-1 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] transition-colors hover:border-[#FCFF72]/20 hover:bg-[#FCFF72]/[0.04]"
            >
              <Star
                size={18}
                className={isFavorite ? "text-[#FCFF72]" : "text-white/15"}
                fill={isFavorite ? "currentColor" : "none"}
              />
              <span
                className={`ml-2 text-sm font-semibold ${isFavorite ? "text-[#FCFF72]" : "text-white/30"}`}
              >
                {isFavorite ? "Сохранено" : "Сохранить"}
              </span>
            </button>
          </div>
        </div>

        {/* Speaker profile view */}
        <div
          className={`absolute inset-0 z-20 flex flex-col bg-[#0E0F1A] p-7 pt-8 transition-all duration-300 ${
            showSpeakerProfile
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-full opacity-0"
          }`}
        >
          <button
            onClick={() => setShowSpeakerProfile(false)}
            className="mb-6 flex w-fit items-center gap-2 text-white/25 transition-colors hover:text-white/60"
          >
            <ChevronLeft size={18} />
            <span className="text-xs font-bold tracking-wider uppercase">
              Назад
            </span>
          </button>

          <div className="no-scrollbar flex-1 overflow-y-auto pb-6">
            <div className="relative mb-5 inline-block">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.03]">
                <User size={32} className="text-white/10" />
              </div>
              <div className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border-3 border-[#0E0F1A] bg-[#FCFF72]">
                <Star size={11} className="text-black" fill="currentColor" />
              </div>
            </div>

            <h3 className="mb-2 text-2xl leading-tight font-black tracking-tight text-white/90">
              {event.speaker}
            </h3>
            <span className="mb-8 inline-block rounded-lg bg-[#FCFF72]/[0.08] px-3 py-1 text-[11px] font-bold text-[#FCFF72]/80 uppercase tracking-wider">
              {event.role}
            </span>

            <div className="mb-4 border-t border-white/[0.04] pt-5">
              <span className="text-[10px] font-bold tracking-[0.2em] text-white/15 uppercase">
                О спикере
              </span>
            </div>
            <p className="mb-8 text-sm leading-relaxed text-white/35">
              {event.speakerBio ||
                "Подробная информация о спикере появится чуть позже."}
            </p>

            <button className="w-full rounded-xl bg-white py-3.5 text-sm font-black uppercase tracking-wider text-black shadow-lg transition-colors hover:bg-[#FCFF72]">
              Задать вопрос
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Stream Player ────────────────────────────────────────── */

function StreamPlayer({ event, onClose }) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-[120] flex flex-col bg-black">
        <div className="absolute top-0 z-20 flex w-full items-center justify-between bg-gradient-to-b from-black/90 via-black/40 to-transparent p-5">
          <span className="flex items-center gap-2 rounded-xl border border-[#FC3F1D]/40 bg-[#FC3F1D]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
            <span className="relative h-2 w-2 rounded-full bg-white">
              <span className="absolute inset-0 animate-ping rounded-full bg-white" />
            </span>
            LIVE
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullscreen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-black/40 text-white/60 backdrop-blur-md transition-colors hover:text-white"
            >
              <Minimize size={18} />
            </button>
            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-black/40 text-white/60 backdrop-blur-md transition-colors hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-[#060710]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(252,255,114,0.06) 0%, transparent 50%)",
            }}
          />
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-5 flex h-20 w-20 animate-pulse items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03]">
              <Play
                size={36}
                fill="#FCFF72"
                className="ml-1.5 text-[#FCFF72]"
              />
            </div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#FCFF72]/60 uppercase">
              Видеопоток
            </p>
            <p className="mt-2 max-w-[200px] text-[11px] text-white/15">
              Полноэкранный режим трансляции
            </p>
          </div>
        </div>

        <div className="border-t border-white/[0.04] bg-[#0A0B12] p-5">
          <h3 className="text-base font-bold text-white/80">{event.title}</h3>
          <p className="mt-1 text-xs text-white/25">{event.speaker}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-4 sm:items-center sm:p-0">
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 flex w-full max-w-md flex-col overflow-hidden rounded-[2rem] border border-white/[0.06] bg-[#0E0F1A] shadow-2xl">
        {/* Video area */}
        <div className="group relative flex h-56 items-center justify-center bg-[#060710]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(252,255,114,0.06) 0%, transparent 50%)",
            }}
          />
          <div className="absolute top-4 z-20 flex w-full items-center justify-between px-4">
            <span className="flex items-center gap-1.5 rounded-lg border border-[#FC3F1D]/30 bg-[#FC3F1D]/70 px-2.5 py-1 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-md">
              <span className="relative h-1.5 w-1.5 rounded-full bg-white">
                <span className="absolute inset-0 animate-ping rounded-full bg-white" />
              </span>
              Прямой эфир
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsFullscreen(true)}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white/40 backdrop-blur-md transition-colors hover:text-white"
              >
                <Maximize size={14} />
              </button>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white/40 backdrop-blur-md transition-colors hover:text-white"
              >
                <X size={14} />
              </button>
            </div>
          </div>
          <div className="relative z-10 mt-3 flex flex-col items-center">
            <button
              onClick={() => setIsFullscreen(true)}
              className="mb-2 flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03] transition-colors hover:bg-white/[0.08]"
            >
              <Play size={22} fill="#FCFF72" className="ml-0.5 text-[#FCFF72]" />
            </button>
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#FCFF72]/40 uppercase">
              Смотреть
            </span>
          </div>
        </div>

        {/* Info area */}
        <div className="border-t border-white/[0.04] bg-[#0A0B12] p-5">
          <h3 className="text-lg font-bold text-white/80">{event.title}</h3>
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/[0.04] bg-white/[0.02] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.03]">
              <User size={14} className="text-white/15" />
            </div>
            <div>
              <span className="text-sm font-semibold text-white/60">
                {event.speaker}
              </span>
              <p className="text-[11px] text-white/20">{event.location}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}