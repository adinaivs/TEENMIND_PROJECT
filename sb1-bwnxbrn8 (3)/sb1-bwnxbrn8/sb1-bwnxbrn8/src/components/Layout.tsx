import React, { ReactNode, useEffect } from 'react'; // добавил useEffect
import Navbar from './Navbar';
import SOSButton from './SOSButton';
import Footer from './Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';

type LayoutProps = {
  children: ReactNode;
  hideNav?: boolean;
};

const Layout: React.FC<LayoutProps> = ({ children, hideNav = false }) => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {!hideNav && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      <SOSButton />
      {!hideNav && <Footer />}
    </div>
  );
};

export default Layout;
