import { Link } from 'react-router-dom';
import { AppRoutes } from '../../shared/constants';
import { useRoutePayload } from '../../shared/hooks/use-route-payload';

type MessageState = { message: string };

const NOT_FOUND_DEFAULT_MESSAGE =
  'Страница не найдена. Возможно, вы перешли по неверной ссылке.';

const NotFoundPage = () => {
  const message = useRoutePayload<MessageState>(
    'message',
    NOT_FOUND_DEFAULT_MESSAGE,
  );

  return (
    <main className="page-content">
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="title title--size-m page-content__title">
            404 Not Found
          </h1>
          <p className="subtitle page-content__subtitle">{message}</p>
        </div>
        <Link className="btn btn--accent" to={AppRoutes.Main}>
          На главную
        </Link>
      </div>
    </main>
  );
};

export { NotFoundPage };
