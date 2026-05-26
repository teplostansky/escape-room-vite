import { ReactNode } from 'react';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({
  children,
}: LayoutProps) => (
  <div className="wrapper">
    <Header/>
    {children}
    <Footer />
  </div>
);

export { Layout };
