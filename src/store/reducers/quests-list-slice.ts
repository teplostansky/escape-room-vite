import { createSlice } from '@reduxjs/toolkit';
import { QuestPreview, Status } from '../../shared/types';
import { fetchQuestsListAction } from '../async-actions';
import { UNKNOWN_HTTP_ERROR, type HttpError } from '../../shared/http-error';
import { RootState } from '../store';
import { AsyncStatus } from '../../shared/constants';

type QuestsListState = {
  data: QuestPreview[];
  status: Status;
  error: HttpError | null;
};

const initialState: QuestsListState = {
  data: [],
  status: AsyncStatus.Idle,
  error: null,
};

const questsListSlice = createSlice({
  name: 'questsList',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestsListAction.pending, (state) => {
        state.status = AsyncStatus.Loading;
      })
      .addCase(fetchQuestsListAction.fulfilled, (state, action) => {
        state.status = AsyncStatus.Succeeded;
        state.data = action.payload;
      })
      .addCase(fetchQuestsListAction.rejected, (state, action) => {
        state.status = AsyncStatus.Failed;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });
  },
});

export const questsListReducer = questsListSlice.reducer;
export const selectQuestsListState = (state: RootState) =>
  state.questsListReducer;

export const selectQuestsListData = (state: RootState) =>
  selectQuestsListState(state).data;
export const selectQuestsListStatus = (state: RootState) =>
  selectQuestsListState(state).status;
export const selectQuestsListError = (state: RootState) =>
  selectQuestsListState(state).error;
