import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import './MainLayout.css';

const MainLayout = () => {
  const { pathname } = useLocation();
  const isExplore = pathname.startsWith('/explore-nature');

  return (
    <div
      className="eco-main-layout"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: isExplore
          ? 'linear-gradient(180deg, #bae6fd 0%, #bbf7d0 52%, #e0f2fe 100%)'
          : undefined,
      }}
    >
      <Navbar />
      <main className="eco-main-content" style={{ position: 'relative', zIndex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
