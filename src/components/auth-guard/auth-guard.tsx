import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '../../shared/hooks/redux';
import { selectAuthorizationStatus } from '../../store/reducers/auth-slice';
import { AuthStatus } from '../../shared/constants';
import { Spinner } from '../spinner/spinner';

type AuthGuardProps = { requireAuth: boolean; redirectTo: string };

export const AuthGuard = ({ requireAuth, redirectTo }: AuthGuardProps) => {
  const authStatus = useAppSelector(selectAuthorizationStatus);
  const location = useLocation();

  if (authStatus === AuthStatus.Unknown) {
    return <Spinner />;
  }
  if (requireAuth && authStatus === AuthStatus.NoAuth) {
    return (
      <Navigate to={redirectTo} state={{ from: location.pathname }} replace />
    );
  }
  if (!requireAuth && authStatus === AuthStatus.Auth) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};
