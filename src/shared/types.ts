import { AsyncStatus, AuthStatus } from './constants';

export type AuthorizationStatus = (typeof AuthStatus)[keyof typeof AuthStatus];
export type Status = (typeof AsyncStatus)[keyof typeof AsyncStatus];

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

export type QuestLevel = 'easy' | 'medium' | 'hard';

export type QuestType =
  | 'adventures'
  | 'horror'
  | 'mystic'
  | 'detective'
  | 'sci-fi';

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
