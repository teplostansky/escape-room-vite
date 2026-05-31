import type { Coords } from './types';

export const BASE_URL =
  'https://grading.design.htmlacademy.pro/v1/escape-room/';

export const AUTH_TOKEN_STORAGE_KEY = 'escape-room-token';

export const REQUEST_TIMEOUT = 5000;

export const LoginValidation = {
  Password: {
    Pattern: /^[a-z0-9]{3,15}$/i,
    ErrorMessage: 'Только буквы и цифры, от 3 до 15 символов',
    RequiredMessage: 'Пароль обязателен',
  },
  Email: {
    Pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    ErrorMessage: 'Некорректный формат email',
    RequiredMessage: 'Поле обязательно для заполнения',
  },
  Agreement: {
    RequiredMessage: 'Обязательный чекбокс',
  },
} as const;

export const BookingValidation = {
  Date: {
    RequiredMessage: 'Выберите дату и время',
  },
  Name: {
    Pattern: /^[а-яёa-z'\s-]{1,}$/i,
    ErrorMessage: 'Некорректный формат',
    RequiredMessage: 'Поле обязательно для заполнения',
  },
  Phone: {
    Pattern: /^[0-9]{10,}$/,
    ErrorMessage: 'Укажите корректный номер телефона',
    RequiredMessage: 'Поле обязательно для заполнения',
  },
  PersonCount: {
    RequiredMessage: 'Поле обязательно для заполнения',
    GetMinMessage: (min: number) => `Минимум ${min} участников`,
    GetMaxMessage: (max: number) => `Максимум ${max} участников`,
  },
  Agreement: {
    RequiredMessage: 'Обязательный чекбокс',
  },
} as const;

export const ContactsInfo = {
  Address: {
    City: 'Санкт-Петербург,',
    Street: 'Набережная реки Карповка, д 5П',
  },
  WorkingHours: 'Ежедневно, с 10:00 до 22:00',
  Phone: {
    Display: '8 (000) 111-11-11',
    Href: 'tel:88003335599',
  },
  Email: {
    Display: 'info@escape-room.ru',
    Href: 'mailto:info@escape-room.ru',
  },
  Map: {
    Coords: [59.968533, 30.31762] as Coords,
    Zoom: 16,
  },
} as const;

export const AppRoutes = {
  Main: '/',
  Quest: '/quest/:id',
  Booking: '/quest/:id/booking',
  Contacts: '/contacts',
  Login: '/login',
  MyQuests: '/my-quests',
  NotFound: '*',
  BuildQuestById: (id: string) => `/quest/${id}`,
  BuildBookingById: (id: string) => `/quest/${id}/booking`,
} as const;

export const ApiPaths = {
  Quest: '/quest',
  Reservation: '/reservation',
  Login: '/login',
  Logout: '/logout',
  BuildQuestById: (id: string) => `/quest/${id}`,
  BuildBookingById: (id: string) => `/quest/${id}/booking`,
  BuildReservationById: (id: string) => `/reservation/${id}`,
} as const;

export const AuthStatus = {
  Unknown: 'UNKNOWN',
  Auth: 'AUTH',
  NoAuth: 'NO_AUTH',
} as const;

export const AsyncStatus = {
  Idle: 'idle',
  Loading: 'loading',
  Succeeded: 'succeeded',
  Failed: 'failed',
} as const;

export const BookingDates = {
  Today: { Value: 'today', Label: 'сегодня' },
  Tomorrow: { Value: 'tomorrow', Label: 'завтра' },
} as const;

export const FilterGroups = {
  Type: 'type',
  Level: 'level',
} as const;

export const QuestCardImageSize = {
  Width: 344,
  Height: 232,
} as const;

export const MapPinIcon = {
  DefaultUrl: '/img/svg/pin-default.svg',
  ActiveUrl: '/img/svg/pin-active.svg',
  Size: [40, 49] as [number, number],
  Anchor: [20, 49] as [number, number],
} as const;

export const ContactsMapPinIcon = {
  Url: '/img/svg/pin-default.svg',
  Size: [23, 42] as [number, number],
  Anchor: [11, 42] as [number, number],
} as const;

export const QuestLevels = {
  Easy: { Value: 'easy', Label: 'лёгкий' },
  Medium: { Value: 'medium', Label: 'средний' },
  Hard: { Value: 'hard', Label: 'сложный' },
} as const;

export const FilterQuestLevels = {
  ...QuestLevels,
  All: { Value: 'all', Label: 'любой' },
} as const;

export const QuestTypes = {
  Adventures: { Value: 'adventures', Label: 'приключения' },
  Horror: { Value: 'horror', Label: 'ужасы' },
  Mystic: { Value: 'mystic', Label: 'мистика' },
  Detective: { Value: 'detective', Label: 'детектив' },
  SciFi: { Value: 'sci-fi', Label: 'Sci-fi' },
} as const;

export const FilterQuestTypes = {
  ...QuestTypes,
  All: { Value: 'all', Label: 'все квесты' },
} as const;
