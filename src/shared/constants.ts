import type { BookingDate } from './types';

export const BASE_URL =
  'https://grading.design.htmlacademy.pro/v1/escape-room/';

export const AUTH_TOKEN_STORAGE_KEY = 'escape-room-token';

export const REQUEST_TIMEOUT = 5000;

export const LOGIN_PASSWORD_PATTERN = '^(?=.*[A-Za-z])(?=.*\\d).+$';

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

export const DateLabels: Record<Capitalize<BookingDate>, string> = {
  Today: 'сегодня',
  Tomorrow: 'завтра',
} as const;
