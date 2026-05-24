import { Route, Routes } from 'react-router-dom';
import { AppRoutes } from '../shared/constants';
import { BookingPage } from '../pages/booking/booking';
import { ContactsPage } from '../pages/contacts/contacts';
import { LoginPage } from '../pages/login/login';
import { MainPage } from '../pages/main/main';
import { MyQuestsPage } from '../pages/my-quests/my-quests';
import { NotFoundPage } from '../pages/not-found/not-found';
import { QuestPage } from '../pages/quest/quest';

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

export { App };
