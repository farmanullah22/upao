import { useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes';
import './assets/styles/global.css';

const noLayout = ['/login', '/register'];

function Layout() {
  const location = useLocation();
  const hideLayout = noLayout.includes(location.pathname);

  return (
    <>
      <Navbar />
      <main>
        <AppRoutes />
      </main>
      {!hideLayout && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Layout />
    </AuthProvider>
  );
}
