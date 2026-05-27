import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '../../shared/hooks/redux';
import { selectIsAuthenticated } from '../../store/reducers/auth-slice';

type AuthGuardProps = { requireAuth: boolean; redirectTo: string };

export const AuthGuard = ({ requireAuth, redirectTo }: AuthGuardProps) => {
  const isAuth = useAppSelector(selectIsAuthenticated);
  const location = useLocation();

  if (requireAuth && !isAuth) {
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />;
  }
  if (!requireAuth && isAuth) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};
