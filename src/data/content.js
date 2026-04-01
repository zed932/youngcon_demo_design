export const schedule = [
  {
    id: 1,
    time: "10:00 - 11:30",
    title: "Открытие YoungCon: будущее бигтеха",
    speaker: "Топ-менеджмент Яндекса",
    location: "Главная сцена",
    kind: "Лекция",
    live: true,
  },
  {
    id: 2,
    time: "12:00 - 13:00",
    title: "Как мы переписали бэкенд на Go и выжили",
    speaker: "Алексей Смирнов",
    location: "Лекторий B",
    kind: "Hardcore",
    live: true,
  },
  {
    id: 3,
    time: "13:30 - 15:00",
    title: "Дизайн-ревью: приноси свои макеты",
    speaker: "Команда дизайна Поиска",
    location: "Воркшоп-зона",
    kind: "Интерактив",
    live: false,
  },
];

export const places = [
  { id: "main", name: "Главная сцена", x: "52%", y: "24%" },
  { id: "food", name: "Фуд-корт", x: "22%", y: "66%" },
  { id: "chill", name: "Зона отдыха", x: "75%", y: "72%" },
  { id: "lect", name: "Лектории A и B", x: "80%", y: "42%" },
];
