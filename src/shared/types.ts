import type {
  AsyncStatus,
  AuthStatus,
  FilterQuestLevels,
  FilterQuestTypes,
  QuestLevels,
  QuestTypes,
} from './constants';

type ValueOf<T> = T[keyof T];

export type AuthorizationStatus = ValueOf<typeof AuthStatus>;
export type Status = ValueOf<typeof AsyncStatus>;

export type QuestLevel = ValueOf<typeof QuestLevels>['Value'];
export type QuestType = ValueOf<typeof QuestTypes>['Value'];

export type FilterQuestLevel = ValueOf<typeof FilterQuestLevels>['Value'];
export type FilterQuestType = ValueOf<typeof FilterQuestTypes>['Value'];

export type BookingDate = 'today' | 'tomorrow';

export type ErrorType = 'COMMON_ERROR' | 'VALIDATION_ERROR';

export type PeopleMinMax = [number, number];

export type Coords = [number, number];

export interface QuestPreview {
  id: string;
  title: string;
  previewImg: string;
  previewImgWebp: string;
  level: QuestLevel;
  type: QuestType;
  peopleMinMax: PeopleMinMax;
}

export interface Location {
  address: string;
  coords: Coords;
}

export interface TimeSlot {
  time: string;
  isAvailable: boolean;
}

export interface BookingSlots {
  today: TimeSlot[];
  tomorrow: TimeSlot[];
}

export interface QuestBooking {
  id: string;
  location: Location;
  slots: BookingSlots;
}

export interface QuestFull extends QuestPreview {
  description: string;
  coverImg: string;
  coverImgWebp: string;
}

export interface CreateBookingRequest {
  date: BookingDate;
  time: string;
  contactPerson: string;
  phone: string;
  withChildren: boolean;
  peopleCount: number;
  placeId: string;
}

export interface QuestReservation extends CreateBookingRequest {
  id: string;
  location: Location;
  quest: QuestPreview;
}

export interface UserData {
  email: string;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export type QuestFilterTabItem<T> = {
  label: T;
  text: string;
  icon?: {
    width: number;
    height: number;
    sprite: string;
  };
};

export type QuestCardData = {
  id: string;
  title: string;
  link: string;
  image: {
    jpgSrc: string;
    jpgSrcSet: string;
    webpSrcSet: string;
    alt: string;
    width: number;
    height: number;
  };
  tags: { people: string; level: QuestLevel };
  info?: { date: BookingDate; time: string; address: string };
};
