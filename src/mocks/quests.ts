import type {
  QuestPreview,
  QuestFull,
  Location,
  QuestBooking,
  QuestReservation,
  UserAuth,
  ApiErrorSimple,
  ApiErrorWithDetails,
  LoginRequest,
} from '../shared/types';

export const questsPreview: QuestPreview[] = [
  {
    id: 'aba664c3-bdf3-4fb3-b8f3-42e007864bbf',
    title: 'Склеп',
    previewImg: '/img/content/crypt/crypt-size-s.jpg',
    previewImgWebp: '/img/content/crypt/crypt-size-s.webp',
    level: 'easy',
    type: 'adventures',
    peopleMinMax: [2, 5],
  },
  {
    id: 'c1d2e3f4-5678-90ab-cdef-1234567890ab',
    title: 'Маньяк',
    previewImg: '/img/content/maniac/maniac-size-s.jpg',
    previewImgWebp: '/img/content/maniac/maniac-size-s.webp',
    level: 'medium',
    type: 'horror',
    peopleMinMax: [3, 6],
  },
  {
    id: 'f9e8d7c6-b5a4-3210-fedc-ba9876543210',
    title: 'Ритуал',
    previewImg: '/img/content/ritual/ritual-size-s.jpg',
    previewImgWebp: '/img/content/ritual/ritual-size-s.webp',
    level: 'hard',
    type: 'mystic',
    peopleMinMax: [3, 5],
  },
  {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    title: 'История призраков',
    previewImg: '/img/content/ghosts/ghosts-size-s.jpg',
    previewImgWebp: '/img/content/ghosts/ghosts-size-s.webp',
    level: 'easy',
    type: 'detective',
    peopleMinMax: [5, 6],
  },
  {
    id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
    title: 'Тайны старого особняка',
    previewImg: '/img/content/palace/palace-size-s.jpg',
    previewImgWebp: '/img/content/palace/palace-size-s.webp',
    level: 'easy',
    type: 'adventures',
    peopleMinMax: [2, 3],
  },
  {
    id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
    title: 'Хижина в лесу',
    previewImg: '/img/content/hut/hut-size-s.jpg',
    previewImgWebp: '/img/content/hut/hut-size-s.webp',
    level: 'medium',
    type: 'horror',
    peopleMinMax: [4, 7],
  },
  {
    id: 'd4e5f6a7-b8c9-0123-def1-234567890123',
    title: 'Фатальный эксперимент',
    previewImg: '/img/content/experiment/experiment-size-s.jpg',
    previewImgWebp: '/img/content/experiment/experiment-size-s.webp',
    level: 'hard',
    type: 'sci-fi',
    peopleMinMax: [4, 7],
  },
  {
    id: 'e5f6a7b8-c9d0-1234-ef12-345678901234',
    title: 'Метро 2033',
    previewImg: '/img/content/metro/metro-size-s.jpg',
    previewImgWebp: '/img/content/metro/metro-size-s.webp',
    level: 'medium',
    type: 'sci-fi',
    peopleMinMax: [6, 8],
  },
  {
    id: 'f6a7b8c9-d0e1-2345-f123-456789012345',
    title: 'Старый чердак',
    previewImg: '/img/content/loft/loft-size-s.jpg',
    previewImgWebp: '/img/content/loft/loft-size-s.webp',
    level: 'easy',
    type: 'detective',
    peopleMinMax: [2, 3],
  },
  {
    id: 'a7b8c9d0-e1f2-3456-1234-567890123456',
    title: 'Последний рубеж',
    previewImg: '/img/content/frontier/frontier-size-s.jpg',
    previewImgWebp: '/img/content/frontier/frontier-size-s.webp',
    level: 'medium',
    type: 'adventures',
    peopleMinMax: [4, 7],
  },
  {
    id: 'b8c9d0e1-f2a3-4567-2345-678901234567',
    title: 'Марс-2056',
    previewImg: '/img/content/mars/mars-size-s.jpg',
    previewImgWebp: '/img/content/mars/mars-size-s.webp',
    level: 'easy',
    type: 'sci-fi',
    peopleMinMax: [2, 4],
  },
];

