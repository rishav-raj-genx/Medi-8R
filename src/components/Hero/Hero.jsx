import React, { useState, useEffect } from 'react';
import useCounter from '../../hooks/useCounter';
import { Zap } from 'lucide-react';
import VerificationBadge from '../VerificationBadge/VerificationBadge';

const StatCard = ({ end, label, colorClass }) => {
  const [count, ref] = useCounter(end, 2200);
  return (
    <div className="stats-card glass-panel reveal" ref={ref}>
      <div className={`stats-card-number ${colorClass}`}>{count.toLocaleString()}</div>
      <div className="stats-card-label">{label}</div>
    </div>
  );
};

const Hero = () => {
  const [increments, setIncrements] = useState([0, 0, 0, 0, 0, 0, 0, 0]);
  const totalIncs = increments.reduce((a, b) => a + b, 0);
  const [totalCount, totalRef] = useCounter(47509 + totalIncs, 2800);

  useEffect(() => {
    // Increase count by 5 every 2 hours, randomly distributed among the 8 categories
    const timer = setInterval(() => {
      setIncrements((prev) => {
        let newIncs = [...prev];
        for (let i = 0; i < 5; i++) {
          newIncs[Math.floor(Math.random() * 8)]++;
        }
        return newIncs;
      });
    }, 7200000); // 2 hours in ms

    return () => clearInterval(timer);
  }, []);

  const handleScrollToContact = (role) => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('setContactRole', { detail: role }));
    } else {
      window.location.href = `${import.meta.env.BASE_URL}#contact`;
    }
  };

  return (
    <>
      <header className="hero" id="hero">
        {/* Ambient glow blobs */}
        <div className="hero-glow hero-glow--cyan" />
        <div className="hero-glow hero-glow--purple" />
        <div className="hero-glow hero-glow--green" />

        {/* Floating images */}
        <div className="hero-image-float hero-image-float--left">
          <img
            src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=400&q=80"
            alt="Videographer at work"
            loading="lazy"
          />
        </div>
        <div className="hero-image-float hero-image-float--right">
          <img
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=400&q=80"
            alt="Camera equipment"
            loading="lazy"
          />
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <Zap size={14} />
            Platform is Live — Join 47,500+ Creators
          </div>

          <h1 className="hero-title">
            <span className="text-gradient-cyan-purple">Your Craft.</span> Our Connections.
          </h1>

          <p className="hero-subtitle">
            Whether you&apos;re a creator, editor, or behind the scenes, we bridge the gap between
            elite talent and premium brands that pay well.
          </p>

          <div className="hero-actions">
            <button className="btn-skew btn-skew--cyan" onClick={() => handleScrollToContact('videographer')}>
              <span>I&apos;m a Creator</span>
            </button>
            <button className="btn-skew btn-skew--purple" onClick={() => handleScrollToContact('brand')}>
              <span>I&apos;m a Brand</span>
            </button>
          </div>

          <VerificationBadge />
        </div>
      </header>

      {/* Stats Section */}
      <section className="stats-section" id="stats">
        <div className="container">
          <div className="stats-main reveal" ref={totalRef}>
            <div className="stats-main-number">{totalCount.toLocaleString()}+</div>
            <div className="stats-main-label">Creators Connected to Brands</div>
          </div>

          <div className="stats-grid stagger-children">
            <StatCard end={9250 + increments[0]} label="Influencers" colorClass="text-purple" />
            <StatCard end={8740 + increments[1]} label="Video Editors" colorClass="text-green" />
            <StatCard end={8120 + increments[2]} label="Videographers" colorClass="text-cyan" />
            <StatCard end={7500 + increments[3]} label="YouTubers" colorClass="text-pink" />
            <StatCard end={4320 + increments[4]} label="Cameramen" colorClass="text-cyan" />
            <StatCard end={4110 + increments[5]} label="Graphic Designers" colorClass="text-purple" />
            <StatCard end={3210 + increments[6]} label="Scriptwriters" colorClass="text-green" />
            <StatCard end={2259 + increments[7]} label="Voiceover Artists" colorClass="text-pink" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
