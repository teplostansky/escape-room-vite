import { createSlice } from '@reduxjs/toolkit';
import { QuestFull, Status } from '../../shared/types';
import { fetchQuestAction } from '../async-actions';
import { UNKNOWN_HTTP_ERROR, type HttpError } from '../../shared/http-error';
import { RootState } from '../store';
import { StatusCodes } from 'http-status-codes';
import { AsyncStatus } from '../../shared/constants';

type QuestState = {
  data: QuestFull | null;
  status: Status;
  isNotFound: boolean;
  error: HttpError | null;
};

const initialState: QuestState = {
  data: null,
  status: AsyncStatus.Idle,
  isNotFound: false,
  error: null,
};

const questSlice = createSlice({
  name: 'questsList',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestAction.pending, (state) => {
        state.status = AsyncStatus.Loading;
      })
      .addCase(fetchQuestAction.fulfilled, (state, action) => {
        state.status = AsyncStatus.Succeeded;
        state.data = action.payload;
      })
      .addCase(fetchQuestAction.rejected, (state, action) => {
        state.status = AsyncStatus.Failed;
        state.isNotFound = action.payload?.status === StatusCodes.NOT_FOUND;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });
  },
});

export const questReducer = questSlice.reducer;
export const selectQuestState = (state: RootState) => state.questReducer;

export const selectQuestData = (state: RootState) =>
  selectQuestState(state).data;
export const selectQuestStatus = (state: RootState) =>
  selectQuestState(state).status;
export const selectQuestIsNotFound = (state: RootState) =>
  selectQuestState(state).isNotFound;
export const selectQuestError = (state: RootState) =>
  selectQuestState(state).error;
