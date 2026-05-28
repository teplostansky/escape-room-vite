import { createSlice } from '@reduxjs/toolkit';
import { QuestPreview } from '../../shared/types';
import { fetchQuestsListAction } from '../async-actions';
import { UNKNOWN_HTTP_ERROR, type HttpError } from '../../shared/http-error';
import { RootState } from '../store';

type QuestsListState = {
  questsList: QuestPreview[];
  isLoading: boolean;
  error: HttpError | null;
};

const initialState: QuestsListState = {
  questsList: [],
  isLoading: false,
  error: null,
};

const questsListSlice = createSlice({
  name: 'questsList',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestsListAction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchQuestsListAction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.questsList = action.payload;
      })
      .addCase(fetchQuestsListAction.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? UNKNOWN_HTTP_ERROR;
      });
  },
});

export const questsListReducer = questsListSlice.reducer;
export const selectQuestsListState = (state: RootState) =>
  state.questsListReducer;

export const selectQuestsList = (state: RootState) =>
  selectQuestsListState(state).questsList;
export const selectOffersListIsLoading = (state: RootState) =>
  selectQuestsListState(state).isLoading;
export const selectOffersListError = (state: RootState) =>
  selectQuestsListState(state).error;
