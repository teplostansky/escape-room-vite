// components/auth-guard.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../shared/hooks/redux';
import { selectAuthorizationStatus, selectIsAuthenticated } from '../../store/reducers/auth-slice';
import { AuthStatus } from '../../shared/constants';
import { Spinner } from '../spinner/spinner';

export const AuthGuard = ({ requireAuth, redirectTo }: { requireAuth: boolean; redirectTo: string }) => {
  const status = useAppSelector(selectAuthorizationStatus);
  const isAuth = useAppSelector(selectIsAuthenticated);

  if (status === AuthStatus.Unknown) {
    return <Spinner />;
  }

  if (requireAuth && !isAuth) {
    return <Navigate to={redirectTo} replace />;
  }
  if (!requireAuth && isAuth) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};
