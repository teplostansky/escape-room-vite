import { removeAuthToken, saveAuthToken } from '../shared/auth-token';
import { ApiPaths } from '../shared/constants';
import type { HttpError } from '../shared/http-error';
import type {
  BookingRequest,
  LoginRequest,
  QuestBooking,
  QuestFull,
  QuestPreview,
  QuestReservation,
  UserData,
} from '../shared/types';
import { createAppAsyncThunk } from './create-app-async-thunk';
import { createSafeThunkPayload } from './create-safe-thunk-payload';

type HttpErrorRejectConfig = { rejectValue: HttpError };

export const fetchQuestsListAction = createAppAsyncThunk<
  QuestPreview[],
  void,
  HttpErrorRejectConfig
>(
  'quests/fetchQuestsList',
  createSafeThunkPayload(async (_, api) => {
    const { data } = await api.get<QuestPreview[]>(ApiPaths.Quest);
    return data;
  }),
);

export const fetchBookingAction = createAppAsyncThunk<
  QuestBooking[],
  string,
  HttpErrorRejectConfig
>(
  'booking/fetchBooking',
  createSafeThunkPayload(async (id, api) => {
    const { data } = await api.get<QuestBooking[]>(
      ApiPaths.BuildBookingById(id),
    );
    return data;
  }),
);

export const sendBookingAction = createAppAsyncThunk<
  void,
  { id: string; data: BookingRequest },
  HttpErrorRejectConfig
>(
  'booking/bookingRequest',
  createSafeThunkPayload(async ({ id, data }, api) => {
    await api.post<void>(ApiPaths.BuildBookingById(id), { ...data });
  }),
);

export const fetchReservationListAction = createAppAsyncThunk<
  QuestReservation[],
  void,
  HttpErrorRejectConfig
>(
  'reservation/fetchReservationList',
  createSafeThunkPayload(async (_, api) => {
    const { data } = await api.get<QuestReservation[]>(ApiPaths.Reservation);
    return data;
  }),
);

export const cancelReservationAction = createAppAsyncThunk<
  string,
  string,
  HttpErrorRejectConfig
>(
  'reservation/cancelReservation',
  createSafeThunkPayload(async (id, api) => {
    await api.delete(ApiPaths.BuildReservationById(id));
    return id;
  }),
);

export const fetchQuestAction = createAppAsyncThunk<
  QuestFull,
  string,
  HttpErrorRejectConfig
>(
  'quest/fetchQuest',
  createSafeThunkPayload(async (id, api) => {
    const { data } = await api.get<QuestFull>(ApiPaths.BuildQuestById(id));
    return data;
  }),
);

export const checkAuthAction = createAppAsyncThunk<
  UserData,
  void,
  HttpErrorRejectConfig
>(
  'auth/checkAuth',
  createSafeThunkPayload(async (_arg, api) => {
    const { data } = await api.get<UserData>(ApiPaths.Login);
    saveAuthToken(data.token);
    return data;
  }),
);

export const loginAction = createAppAsyncThunk<
  UserData,
  LoginRequest,
  HttpErrorRejectConfig
>(
  'auth/login',
  createSafeThunkPayload(async (loginRequest, api) => {
    const { data } = await api.post<UserData>(ApiPaths.Login, loginRequest);
    saveAuthToken(data.token);
    return data;
  }),
);

export const logoutAction = createAppAsyncThunk<
  void,
  void,
  HttpErrorRejectConfig
>(
  'auth/logout',
  createSafeThunkPayload(async (_, api) => {
    await api.delete(ApiPaths.Logout);
    removeAuthToken();
  }),
);
