import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { BookingPage } from './pages/booking/booking';
import { ContactsPage } from './pages/contacts/contacts';
import { LoginPage } from './pages/login/login';
import { MainPage } from './pages/main/main';
import { MyQuestsPage } from './pages/my-quests/my-quests';
import { NotFoundPage } from './pages/not-found/not-found';
import { QuestPage } from './pages/quest/quest';
import { AppRoutes } from './shared/constants';
import { useAppDispatch, useAppSelector } from './shared/hooks/redux';
import { checkAuthAction, fetchQuestsListAction } from './store/async-actions';
import { Layout } from './components/layout/layout';
import { AuthGuard } from './components/auth-guard/auth-guard';
import { selectPreviousRoute } from './store/reducers/common-slice';

const App = () => {
  const dispatch = useAppDispatch();
  const redirectAfterLogin = useAppSelector(selectPreviousRoute);

  useEffect(() => {
    dispatch(checkAuthAction());
    dispatch(fetchQuestsListAction());
  }, [dispatch]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          element={
            <AuthGuard requireAuth={false} redirectTo={redirectAfterLogin} />
          }
        >
          <Route path={AppRoutes.Login} element={<LoginPage />} />
        </Route>

        <Route element={<AuthGuard requireAuth redirectTo={AppRoutes.Login} />}>
          <Route path={AppRoutes.MyQuests} element={<MyQuestsPage />} />
        </Route>

        <Route element={<AuthGuard requireAuth redirectTo={AppRoutes.Login} />}>
          <Route path={AppRoutes.Booking} element={<BookingPage />} />
        </Route>

        <Route path={AppRoutes.Main} element={<MainPage />} />
        <Route path={AppRoutes.Quest} element={<QuestPage />} />
        <Route path={AppRoutes.Contacts} element={<ContactsPage />} />

        <Route path={AppRoutes.NotFound} element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export { App };
