import React, { useEffect, useRef, useState } from 'react';
import { getStudies } from '../../services/api';
import type { Study as StudyType } from '../../types';

const Study: React.FC = () => {
  const [studies, setStudies] = useState<StudyType[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    getStudies().then(res => setStudies(res.data.data)).catch(() => {});
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="study" ref={ref}
      className={`py-24 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4 text-center">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400">Education</span>
        </h2>
        <p className="text-gray-400 text-center mb-14 max-w-xl mx-auto">My academic journey and qualifications</p>

        <div className="relative ml-4 md:ml-8">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 to-transparent" />

          <div className="flex flex-col gap-10">
            {studies.map((study, i) => (
              <div key={study._id} className="relative pl-8 md:pl-12"
                   style={{ animationDelay: `${i * 100}ms` }}>
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-indigo-500 border-2 border-background -translate-x-1.5 shadow-lg shadow-indigo-500/50" />

                <div className="glass-card glass-card-hover p-6">
                  <div className="flex items-start gap-4">
                    {study.logoUrl && (
                      <img src={study.logoUrl} alt={study.institution}
                           className="w-12 h-12 rounded-xl object-contain bg-white/5 p-2 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{study.institution}</h3>
                          <p className="text-indigo-400 text-sm font-medium">{study.degree} · {study.fieldOfStudy}</p>
                        </div>
                        <span className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                          {study.startYear} – {study.endYear}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm mt-3 leading-relaxed">{study.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {studies.length === 0 && (
              <p className="text-gray-500 text-sm pl-8">No education entries yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Study;
