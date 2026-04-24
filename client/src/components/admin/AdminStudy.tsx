import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStudies, createStudy, updateStudy, deleteStudy } from '../../services/api';
import type { Study } from '../../types';

const emptyStudy = (): Omit<Study,'_id'> => ({ institution:'',degree:'',fieldOfStudy:'',startYear:new Date().getFullYear(),endYear:new Date().getFullYear(),description:'',logoUrl:'' });

const AdminStudy: React.FC = () => {
  const [studies, setStudies] = useState<Study[]>([]);
  const [editing, setEditing] = useState<Study | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Omit<Study,'_id'>>(emptyStudy());
  const [msg, setMsg] = useState('');

  const load = () => getStudies().then(r => setStudies(r.data.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value }));
  };

  const handleEdit = (s: Study) => { setEditing(s); setCreating(false); setForm({ institution:s.institution,degree:s.degree,fieldOfStudy:s.fieldOfStudy,startYear:s.startYear,endYear:s.endYear,description:s.description,logoUrl:s.logoUrl }); };
  const handleNew = () => { setCreating(true); setEditing(null); setForm(emptyStudy()); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    try {
      if (editing) { await updateStudy(editing._id!, form); setMsg('Updated!'); }
      else { await createStudy(form); setMsg('Created!'); }
      setEditing(null); setCreating(false); load();
    } catch { setMsg('Error saving.'); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this entry?')) return;
    await deleteStudy(id); load();
  };

  const fields: [keyof Omit<Study,'_id'>, string, string][] = [
    ['institution','Institution','text'],['degree','Degree','text'],['fieldOfStudy','Field of Study','text'],
    ['startYear','Start Year','number'],['endYear','End Year','number'],['logoUrl','Logo URL','text'],
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">← Back</Link>
            <h1 className="text-2xl font-bold gradient-text">Education</h1>
          </div>
          <button onClick={handleNew} className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-medium hover:opacity-90 transition-all">
            + Add Entry
          </button>
        </div>

        {(creating || editing) && (
          <form onSubmit={handleSubmit} className="glass-card p-6 mb-6 flex flex-col gap-4">
            <h2 className="text-base font-semibold text-white">{editing ? 'Edit' : 'New'} Entry</h2>
            {fields.map(([name, label, type]) => (
              <div key={String(name)}>
                <label className="text-sm text-gray-400 mb-1.5 block">{label}</label>
                <input name={String(name)} type={type} value={(form as any)[name]} onChange={handleChange}
                       className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
              </div>
            ))}
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Description</label>
              <textarea name="description" rows={3} value={form.description} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all resize-none" />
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
          {studies.map(s => (
            <div key={s._id} className="glass-card p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-white">{s.institution}</p>
                <p className="text-sm text-gray-400">{s.degree} · {s.fieldOfStudy} · {s.startYear}–{s.endYear}</p>
              </div>
              <div className="flex gap-3 shrink-0">
                <button onClick={() => handleEdit(s)} className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">Edit</button>
                <button onClick={() => handleDelete(s._id!)} className="text-sm text-red-400 hover:text-red-300 transition-colors">Delete</button>
              </div>
            </div>
          ))}
          {studies.length === 0 && <p className="text-gray-500 text-sm text-center py-8">No entries yet. Click "+ Add Entry" to get started.</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminStudy;
