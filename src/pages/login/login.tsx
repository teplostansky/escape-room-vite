import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LoginForm } from '../../components/login-form/login-form';
import { AppRoutes } from '../../shared/constants';
import { useAppDispatch, useAppSelector } from '../../shared/hooks/redux';
import type { LoginRequest } from '../../shared/types';
import { loginAction } from '../../store/async-actions';
import {
  selectAuthError,
  selectAuthIsLoading,
} from '../../store/reducers/auth-slice';
import { setPreviousRoute } from '../../store/reducers/common-slice';

type PreviousRouteState = { from?: string };

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();

  const isLoading = useAppSelector(selectAuthIsLoading);
  const authError = useAppSelector(selectAuthError);

  const redirectState = location.state as PreviousRouteState | null;
  const from = redirectState?.from || AppRoutes.Main;

  useEffect(() => {
    dispatch(setPreviousRoute(from));
  }, [dispatch, from]);

  const handleSubmit = (formData: LoginRequest) => {
    dispatch(loginAction(formData));
  };

  return (
    <main className="decorated-page login">
      <div className="decorated-page__decor" aria-hidden="true">
        <picture>
          <source
            type="image/webp"
            srcSet="/img/content/maniac/maniac-size-m.webp, /img/content/maniac/maniac-size-m@2x.webp 2x"
          />
          <img
            src="/img/content/maniac/maniac-size-m.jpg"
            srcSet="/img/content/maniac/maniac-size-m@2x.jpg 2x"
            width={1366}
            height={768}
            alt=""
          />
        </picture>
      </div>
      <div className="container container--size-l">
        <LoginForm
          onSubmit={handleSubmit}
          isLoading={isLoading}
          authError={authError}
        />
      </div>
    </main>
  );
};

export { LoginPage };
