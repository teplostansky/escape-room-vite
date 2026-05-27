import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { Outlet } from 'react-router-dom';

const Layout = () => (
  <div className="wrapper">
    <Header />
    <Outlet />
    <Footer />
  </div>
);

export { Layout };
