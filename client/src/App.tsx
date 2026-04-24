import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Public Sections
import Introduction from './components/sections/Introduction';
import Study from './components/sections/Study';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';

// Admin
import PrivateRoute from './components/admin/PrivateRoute';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminIntroduction from './components/admin/AdminIntroduction';
import AdminStudy from './components/admin/AdminStudy';
import AdminExperience from './components/admin/AdminExperience';
import AdminProjects from './components/admin/AdminProjects';
import AdminHeader from './components/admin/AdminHeader';
import AdminFooter from './components/admin/AdminFooter';

// Public Portfolio Page
const PortfolioPage: React.FC = () => (
  <div className="bg-background min-h-screen">
    <Header />
    <main>
      <Introduction />
      <Study />
      <Experience />
      <Projects />
    </main>
    <Footer />
  </div>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<PortfolioPage />} />

          {/* Admin login (public) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin protected routes */}
          <Route path="/admin" element={<PrivateRoute />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="introduction" element={<AdminIntroduction />} />
            <Route path="study" element={<AdminStudy />} />
            <Route path="experience" element={<AdminExperience />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="header" element={<AdminHeader />} />
            <Route path="footer" element={<AdminFooter />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
