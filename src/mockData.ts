import type { Service } from "./types";


export const mockServices: Service[] = [
  {
    id: 1,
    name: "Дополнительный багаж",
    description: "+10 кг сверх нормы",
    price: 2500,
    category: "багаж",
  },
  {
    id: 2,
    name: "Приоритетная посадка",
    description: "Посадка в первых рядах",
    price: 1500,
    category: "удобства",
  },
  {
    id: 3,
    name: "Питание на борту",
    description: "Бизнес-ланч + напитки",
    price: 1200,
    category: "питание",
  },
  {
    id: 4,
    name: "Страхование путешествия",
    description: "Полное медицинское покрытие",
    price: 3500,
    category: "страхование",
  },
  {
    id: 5,
    name: "Место у окна",
    description: "Гарантированное место у иллюминатора",
    price: 800,
    category: "удобства",
  },
  {
    id: 6,
    name: "Дополнительное пространство для ног",
    description: "Ряд с увеличенным шагом кресел",
    price: 4200,
    category: "удобства",
  },
  {
    id: 7,
    name: "Бизнес-зал ожидания",
    description: "Доступ на 3 часа",
    price: 3000,
    category: "удобства",
  },
  {
    id: 8,
    name: "Wi-Fi на борту",
    description: "Высокоскоростной интернет на весь полет",
    price: 900,
    category: "развлечения",
  },
];
