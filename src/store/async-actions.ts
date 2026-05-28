import { removeAuthToken, saveAuthToken } from '../shared/auth-token';
import { ApiPaths } from '../shared/constants';
import type { HttpError } from '../shared/http-error';
import type { LoginRequest, QuestPreview, UserData } from '../shared/types';
import { createAppAsyncThunk } from './create-app-async-thunk';
import { createSafeThunkPayload } from './create-safe-thunk-payload';

type HttpErrorRejectConfig = { rejectValue: HttpError };

export const fetchQuestsListAction = createAppAsyncThunk<
  QuestPreview[],
  void,
  HttpErrorRejectConfig
>(
  'offers/fetchOffers',
  createSafeThunkPayload(async (_, api) => {
    const { data } = await api.get<QuestPreview[]>(ApiPaths.Quest);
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
  createSafeThunkPayload(async (loginReLoginRequest, api) => {
    const { data } = await api.post<UserData>(
      ApiPaths.Login,
      loginReLoginRequest,
    );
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
