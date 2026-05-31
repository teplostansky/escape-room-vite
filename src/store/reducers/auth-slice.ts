import { createSlice } from '@reduxjs/toolkit';
import { AsyncStatus, AuthStatus } from '../../shared/constants';
import { type HttpError, UNKNOWN_HTTP_ERROR } from '../../shared/http-error';
import type { AuthorizationStatus, Status, UserData } from '../../shared/types';
import type { RootState } from '../store';
import { checkAuthAction, loginAction, logoutAction } from '../async-actions';

type AuthState = {
  authorizationStatus: AuthorizationStatus;
  userData: UserData | null;
  status: Status;
  error: HttpError | null;
};

const initialState: AuthState = {
  authorizationStatus: AuthStatus.Unknown,
  userData: null,
  status: AsyncStatus.Idle,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthData(state) {
      state.authorizationStatus = AuthStatus.NoAuth;
      state.userData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAuthAction.pending, (state) => {
        state.status = AsyncStatus.Loading;
        state.error = null;
      })
      .addCase(checkAuthAction.fulfilled, (state, action) => {
        state.status = AsyncStatus.Succeeded;
        state.authorizationStatus = AuthStatus.Auth;
        state.userData = action.payload;
      })
      .addCase(checkAuthAction.rejected, (state, action) => {
        state.status = AsyncStatus.Failed;
        state.authorizationStatus = AuthStatus.NoAuth;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });
    builder
      .addCase(loginAction.pending, (state) => {
        state.status = AsyncStatus.Loading;
        state.error = null;
      })
      .addCase(loginAction.fulfilled, (state, action) => {
        state.status = AsyncStatus.Succeeded;
        state.authorizationStatus = AuthStatus.Auth;
        state.userData = action.payload;
      })
      .addCase(loginAction.rejected, (state, action) => {
        state.status = AsyncStatus.Failed;
        state.authorizationStatus = AuthStatus.NoAuth;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });
    builder
      .addCase(logoutAction.pending, (state) => {
        state.status = AsyncStatus.Loading;
        state.error = null;
      })
      .addCase(logoutAction.fulfilled, (state) => {
        state.status = AsyncStatus.Succeeded;
        state.authorizationStatus = AuthStatus.NoAuth;
        state.userData = null;
      })
      .addCase(logoutAction.rejected, (state, action) => {
        state.status = AsyncStatus.Failed;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });
  },
});

export const { clearAuthData } = authSlice.actions;
export const authReducer = authSlice.reducer;

const selectAuthState = (state: RootState) => state.authReducer;

export const selectAuthorizationStatus = (state: RootState) =>
  selectAuthState(state).authorizationStatus;
export const selectIsAuthenticated = (state: RootState) =>
  selectAuthState(state).authorizationStatus === AuthStatus.Auth;
export const selectAuthAsyncStatus = (state: RootState) =>
  selectAuthState(state).status;
export const selectAuthError = (state: RootState) =>
  selectAuthState(state).error;
