import type {
  Location,
  QuestBooking,
  QuestReservation,
} from '../shared/types';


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
