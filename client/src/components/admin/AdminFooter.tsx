import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFooter, updateFooter } from '../../services/api';
import type { Footer, SocialLink } from '../../types';

const AdminFooter: React.FC = () => {
  const [form, setForm] = useState<Footer>({ copyrightText: '', socialLinks: [] });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getFooter().then(res => { if (res.data.data) setForm(res.data.data); }).catch(() => {});
  }, []);

  const handleSocialChange = (idx: number, field: keyof SocialLink, value: string) => {
    const links = [...form.socialLinks];
    links[idx] = { ...links[idx], [field]: value };
    setForm(p => ({ ...p, socialLinks: links }));
  };

  const addSocialLink = () => setForm(p => ({ ...p, socialLinks: [...p.socialLinks, { platform: '', url: '' }] }));
  const removeSocialLink = (idx: number) => setForm(p => ({ ...p, socialLinks: p.socialLinks.filter((_, i) => i !== idx) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setMsg('');
    try {
      await updateFooter(form);
      setMsg('Footer saved successfully!');
    } catch { setMsg('Error saving.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">← Back</Link>
          <h1 className="text-2xl font-bold gradient-text">Footer Settings</h1>
        </div>
        <form onSubmit={handleSubmit} className="glass-card p-6 flex flex-col gap-6">
          <div>
            <label className="text-sm text-gray-400 mb-1.5 block">Copyright Text</label>
            <input value={form.copyrightText} onChange={e => setForm(p => ({ ...p, copyrightText: e.target.value }))}
                   placeholder="© 2024 Your Name. All rights reserved."
                   className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-gray-400">Social Links</label>
              <button type="button" onClick={addSocialLink} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">+ Add Link</button>
            </div>
            <div className="flex flex-col gap-2">
              {form.socialLinks.map((link, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <input placeholder="Platform (github, linkedin...)" value={link.platform} onChange={e => handleSocialChange(i, 'platform', e.target.value)}
                         className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
                  <input placeholder="URL" value={link.url} onChange={e => handleSocialChange(i, 'url', e.target.value)}
                         className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
                  <button type="button" onClick={() => removeSocialLink(i)} className="text-red-400 hover:text-red-300 transition-colors px-2 text-lg leading-none">×</button>
                </div>
              ))}
              {form.socialLinks.length === 0 && (
                <p className="text-gray-600 text-sm">No social links yet. Click "+ Add Link".</p>
              )}
            </div>
          </div>

          {msg && <p className={`text-sm ${msg.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>{msg}</p>}
          <button type="submit" disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-medium transition-all disabled:opacity-50">
            {loading ? 'Saving...' : 'Save Footer'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminFooter;
