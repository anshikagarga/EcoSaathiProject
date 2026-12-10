import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import NatureMotion from '../components/nature/NatureMotion';
import './MainLayout.css';

const MainLayout = () => {
  const { pathname } = useLocation();

  let preset = 'home';
  if (pathname.startsWith('/explore-nature')) preset = 'explore';
  else if (pathname.startsWith('/community')) preset = 'community';
  else if (pathname.startsWith('/daily-habits')) preset = 'habits';
  else if (pathname.startsWith('/dashboard')) preset = 'dashboard';
  else if (pathname.startsWith('/rewards')) preset = 'rewards';
  else if (pathname.startsWith('/profile')) preset = 'profile';

  return (
    <div className="eco-main-layout" style={{ position: 'relative' }}>
      <NatureMotion preset={preset} />
      <Navbar />
      <main className="eco-main-content" style={{ position: 'relative', zIndex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
