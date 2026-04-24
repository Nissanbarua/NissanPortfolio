import React, { useEffect, useState } from 'react';
import { getFooter } from '../../services/api';
import type { Footer as FooterType } from '../../types';
import SocialIcon from '../ui/SocialIcon';

const Footer: React.FC = () => {
  const [footer, setFooter] = useState<FooterType | null>(null);

  useEffect(() => {
    getFooter().then(res => setFooter(res.data.data)).catch(() => {});
  }, []);

  const year = new Date().getFullYear();
  const copyrightText = footer?.copyrightText || `© ${year} Portfolio. All rights reserved.`;
  const socialLinks = footer?.socialLinks || [];

  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur-sm py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400 text-sm">{copyrightText}</p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer"
               className="text-gray-400 hover:text-indigo-400 transition-colors duration-200">
              <SocialIcon platform={link.platform} className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
