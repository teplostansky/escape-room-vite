import { createSlice } from '@reduxjs/toolkit';
import { StatusCodes } from 'http-status-codes';
import { QuestReservation, Status } from '../../shared/types';
import {
  cancelReservationAction,
  fetchReservationListAction,
} from '../async-actions';
import { UNKNOWN_HTTP_ERROR, type HttpError } from '../../shared/http-error';
import { RootState } from '../store';
import { AsyncStatus } from '../../shared/constants';

type ReservationListState = {
  data: QuestReservation[];
  status: Status;
  cancelStatus: Status;
  isNotFound: boolean;
  error: HttpError | null;
};

const initialState: ReservationListState = {
  data: [],
  status: AsyncStatus.Idle,
  cancelStatus: AsyncStatus.Idle,
  isNotFound: false,
  error: null,
};

const reservationListSlice = createSlice({
  name: 'reservationList',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservationListAction.pending, (state) => {
        state.status = AsyncStatus.Loading;
        state.isNotFound = false;
      })
      .addCase(fetchReservationListAction.fulfilled, (state, action) => {
        state.status = AsyncStatus.Succeeded;
        state.data = action.payload;
      })
      .addCase(fetchReservationListAction.rejected, (state, action) => {
        state.status = AsyncStatus.Failed;
        state.isNotFound = action.payload?.status === StatusCodes.NOT_FOUND;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });

    builder
      .addCase(cancelReservationAction.pending, (state) => {
        state.cancelStatus = AsyncStatus.Loading;
        state.isNotFound = false;
        state.error = null;
      })
      .addCase(cancelReservationAction.fulfilled, (state) => {
        state.cancelStatus = AsyncStatus.Succeeded;
      })
      .addCase(cancelReservationAction.rejected, (state, action) => {
        state.cancelStatus = AsyncStatus.Failed;
        state.isNotFound = action.payload?.status === StatusCodes.NOT_FOUND;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });
  },
});

export const reservationListReducer = reservationListSlice.reducer;
export const selectReservationListState = (state: RootState) =>
  state.reservationListReducer;

export const selectReservationListData = (state: RootState) =>
  selectReservationListState(state).data;
export const selectReservationListStatus = (state: RootState) =>
  selectReservationListState(state).status;
export const selectCancelReservationStatus = (state: RootState) =>
  selectReservationListState(state).cancelStatus;
export const selectReservationListIsNotFound = (state: RootState) =>
  selectReservationListState(state).isNotFound;
export const selectReservationListError = (state: RootState) =>
  selectReservationListState(state).error;
