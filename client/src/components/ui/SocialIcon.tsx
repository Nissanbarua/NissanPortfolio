import React from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaDribbble,
  FaBehance,
  FaMedium,
  FaTwitch,
  FaDiscord
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

interface SocialIconProps {
  platform: string;
  className?: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ platform, className = 'w-5 h-5' }) => {
  const normalized = platform.toLowerCase().replace(/\s+/g, '');

  switch (normalized) {
    case 'github': return <FaGithub className={className} />;
    case 'linkedin': return <FaLinkedin className={className} />;
    case 'twitter': return <FaTwitter className={className} />;
    case 'x': return <FaXTwitter className={className} />;
    case 'facebook': return <FaFacebook className={className} />;
    case 'instagram': return <FaInstagram className={className} />;
    case 'youtube': return <FaYoutube className={className} />;
    case 'dribbble': return <FaDribbble className={className} />;
    case 'behance': return <FaBehance className={className} />;
    case 'medium': return <FaMedium className={className} />;
    case 'twitch': return <FaTwitch className={className} />;
    case 'discord': return <FaDiscord className={className} />;
    default:
      // Fallback: Show the first two letters of the platform if no icon is found
      return <span className={`text-xs font-bold uppercase ${className}`}>{platform.slice(0, 2)}</span>;
  }
};

export default SocialIcon;
