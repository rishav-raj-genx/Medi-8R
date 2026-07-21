import React from 'react';
import { Phone, Mail, Heart } from 'lucide-react';
import VerificationBadge from '../VerificationBadge/VerificationBadge';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>
              Medi-<span className="text-cyan logo-anim">8R</span>
            </h3>
            <p>
              The premium network bridging elite creators with ambitious brands.
              Built for the modern creator economy.
            </p>
            <div className="footer-contact-item">
              <Phone size={14} />
              +91 98765 43210
            </div>
            <div className="footer-contact-item">
              <Mail size={14} />
              hello@connectcreators.in
            </div>
            <div style={{ marginTop: '0.5rem' }}>
              <VerificationBadge />
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><a href="#roles">Videographers</a></li>
              <li><a href="#roles">Video Editors</a></li>
              <li><a href="#roles">Influencers</a></li>
              <li><a href="#roles">Cameramen</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>More Roles</h4>
            <ul>
              <li><a href="#roles">Thumbnail Designers</a></li>
              <li><a href="#roles">Scriptwriters</a></li>
              <li><a href="#roles">Voiceover Artists</a></li>
              <li><a href="#roles">YouTubers</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Top Creators</h4>
            <ul>
              <li><a href="#creator/aarav">Aarav Desai &mdash; Videographer</a></li>
              <li><a href="#creator/priya">Priya Sharma &mdash; Lead Editor</a></li>
              <li><a href="#creator/rohan">Rohan Gupta &mdash; Influencer</a></li>
              <li><a href="#creator/ananya">Ananya Singh &mdash; Cameraman</a></li>
              <li><a href="#creator/vikram">Vikram Patel &mdash; YouTuber</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            <Heart size={12} style={{ verticalAlign: 'middle', marginRight: '4px', color: 'var(--accent-pink)' }} />
            {new Date().getFullYear()} Medi-8R. All rights reserved. Built for the creator economy.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
