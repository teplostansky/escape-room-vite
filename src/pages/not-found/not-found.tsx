import { Link } from 'react-router-dom';
import { Layout } from '../../components/layout/layout';
import { AppRoutes } from '../../shared/constants';

const NotFoundPage = () => (
  <Layout>
    <main className="page-content">
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="title title--size-m page-content__title">
            404 Not Found
          </h1>
          <p className="subtitle page-content__subtitle">
            Страница не&nbsp;найдена. Возможно, вы перешли по неверной ссылке.
          </p>
        </div>
        <Link className="btn btn--accent" to={AppRoutes.Main}>
          На главную
        </Link>
      </div>
    </main>
  </Layout>
);

export { NotFoundPage };
