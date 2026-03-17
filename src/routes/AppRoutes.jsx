import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import HowWeWork from '../pages/HowWeWork';
import Gallery from '../pages/Gallery';
import Events from '../pages/Events';
import Volunteer from '../pages/Volunteer';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import ProtectedRoute from './ProtectedRoute';
import ImageManager from '../pages/ImageManager';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/how-we-work" element={<HowWeWork />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/events" element={<Events />} />
      <Route path="/volunteer" element={<Volunteer />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path='/images' element={<ImageManager/>}/>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function NotFound() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px', paddingTop: '120px' }}>
      <div>
        <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🕊️</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '4rem', color: 'var(--green-dark)', marginBottom: '8px' }}>404</h1>
        <p style={{ color: 'var(--gray-500)', fontSize: '1.1rem', marginBottom: '28px' }}>The page you're looking for doesn't exist.</p>
        <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #1a7a46, #0d4f2e)', color: 'white', padding: '13px 28px', borderRadius: '10px', fontWeight: 700, textDecoration: 'none', fontFamily: 'var(--font-body)', fontSize: '0.95rem' }}>
          ← Back to Home
        </a>
      </div>
    </div>
  );
}
