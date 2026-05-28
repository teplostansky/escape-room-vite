import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppRoutes } from '../../shared/constants';
import type { RootState } from '../store';

type CommonState = {
  previousRoute: string;
};

const initialState: CommonState = {
  previousRoute: AppRoutes.Main,
};

const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    setPreviousRoute(state, action: PayloadAction<string>) {
      state.previousRoute = action.payload;
    },
  },
});

export const { setPreviousRoute } = commonSlice.actions;
export const commonReducer = commonSlice.reducer;
export const selectCommonState = (state: RootState) => state.commonReducer;

export const selectPreviousRoute = (state: RootState) =>
  selectCommonState(state).previousRoute;