export const questsFull: QuestFull[] = [
  {
    id: 'aba664c3-bdf3-4fb3-b8f3-42e007864bbf',
    title: 'Склеп',
    previewImg: '/img/content/crypt/crypt-size-s.jpg',
    previewImgWebp: '/img/content/crypt/crypt-size-s.webp',
    level: 'easy',
    type: 'adventures',
    peopleMinMax: [2, 5],
    description:
      'Средневековое кладбище таит в себе много страшных тайн. Местные жители говорят, что в склепе похоронен граф вампир, который по ночам выходит на охоту, чтобы испить человеческой крови. Через час солнце опустится за горизонт, успеете ли вы убить вампира и выбраться из склепа?',
    coverImg: '/img/content/crypt/crypt-size-l.jpg',
    coverImgWebp: '/img/content/crypt/crypt-size-l.webp',
  },
  {
    id: 'c1d2e3f4-5678-90ab-cdef-1234567890ab',
    title: 'Маньяк',
    previewImg: '/img/content/maniac/maniac-size-s.jpg',
    previewImgWebp: '/img/content/maniac/maniac-size-s.webp',
    level: 'medium',
    type: 'horror',
    peopleMinMax: [3, 6],
    description:
      'Тёмный переулок, забытый склад, странная тишина. Вы просыпаетесь в незнакомом месте, а где-то рядом слышны шаги. У вас есть час, чтобы найти выход и не стать следующей жертвой.',
    coverImg: '/img/content/maniac/maniac-size-l.jpg',
    coverImgWebp: '/img/content/maniac/maniac-size-l.webp',
  },
  {
    id: 'f9e8d7c6-b5a4-3210-fedc-ba9876543210',
    title: 'Ритуал',
    previewImg: '/img/content/ritual/ritual-size-s.jpg',
    previewImgWebp: '/img/content/ritual/ritual-size-s.webp',
    level: 'hard',
    type: 'mystic',
    peopleMinMax: [3, 5],
    description:
      'Древний ритуал, забытые заклинания, странные символы на стенах. Вам предстоит разгадать тайну старого культа и прервать обряд, пока не стало слишком поздно.',
    coverImg: '/img/content/ritual/ritual-size-l.jpg',
    coverImgWebp: '/img/content/ritual/ritual-size-l.webp',
  },
];

// ==================== LOCATIONS ====================

export const locations: Location[] = [
  {
    address: 'Набережная реки Карповки, 5П',
    coords: [30.317359, 59.956772],
  },
  {
    address: 'Улица Жуковского, 35',
    coords: [30.364215, 59.934891],
  },
  {
    address: 'Лиговский проспект, 73',
    coords: [30.358742, 59.921456],
  },
];


