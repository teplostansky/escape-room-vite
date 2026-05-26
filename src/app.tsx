import { Route, Routes } from 'react-router-dom';
import { AppRoutes } from './shared/constants';
import { BookingPage } from './pages/booking/booking';
import { ContactsPage } from './pages/contacts/contacts';
import { LoginPage } from './pages/login/login';
import { MainPage } from './pages/main/main';
import { MyQuestsPage } from './pages/my-quests/my-quests';
import { NotFoundPage } from './pages/not-found/not-found';
import { QuestPage } from './pages/quest/quest';

const App = () => (
  <Routes>
    <Route path={AppRoutes.Main} element={<MainPage />} />
    <Route path={AppRoutes.Quest} element={<QuestPage />} />
    <Route path={AppRoutes.Booking} element={<BookingPage />} />
    <Route path={AppRoutes.Contacts} element={<ContactsPage />} />
    <Route path={AppRoutes.Login} element={<LoginPage />} />
    <Route path={AppRoutes.MyQuests} element={<MyQuestsPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

//<BrowserRouter>
//<ScrollToTop />
//<Routes>
//{/* 🌍 Открытые страницы + шапка/футер */}
//<Route element={<MainLayout />}>
//<Route path={AppRoutes.Root} element={<MainPage />} />
//<Route path={AppRoutes.Offer} element={<OfferPage />} />
//</Route>

//{/* 🔒 Только авторизованным + шапка/футер */}
//<Route element={<MainLayout />}>
//<Route element={<AuthGate requireAuth redirectTo={AppRoutes.Login} />}>
//<Route path={AppRoutes.Favorites} element={<FavoritesPage />} />
//</Route>
//</Route>

//{/* 🚪 Только гостям + БЕЗ шапки/футера */}
//<Route element={<AuthLayout />}>
//<Route element={<AuthGate requireAuth={false} redirectTo={AppRoutes.Root} />}>
//<Route path={AppRoutes.Login} element={<LoginPage />} />
//</Route>
//</Route>

//<Route path={AppRoutes.CatchAll} element={<NotFoundPage />} />
//</Routes>
//</BrowserRouter>

export { App };
