import { Link, useLocation } from 'react-router-dom';
import { AppRoutes } from '../../shared/constants';

type MessageState = { message?: string };

const NotFoundPage = () => {
  const location = useLocation();

  const messageState = location.state as MessageState | null;
  const message = messageState?.message;

  return (
    <main className="page-content">
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="title title--size-m page-content__title">
            404 Not Found
          </h1>
          <p className="subtitle page-content__subtitle">
            {message ??
              'Страница не найдена. Возможно, вы перешли по неверной ссылке.'}
          </p>
        </div>
        <Link className="btn btn--accent" to={AppRoutes.Main}>
          На главную
        </Link>
      </div>
    </main>
  );
};

export { NotFoundPage };
