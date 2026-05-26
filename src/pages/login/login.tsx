import { Layout } from '../../components/layout/layout';
import { LoginForm } from '../../components/login-form/login-form';
import { useAppDispatch } from '../../shared/hooks/redux';
import type { LoginRequest } from '../../shared/types';
import { loginAction } from '../../store/async-actions';

const LoginPage = () => {
  const dispatch = useAppDispatch();

  const handleSubmit = (formData: LoginRequest) => {
    dispatch(loginAction(formData));
  };
  return (
    <Layout>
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
    </Layout>
  );
};

export { LoginPage };
