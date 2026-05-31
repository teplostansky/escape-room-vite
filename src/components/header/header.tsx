import cn from 'classnames';
import { Link, NavLink } from 'react-router-dom';
import { AppRoutes, ContactsInfo } from '../../shared/constants';
import { useAppDispatch, useAppSelector } from '../../shared/hooks/redux';
import { logoutAction } from '../../store/async-actions';
import { selectIsAuthenticated } from '../../store/reducers/auth-slice';

const Header = () => {
  const dispatch = useAppDispatch();
  const isAuth = useAppSelector(selectIsAuthenticated);

  const handleLogout = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    void dispatch(logoutAction());
  };

  return (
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
                  cn('link', {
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
                  cn('link', {
                    active: isActive,
                    'not-disabled': isActive,
                  })}
                to={AppRoutes.Contacts}
              >
                Контакты
              </NavLink>
            </li>
            {isAuth && (
              <li className="main-nav__item">
                <NavLink
                  className={({ isActive }) => cn('link', { active: isActive })}
                  to={AppRoutes.MyQuests}
                >
                  Мои бронирования
                </NavLink>
              </li>
            )}
          </ul>
        </nav>
        <div className="header__side-nav">
          {isAuth ? (
            <a
              className="btn btn--accent header__side-item"
              href="#"
              onClick={handleLogout}
            >
              Выйти
            </a>
          ) : (
            <Link
              className="btn header__side-item header__login-btn"
              to={AppRoutes.Login}
            >
              Вход
            </Link>
          )}
          <a
            className="link header__side-item header__phone-link"
            href={ContactsInfo.Phone.Href}
          >
            {ContactsInfo.Phone.Display}
          </a>
        </div>
      </div>
    </header>
  );
};

export { Header };
