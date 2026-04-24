import React, { useEffect, useRef, useState } from 'react';
import { getExperiences } from '../../services/api';
import type { Experience as ExperienceType } from '../../types';

const formatDate = (d: string | null) => {
  if (!d) return 'Present';
  const date = new Date(d);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const Experience: React.FC = () => {
  const [experiences, setExperiences] = useState<ExperienceType[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    getExperiences().then(res => setExperiences(res.data.data)).catch(() => {});
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={ref}
      className={`py-24 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4 text-center">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400">Experience</span>
        </h2>
        <p className="text-gray-400 text-center mb-14 max-w-xl mx-auto">My professional journey</p>

        <div className="relative ml-4 md:ml-8">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 to-transparent" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp) => (
              <div key={exp._id} className="relative pl-8 md:pl-12">
                <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-background -translate-x-1.5 shadow-lg shadow-blue-500/50" />
                <div className="glass-card glass-card-hover p-6">
                  <div className="flex items-start gap-4">
                    {exp.logoUrl && (
                      <img src={exp.logoUrl} alt={exp.company}
                           className="w-12 h-12 rounded-xl object-contain bg-white/5 p-2 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                          <p className="text-blue-400 text-sm font-medium">{exp.company}</p>
                        </div>
                        <span className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                          {formatDate(exp.startDate)} – {formatDate(exp.endDate)}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm mt-3 leading-relaxed">{exp.description}</p>
                      {exp.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {exp.technologies.map(tech => (
                            <span key={tech} className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {experiences.length === 0 && (
              <p className="text-gray-500 text-sm pl-8">No experience entries yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
