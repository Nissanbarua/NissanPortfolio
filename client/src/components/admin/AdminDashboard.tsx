import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const sections = [
  { label: 'Introduction', path: '/admin/introduction', icon: '👤', desc: 'Edit your hero section' },
  { label: 'Study', path: '/admin/study', icon: '🎓', desc: 'Manage education entries' },
  { label: 'Experience', path: '/admin/experience', icon: '💼', desc: 'Manage work experience' },
  { label: 'Projects', path: '/admin/projects', icon: '🚀', desc: 'Manage portfolio projects' },
  { label: 'Header', path: '/admin/header', icon: '🔗', desc: 'Edit nav logo & links' },
  { label: 'Footer', path: '/admin/footer', icon: '📄', desc: 'Edit footer content' },
];

const AdminDashboard: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-white/10 bg-black/40 backdrop-blur-sm px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold gradient-text">Admin Dashboard</h1>
        <div className="flex items-center gap-4">
          <Link to="/" target="_blank" className="text-sm text-gray-400 hover:text-white transition-colors">
            View Site ↗
          </Link>
          <button onClick={handleLogout}
                  className="text-sm px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all">
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <p className="text-gray-400 mb-10">Manage all sections of your portfolio from here.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sections.map((s) => (
            <Link key={s.path} to={s.path}
                  className="glass-card glass-card-hover p-6 flex flex-col gap-3 cursor-pointer">
              <span className="text-3xl">{s.icon}</span>
              <h3 className="text-base font-semibold text-white">{s.label}</h3>
              <p className="text-gray-400 text-sm">{s.desc}</p>
              <span className="text-indigo-400 text-sm font-medium mt-auto">Manage →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
