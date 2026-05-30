import { combineReducers } from '@reduxjs/toolkit';
import { authReducer } from './reducers/auth-slice';
import { commonReducer } from './reducers/common-slice';
import { questsListReducer } from './reducers/quests-list-slice';
import { questReducer } from './reducers/quest-slice';

export const rootReducer = combineReducers({
  authReducer,
  commonReducer,
  questsListReducer,
  questReducer
});
