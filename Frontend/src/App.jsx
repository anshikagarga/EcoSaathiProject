import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { HabitsProvider } from './context/HabitsContext';
import ScrollToTop from './components/common/ScrollToTop';
import NatureMotion from './components/nature/NatureMotion';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <HabitsProvider>
          <ScrollToTop />
          <NatureMotion />
          <AppRoutes />
        </HabitsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
