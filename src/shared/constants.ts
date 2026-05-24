export const AppRoutes = {
  Main: '/',
  Quest: '/quest/:id',
  Booking: '/quest/:id/booking',
  Contacts: '/contacts',
  Login: '/login',
  MyQuests: '/my-quests',
  NotFound: '*',
  QuestById: (id: string) => `/quest/${id}`,
  BookingById: (id: string) => `/quest/${id}/booking`,
} as const;
