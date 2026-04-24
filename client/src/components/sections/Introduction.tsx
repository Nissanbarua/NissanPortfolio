import React, { useEffect, useRef, useState } from 'react';
import { getIntroduction } from '../../services/api';
import type { Introduction as IntroductionType } from '../../types';
import SocialIcon from '../ui/SocialIcon';

const Introduction: React.FC = () => {
  const [data, setData] = useState<IntroductionType | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    getIntroduction().then(res => setData(res.data.data)).catch(() => {});
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="introduction" ref={ref}
      className={`min-h-screen flex items-center pt-24 pb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-medium w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for work
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Hi, I'm{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400">
              {data?.name || 'Your Name'}
            </span>
          </h1>
          <p className="text-xl text-gray-300 font-light">{data?.tagline || 'Full Stack Developer'}</p>
          <p className="text-gray-400 leading-relaxed">{data?.bio || ''}</p>
          <div className="flex items-center gap-4 flex-wrap">
            {data?.resumeUrl && (
              <a href={data.resumeUrl} target="_blank" rel="noopener noreferrer"
                 className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-medium transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25">
                Download Resume
              </a>
            )}
            <div className="flex items-center gap-3">
              {data?.socialLinks?.map(link => (
                <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer"
                   className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-indigo-400/50 transition-all duration-200">
                  <SocialIcon platform={link.platform} className="w-5 h-5 flex items-center justify-center" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/30 to-blue-500/30 blur-2xl animate-pulse" />
            {data?.avatarUrl ? (
              <img src={data.avatarUrl} alt={data.name}
                   className="relative w-full h-full rounded-full object-cover border-2 border-indigo-500/20 shadow-2xl shadow-indigo-500/20" />
            ) : (
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-indigo-600/20 to-blue-600/20 border-2 border-indigo-500/20 flex items-center justify-center">
                <span className="text-5xl text-gray-500">👤</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
