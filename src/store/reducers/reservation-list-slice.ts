import { createSlice } from '@reduxjs/toolkit';
import { QuestReservation, Status } from '../../shared/types';
import { fetchReservationListAction } from '../async-actions';
import { UNKNOWN_HTTP_ERROR, type HttpError } from '../../shared/http-error';
import { RootState } from '../store';

type ReservationListState = {
  data: QuestReservation[];
  status: Status;
  error: HttpError | null;
};

const initialState: ReservationListState = {
  data: [],
  status: 'idle',
  error: null,
};

const reservationListSlice = createSlice({
  name: 'reservationList',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservationListAction.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchReservationListAction.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchReservationListAction.rejected, (state, action) => {
        state.status = 'failed';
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
