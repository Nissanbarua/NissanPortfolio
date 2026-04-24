import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getExperiences, createExperience, updateExperience, deleteExperience } from '../../services/api';
import type { Experience } from '../../types';

const emptyExp = (): Omit<Experience,'_id'> => ({ company:'',role:'',startDate:'',endDate:null,description:'',technologies:[],logoUrl:'' });

const AdminExperience: React.FC = () => {
  const [items, setItems] = useState<Experience[]>([]);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Omit<Experience,'_id'>>(emptyExp());
  const [techInput, setTechInput] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => getExperiences().then(r => setItems(r.data.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleEdit = (item: Experience) => {
    setEditing(item); setCreating(false);
    setForm({ company:item.company,role:item.role,startDate:item.startDate?.slice(0,10)||'',endDate:item.endDate?.slice?.(0,10)||null,description:item.description,technologies:item.technologies,logoUrl:item.logoUrl });
    setTechInput(item.technologies.join(', '));
  };

  const handleNew = () => { setCreating(true); setEditing(null); setForm(emptyExp()); setTechInput(''); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    const payload = { ...form, technologies: techInput.split(',').map(t => t.trim()).filter(Boolean) };
    try {
      if (editing) { await updateExperience(editing._id!, payload); setMsg('Updated!'); }
      else { await createExperience(payload); setMsg('Created!'); }
      setEditing(null); setCreating(false); load();
    } catch { setMsg('Error saving.'); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this entry?')) return;
    await deleteExperience(id); load();
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">← Back</Link>
            <h1 className="text-2xl font-bold gradient-text">Experience</h1>
          </div>
          <button onClick={handleNew} className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-medium hover:opacity-90 transition-all">+ Add Entry</button>
        </div>

        {(creating || editing) && (
          <form onSubmit={handleSubmit} className="glass-card p-6 mb-6 flex flex-col gap-4">
            <h2 className="text-base font-semibold text-white">{editing ? 'Edit' : 'New'} Entry</h2>
            {([['company','Company'],['role','Role'],['logoUrl','Logo URL']] as [string,string][]).map(([n,l]) => (
              <div key={n}>
                <label className="text-sm text-gray-400 mb-1.5 block">{l}</label>
                <input name={n} value={(form as any)[n]} onChange={handleChange}
                       className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Start Date</label>
                <input type="date" name="startDate" value={form.startDate} onChange={handleChange}
                       className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">End Date (blank = Present)</label>
                <input type="date" name="endDate" value={form.endDate || ''} onChange={e => setForm(p => ({ ...p, endDate: e.target.value || null }))}
                       className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Description</label>
              <textarea name="description" rows={3} value={form.description} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all resize-none" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Technologies (comma-separated)</label>
              <input value={techInput} onChange={e => setTechInput(e.target.value)}
                     className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
            </div>
            {msg && <p className={`text-sm ${msg.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>{msg}</p>}
            <div className="flex gap-3">
              <button type="submit" className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-medium hover:opacity-90 transition-all">Save</button>
              <button type="button" onClick={() => { setEditing(null); setCreating(false); }}
                      className="px-6 py-2.5 rounded-xl border border-white/10 text-gray-400 text-sm hover:text-white hover:border-white/20 transition-all">Cancel</button>
            </div>
          </form>
        )}

        <div className="flex flex-col gap-3">
          {items.map(item => (
            <div key={item._id} className="glass-card p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-white">{item.role}</p>
                <p className="text-sm text-gray-400">{item.company} · {item.endDate ? 'Past' : 'Current'}</p>
              </div>
              <div className="flex gap-3 shrink-0">
                <button onClick={() => handleEdit(item)} className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">Edit</button>
                <button onClick={() => handleDelete(item._id!)} className="text-sm text-red-400 hover:text-red-300 transition-colors">Delete</button>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-gray-500 text-sm text-center py-8">No entries yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminExperience;
