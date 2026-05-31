import { createSlice } from '@reduxjs/toolkit';
import { QuestReservation, Status } from '../../shared/types';
import { fetchReservationListAction } from '../async-actions';
import { UNKNOWN_HTTP_ERROR, type HttpError } from '../../shared/http-error';
import { RootState } from '../store';
import { AsyncStatus } from '../../shared/constants';

type ReservationListState = {
  data: QuestReservation[];
  status: Status;
  error: HttpError | null;
};

const initialState: ReservationListState = {
  data: [],
  status: AsyncStatus.Idle,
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
      })
      .addCase(fetchReservationListAction.fulfilled, (state, action) => {
        state.status = AsyncStatus.Succeeded;
        state.data = action.payload;
      })
      .addCase(fetchReservationListAction.rejected, (state, action) => {
        state.status = AsyncStatus.Failed;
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
export const selectReservationListError = (state: RootState) =>
  selectReservationListState(state).error;
