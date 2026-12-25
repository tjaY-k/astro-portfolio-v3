import aboutImage from '@/assets/about-image.webp';
import profileImage from '@/assets/K-profile.webp';

export interface SocialData {
  name: string;
  url: string;
  icon: string;
  ariaLabel: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  tagline: string;
  specialisms: string;
  authorDescription: string;
  avatar: ImageMetadata;
  profileImage: ImageMetadata;
  url: string;
  location: string;
  email: string;
  phone: string;
}

export const siteConfig: SiteConfig = {
  name: 'Konstantin Laptev',
  title: 'Video Technical Manager & Senior disguise Operator',
  url: 'https://konstantinlaptev.pro',
  description:
    'Video Technical Manager and disguise Certified Operator based in Dubai. Projection mapping, media servers and control rooms for Formula 1, the UN Water Conference, Noor Riyadh and MDLBEAST Soundstorm.',
  tagline: 'Video Technical Manager & Senior disguise Operator',
  specialisms: 'Media Server Programming · Projection Mapping · Site-Wide Video Systems',
  authorDescription:
    "I design and run video systems for large live events: projection mapping, media servers, control rooms and site-wide signal distribution. Recent work includes the Master Control Room for the 2026 UN Water Conference, four Formula 1 Grands Prix in Jeddah and a three-record projection on One Za’abeel. Nineteen years in the industry, the first eleven in broadcast.",
  avatar: aboutImage,
  profileImage: profileImage,
  location: 'Dubai, UAE',
  email: 'kslaptev@gmail.com',
  phone: '+971 58 571 6150',
};
