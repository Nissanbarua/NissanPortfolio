import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects, createProject, updateProject, deleteProject } from '../../services/api';
import type { Project } from '../../types';

const emptyProject = (): Omit<Project,'_id'> => ({ title:'',description:'',techStack:[],liveUrl:'',githubUrl:'',thumbnailUrl:'',featured:false });

const AdminProjects: React.FC = () => {
  const [items, setItems] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Omit<Project,'_id'>>(emptyProject());
  const [techInput, setTechInput] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => getProjects().then(r => setItems(r.data.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm(p => ({ ...p, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }));
  };

  const handleEdit = (item: Project) => {
    setEditing(item); setCreating(false);
    setForm({ title:item.title,description:item.description,techStack:item.techStack,liveUrl:item.liveUrl,githubUrl:item.githubUrl,thumbnailUrl:item.thumbnailUrl,featured:item.featured });
    setTechInput(item.techStack.join(', '));
  };

  const handleNew = () => { setCreating(true); setEditing(null); setForm(emptyProject()); setTechInput(''); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    const payload = { ...form, techStack: techInput.split(',').map(t => t.trim()).filter(Boolean) };
    try {
      if (editing) { await updateProject(editing._id!, payload); setMsg('Updated!'); }
      else { await createProject(payload); setMsg('Created!'); }
      setEditing(null); setCreating(false); load();
    } catch { setMsg('Error saving.'); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await deleteProject(id); load();
  };

  const textFields: [string, string][] = [['title','Title'],['liveUrl','Live URL'],['githubUrl','GitHub URL'],['thumbnailUrl','Thumbnail URL']];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">← Back</Link>
            <h1 className="text-2xl font-bold gradient-text">Projects</h1>
          </div>
          <button onClick={handleNew} className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-medium hover:opacity-90 transition-all">+ Add Project</button>
        </div>

        {(creating || editing) && (
          <form onSubmit={handleSubmit} className="glass-card p-6 mb-6 flex flex-col gap-4">
            <h2 className="text-base font-semibold text-white">{editing ? 'Edit' : 'New'} Project</h2>
            {textFields.map(([name, label]) => (
              <div key={name}>
                <label className="text-sm text-gray-400 mb-1.5 block">{label}</label>
                <input name={name} value={(form as any)[name]} onChange={handleChange}
                       className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
              </div>
            ))}
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Description</label>
              <textarea name="description" rows={3} value={form.description} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all resize-none" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Tech Stack (comma-separated)</label>
              <input value={techInput} onChange={e => setTechInput(e.target.value)}
                     className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="w-4 h-4 rounded accent-indigo-500" />
              <span className="text-sm text-gray-300">Mark as Featured</span>
            </label>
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
              <div className="flex items-center gap-3">
                {item.thumbnailUrl && <img src={item.thumbnailUrl} alt={item.title} className="w-12 h-10 rounded-lg object-cover" />}
                <div>
                  <p className="font-medium text-white flex items-center gap-2">
                    {item.title}
                    {item.featured && <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400">Featured</span>}
                  </p>
                  <p className="text-sm text-gray-400">{item.techStack.slice(0,3).join(', ')}{item.techStack.length > 3 ? '...' : ''}</p>
                </div>
              </div>
              <div className="flex gap-3 shrink-0">
                <button onClick={() => handleEdit(item)} className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">Edit</button>
                <button onClick={() => handleDelete(item._id!)} className="text-sm text-red-400 hover:text-red-300 transition-colors">Delete</button>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-gray-500 text-sm text-center py-8">No projects yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminProjects;
