import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getHeader, updateHeader } from '../../services/api';
import type { Header, NavLink } from '../../types';

const AdminHeader: React.FC = () => {
  const [form, setForm] = useState<Header>({ logoText: '', navLinks: [] });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getHeader().then(res => { if (res.data.data) setForm(res.data.data); }).catch(() => {});
  }, []);

  const handleNavChange = (idx: number, field: keyof NavLink, value: string) => {
    const links = [...form.navLinks];
    links[idx] = { ...links[idx], [field]: value };
    setForm(p => ({ ...p, navLinks: links }));
  };

  const addNavLink = () => setForm(p => ({ ...p, navLinks: [...p.navLinks, { label: '', href: '' }] }));
  const removeNavLink = (idx: number) => setForm(p => ({ ...p, navLinks: p.navLinks.filter((_, i) => i !== idx) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setMsg('');
    try {
      await updateHeader(form);
      setMsg('Header saved successfully!');
    } catch { setMsg('Error saving.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">← Back</Link>
          <h1 className="text-2xl font-bold gradient-text">Header Settings</h1>
        </div>
        <form onSubmit={handleSubmit} className="glass-card p-6 flex flex-col gap-6">
          <div>
            <label className="text-sm text-gray-400 mb-1.5 block">Logo Text</label>
            <input value={form.logoText} onChange={e => setForm(p => ({ ...p, logoText: e.target.value }))}
                   className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-gray-400">Navigation Links</label>
              <button type="button" onClick={addNavLink} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">+ Add Link</button>
            </div>
            <div className="flex flex-col gap-2">
              {form.navLinks.map((link, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <input placeholder="Label" value={link.label} onChange={e => handleNavChange(i, 'label', e.target.value)}
                         className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
                  <input placeholder="Href (e.g. #projects)" value={link.href} onChange={e => handleNavChange(i, 'href', e.target.value)}
                         className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
                  <button type="button" onClick={() => removeNavLink(i)} className="text-red-400 hover:text-red-300 transition-colors px-2 text-lg leading-none">×</button>
                </div>
              ))}
              {form.navLinks.length === 0 && (
                <p className="text-gray-600 text-sm">No nav links yet. Click "+ Add Link".</p>
              )}
            </div>
          </div>

          {msg && <p className={`text-sm ${msg.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>{msg}</p>}
          <button type="submit" disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-medium transition-all disabled:opacity-50">
            {loading ? 'Saving...' : 'Save Header'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminHeader;
