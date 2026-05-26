import type { AppDispatch } from './store';
import { clearAuthData } from './reducers/auth-slice';
import { removeAuthToken } from '../shared/auth-token';

export const createOnUnauthorized = (dispatch: AppDispatch) => () => {
  removeAuthToken();
  dispatch(clearAuthData());
};
