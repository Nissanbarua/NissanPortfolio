import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getIntroduction, updateIntroduction } from '../../services/api';
import type { Introduction, SocialLink } from '../../types';

const AdminIntroduction: React.FC = () => {
  const [form, setForm] = useState<Introduction>({ name:'',tagline:'',bio:'',avatarUrl:'',socialLinks:[],resumeUrl:'' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    getIntroduction().then(res => { if (res.data.data) setForm(res.data.data); }).catch(() => {});
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSocialChange = (idx: number, field: keyof SocialLink, value: string) => {
    const links = [...form.socialLinks];
    links[idx] = { ...links[idx], [field]: value };
    setForm(prev => ({ ...prev, socialLinks: links }));
  };

  const addSocialLink = () => setForm(prev => ({ ...prev, socialLinks: [...prev.socialLinks, { platform: '', url: '' }] }));
  const removeSocialLink = (idx: number) => setForm(prev => ({ ...prev, socialLinks: prev.socialLinks.filter((_, i) => i !== idx) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setMsg('');
    try {
      await updateIntroduction(form);
      setMsg('Saved successfully!');
    } catch { setMsg('Error saving.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">← Back</Link>
          <h1 className="text-2xl font-bold gradient-text">Introduction</h1>
        </div>
        <form onSubmit={handleSubmit} className="glass-card p-6 flex flex-col gap-5">
          {[['name','Name','text'],['tagline','Tagline','text'],['avatarUrl','Avatar URL','text'],['resumeUrl','Resume URL','text']].map(([name,label,type]) => (
            <div key={name}>
              <label className="text-sm text-gray-400 mb-1.5 block">{label}</label>
              <input name={name} type={type} value={(form as any)[name]} onChange={handleChange}
                     className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
            </div>
          ))}
          <div>
            <label className="text-sm text-gray-400 mb-1.5 block">Bio</label>
            <textarea name="bio" rows={4} value={form.bio} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all resize-none" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-gray-400">Social Links</label>
              <button type="button" onClick={addSocialLink}
                      className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">+ Add</button>
            </div>
            {form.socialLinks.map((link, i) => (
              <div key={i} className="flex gap-3 mb-2">
                <input placeholder="Platform" value={link.platform} onChange={e => handleSocialChange(i, 'platform', e.target.value)}
                       className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
                <input placeholder="URL" value={link.url} onChange={e => handleSocialChange(i, 'url', e.target.value)}
                       className="flex-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all w-full" />
                <button type="button" onClick={() => removeSocialLink(i)} className="text-red-400 hover:text-red-300 px-2 transition-colors">×</button>
              </div>
            ))}
          </div>

          {msg && <p className={`text-sm ${msg.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>{msg}</p>}
          <button type="submit" disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-medium transition-all disabled:opacity-50">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminIntroduction;
