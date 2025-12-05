
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import Results from './pages/Results';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import Activities from './pages/Activities';
import HowItWorks from './pages/HowItWorks';
import EventRegistration from './pages/EventRegistration';
import Registration from './pages/Registration';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

// Helper component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/results" element={<Results />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/register" element={<EventRegistration />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