export const bookingMock: QuestBooking[] = [
  {
    id: '756751ec-847a-490d-9dae-b49183251053',
    location: {
      address: 'Набережная реки Карповки, 5П',
      coords: [30.317359, 59.956772],
    },
    slots: {
      today: [
        { time: '9:00', isAvailable: true },
        { time: '11:00', isAvailable: false },
        { time: '15:00', isAvailable: true },
        { time: '17:30', isAvailable: false },
        { time: '19:30', isAvailable: true },
        { time: '21:00', isAvailable: false },
      ],
      tomorrow: [
        { time: '9:00', isAvailable: false },
        { time: '11:00', isAvailable: true },
        { time: '15:00', isAvailable: true },
        { time: '17:30', isAvailable: false },
        { time: '19:30', isAvailable: true },
        { time: '21:00', isAvailable: true },
      ],
    },
  },
  {
    id: '867862fd-958b-5a1e-0ebf-c50294362164',
    location: {
      address: 'Улица Жуковского, 35',
      coords: [30.364215, 59.934891],
    },
    slots: {
      today: [
        { time: '9:00', isAvailable: false },
        { time: '11:00', isAvailable: true },
        { time: '15:00', isAvailable: false },
        { time: '17:30', isAvailable: true },
        { time: '19:30', isAvailable: false },
        { time: '21:00', isAvailable: true },
      ],
      tomorrow: [
        { time: '9:00', isAvailable: true },
        { time: '11:00', isAvailable: false },
        { time: '15:00', isAvailable: true },
        { time: '17:30', isAvailable: true },
        { time: '19:30', isAvailable: false },
        { time: '21:00', isAvailable: false },
      ],
    },
  },
  {
    id: '978973ge-069c-6b2f-1fcg-d61305473275',
    location: {
      address: 'Лиговский проспект, 73',
      coords: [30.358742, 59.921456],
    },
    slots: {
      today: [
        { time: '9:00', isAvailable: true },
        { time: '11:00', isAvailable: true },
        { time: '15:00', isAvailable: false },
        { time: '17:30', isAvailable: true },
        { time: '19:30', isAvailable: true },
        { time: '21:00', isAvailable: false },
      ],
      tomorrow: [
        { time: '9:00', isAvailable: false },
        { time: '11:00', isAvailable: true },
        { time: '15:00', isAvailable: false },
        { time: '17:30', isAvailable: true },
        { time: '19:30', isAvailable: true },
        { time: '21:00', isAvailable: true },
      ],
    },
  },
];

export const reservationsMock: QuestReservation[] = [
  {
    date: 'today',
    time: '14:00',
    contactPerson: 'Oliver',
    phone: '899911122233',
    withChildren: true,
    peopleCount: 3,
    placeId: '756751ec-847a-490d-9dae-b49183251053',
    id: '0c5fa01d-e89c-478d-9b85-799cf4abe29f',
    location: {
      address: 'Набережная реки Карповки, 5П',
      coords: [30.317359, 59.956772],
    },
    quest: {
      id: 'aba664c3-bdf3-4fb3-b8f3-42e007864bbf',
      title: 'Склеп',
      previewImg: '/img/content/crypt/crypt-size-s.jpg',
      previewImgWebp: '/img/content/crypt/crypt-size-s.webp',
      level: 'easy',
      type: 'adventures',
      peopleMinMax: [2, 5],
    },
  },
  {
    date: 'tomorrow',
    time: '17:30',
    contactPerson: 'Anna',
    phone: '89995556677',
    withChildren: false,
    peopleCount: 4,
    placeId: '867862fd-958b-5a1e-0ebf-c50294362164',
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    location: {
      address: 'Улица Жуковского, 35',
      coords: [30.364215, 59.934891],
    },
    quest: {
      id: 'c1d2e3f4-5678-90ab-cdef-1234567890ab',
      title: 'Маньяк',
      previewImg: '/img/content/maniac/maniac-size-s.jpg',
      previewImgWebp: '/img/content/maniac/maniac-size-s.webp',
      level: 'medium',
      type: 'horror',
      peopleMinMax: [3, 6],
    },
  },
];

// ==================== USER ====================

export const userAuth: UserAuth = {
  email: 'Oliver.conner@gmail.com',
  token: 'b2xpdmVyLmNvbm5lckBnbWFpbC5jb20=',
};

export const loginRequest: LoginRequest = {
  email: 'Oliver@mail.com',
  password: 'password',
};

// ==================== ERRORS ====================

export const errorNotFound: ApiErrorSimple = {
  errorType: 'COMMON_ERROR',
  message: 'Quest with id not found.',
};

export const errorAuth: ApiErrorSimple = {
  errorType: 'COMMON_ERROR',
  message: 'Token is not correct.',
};

export const errorValidation: ApiErrorWithDetails = {
  errorType: 'VALIDATION_ERROR',
  message: 'Validation error: /quest/1/booking',
  details: [
    {
      property: 'date',
      value: 'next week',
      messages: ['date must be one of values - today, tomorrow'],
    },
    {
      property: 'phone',
      value: '8999111222',
      messages: ['phone must be 11 digits'],
    },
    {
      property: 'peopleCount',
      value: 10,
      messages: ['peopleCount exceeds maximum for this quest'],
    },
  ],
};
