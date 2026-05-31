import { createSlice } from '@reduxjs/toolkit';
import { QuestBooking, Status } from '../../shared/types';
import { fetchBookingAction, sendBookingAction } from '../async-actions';
import { UNKNOWN_HTTP_ERROR, type HttpError } from '../../shared/http-error';
import { RootState } from '../store';
import { StatusCodes } from 'http-status-codes';
import { AsyncStatus } from '../../shared/constants';

type BookingState = {
  data: QuestBooking[];
  status: Status;
  isNotFound: boolean;
  error: HttpError | null;
  submitError: HttpError | null;
};

const initialState: BookingState = {
  data: [],
  status: AsyncStatus.Idle,
  isNotFound: false,
  error: null,
  submitError: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookingAction.pending, (state) => {
        state.status = AsyncStatus.Loading;
      })
      .addCase(fetchBookingAction.fulfilled, (state, action) => {
        state.status = AsyncStatus.Succeeded;
        state.data = action.payload;
      })
      .addCase(fetchBookingAction.rejected, (state, action) => {
        state.status = AsyncStatus.Failed;
        state.isNotFound = action.payload?.status === StatusCodes.NOT_FOUND;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });

    builder
      .addCase(sendBookingAction.pending, (state) => {
        state.submitError = null;
      })
      .addCase(sendBookingAction.fulfilled, (state) => {
        state.submitError = null;
      })
      .addCase(sendBookingAction.rejected, (state, action) => {
        state.submitError = action.payload ?? UNKNOWN_HTTP_ERROR;
      });
  },
});

export const bookingReducer = bookingSlice.reducer;

const selectBookingState = (state: RootState) => state.bookingReducer;

export const selectBookingData = (state: RootState) =>
  selectBookingState(state).data;
export const selectBookingStatus = (state: RootState) =>
  selectBookingState(state).status;
export const selectBookingQuestIsNotFound = (state: RootState) =>
  selectBookingState(state).isNotFound;
export const selectBookingError = (state: RootState) =>
  selectBookingState(state).error;
export const selectBookingSubmitError = (state: RootState) =>
  selectBookingState(state).submitError;
