import type { BookingDate } from './types';

export const AppRoutes = {
  Main: '/',
  Quest: '/quest/:id',
  Booking: '/quest/:id/booking',
  Contacts: '/contacts',
  Login: '/login',
  MyQuests: '/my-quests',
  NotFound: '*',
  GetQuestById: (id: string) => `/quest/${id}`,
  GetBookingById: (id: string) => `/quest/${id}/booking`,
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
