import { AuthProvider } from './context/AuthContext';
import { HabitsProvider } from './context/HabitsContext';
import ScrollToTop from './components/common/ScrollToTop';
import NatureMotion from './components/nature/NatureMotion';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <AuthProvider>
      <HabitsProvider>
        <ScrollToTop />
        <NatureMotion />
        <AppRoutes />
      </HabitsProvider>
    </AuthProvider>
  );
}

export default App;
