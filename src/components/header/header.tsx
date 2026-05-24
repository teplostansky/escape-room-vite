import classNames from 'classnames';
import { Link, NavLink } from 'react-router-dom';
import { AppRoutes } from '../../shared/constants';

type HeaderProps = {
  isAuthorized?: boolean;
  isLoginPage?: boolean;
};

const Header = ({ isAuthorized = false, isLoginPage = false }: HeaderProps) => (
  <header className="header">
    <div className="container container--size-l">
      <Link
        className="logo header__logo"
        to={AppRoutes.Main}
        aria-label="Перейти на Главную"
      >
        <svg width="134" height="52" aria-hidden="true">
          <use xlinkHref="#logo" />
        </svg>
      </Link>
      <nav className="main-nav header__main-nav">
        <ul className="main-nav__list">
          <li className="main-nav__item">
            <NavLink
              className={({ isActive }) =>
                classNames('link', {
                  active: isActive,
                  'not-disabled': isActive,
                })}
              to={AppRoutes.Main}
            >
              Квесты
            </NavLink>
          </li>
          <li className="main-nav__item">
            <NavLink
              className={({ isActive }) =>
                classNames('link', {
                  active: isActive,
                  'not-disabled': isActive,
                })}
              to={AppRoutes.Contacts}
            >
              Контакты
            </NavLink>
          </li>
          {isAuthorized && (
            <li className="main-nav__item">
              <NavLink
                className={({ isActive }) =>
                  classNames('link', { active: isActive })}
                to={AppRoutes.MyQuests}
              >
                Мои бронирования
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
      <div className="header__side-nav">
        {isAuthorized ? (
          <a className="btn btn--accent header__side-item" href="#">
            Выйти
          </a>
        ) : (
          !isLoginPage && (
            <Link
              className="btn header__side-item header__login-btn"
              to={AppRoutes.Login}
            >
              Вход
            </Link>
          )
        )}
        <a
          className="link header__side-item header__phone-link"
          href="tel:88003335599"
        >
          8 (000) 111-11-11
        </a>
      </div>
    </div>
  </header>
);

export { Header };
