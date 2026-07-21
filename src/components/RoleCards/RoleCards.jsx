import React from 'react';
import {
  Video,
  Scissors,
  Smartphone,
  Camera,
  Palette,
  PenTool,
  Mic,
  CirclePlay,
} from 'lucide-react';

const roles = [
  {
    title: 'Videographers',
    icon: <Video size={22} />,
    colorClass: 'role-card-icon--cyan',
    description:
      'Shoot branded content, product videos, and event coverage for growing companies.',
    pay: '\u20B92,000 \u2013 \u20B93,000 / video',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Video Editors',
    icon: <Scissors size={22} />,
    colorClass: 'role-card-icon--purple',
    description:
      'Transform raw footage into scroll-stopping content for social media and ads.',
    pay: '\u20B94,000 \u2013 \u20B95,000 / video',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Influencers',
    icon: <Smartphone size={22} />,
    colorClass: 'role-card-icon--green',
    description:
      'Monetize your audience with sponsored posts, ambassadorships, and branded campaigns.',
    pay: '\u20B92,000 \u2013 \u20B93,000 / video',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Cameramen',
    icon: <Camera size={22} />,
    colorClass: 'role-card-icon--pink',
    description:
      'Join production teams for live events, commercial shoots, and documentary projects.',
    pay: '\u20B95,000 \u2013 \u20B96,000 / video',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Thumbnail Designers',
    icon: <Palette size={22} />,
    colorClass: 'role-card-icon--cyan',
    description:
      'Design eye-catching thumbnails and graphics that boost click-through rates.',
    pay: '\u20B92,000 \u2013 \u20B93,000 / project',
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Scriptwriters',
    icon: <PenTool size={22} />,
    colorClass: 'role-card-icon--purple',
    description:
      'Craft compelling scripts for YouTube videos, ads, and branded storytelling.',
    pay: '\u20B93,000 \u2013 \u20B94,000 / script',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Voiceover Artists',
    icon: <Mic size={22} />,
    colorClass: 'role-card-icon--green',
    description:
      'Lend your voice to explainers, podcasts, audiobooks, and corporate narration.',
    pay: '\u20B93,000 \u2013 \u20B94,000 / project',
    image:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'YouTubers',
    icon: <CirclePlay size={22} />,
    colorClass: 'role-card-icon--pink',
    description:
      'Partner with brands for integrations, dedicated videos, and revenue-share deals.',
    pay: '\u20B94,000 \u2013 \u20B95,000 / video',
    image:
      'https://images.unsplash.com/photo-1616587226960-4a03badbe8bf?auto=format&fit=crop&w=600&q=80',
  },
];

const RoleCards = () => {
  return (
    <section className="roles-section section-padding" id="roles">
      <div className="container">
        <div className="section-header reveal">
          <h2>
            Who We <span className="text-cyan">Empower</span>
          </h2>
          <p>
            Eight distinct creator verticals, one premium platform. Find your category and start earning.
          </p>
        </div>

        <div className="roles-grid stagger-children">
          {roles.map((role, i) => (
            <div className="role-card glass-panel reveal" key={i}>
              <div className="role-card-image">
                <img src={role.image} alt={role.title} loading="lazy" />
              </div>
              <div className={`role-card-icon ${role.colorClass}`}>{role.icon}</div>
              <h3>{role.title}</h3>
              <p>{role.description}</p>
              <div className="role-card-pay">
                <div>
                  <div className="pay-label">Est. Pay</div>
                  <div className="pay-value">{role.pay}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoleCards;
