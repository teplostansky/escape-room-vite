import { useLocation } from 'react-router-dom';
import { LoginForm } from '../../components/login-form/login-form';
import { AppRoutes } from '../../shared/constants';
import { useAppDispatch } from '../../shared/hooks/redux';
import type { LoginRequest } from '../../shared/types';
import { loginAction } from '../../store/async-actions';
import { setPreviousLocation } from '../../store/reducers/auth-slice';
import { useEffect } from 'react';

type PreviousLocationState = { from?: string };

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();

  const redirectState = location.state as PreviousLocationState | null;
  const from = redirectState?.from || AppRoutes.Main;

  useEffect(() => {
    dispatch(setPreviousLocation(from));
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
        <LoginForm onSubmit={handleSubmit} />
      </div>
    </main>
  );
};

export { LoginPage };
