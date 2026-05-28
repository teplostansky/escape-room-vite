import { combineReducers } from '@reduxjs/toolkit';
import { authReducer } from './reducers/auth-slice';
import { commonReducer } from './reducers/common-slice';

export const rootReducer = combineReducers({
  authReducer,
  commonReducer,
});
