import { ReactNode } from 'react';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

type LayoutProps = {
  children: ReactNode;
  isAuthorized?: boolean;
  isLoginPage?: boolean;
};

const Layout = ({
  children,
  isAuthorized = false,
  isLoginPage = false,
}: LayoutProps) => (
  <div className="wrapper">
    <Header isAuthorized={isAuthorized} isLoginPage={isLoginPage} />
    {children}
    <Footer />
  </div>
);

export { Layout };
