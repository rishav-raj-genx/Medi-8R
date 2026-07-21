import React, { useState, useEffect } from 'react';
import { Zap, ShieldCheck, Handshake, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import AlertModal from '../AlertModal/AlertModal';

const ContactForm = () => {
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'brand',
    budget: '',
    message: '',
    portfolio: '',
    resume: '',
    companyWebsite: ''
  });

  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [alertType, setAlertType] = useState('auth'); // 'auth' | 'network' | 'no-account'

  useEffect(() => {
    const handleSetRole = (e) => {
      if (e.detail) {
        setFormData((prev) => ({ ...prev, role: e.detail }));
      }
    };
    window.addEventListener('setContactRole', handleSetRole);
    return () => window.removeEventListener('setContactRole', handleSetRole);
  }, []);

  const isCreator = ['videographer', 'editor', 'influencer', 'cameraman', 'designer', 'scriptwriter', 'voiceover', 'youtuber'].includes(formData.role);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Auth Guard
    if (!user) {
      setAlertType('auth');
      setIsAlertOpen(true);
      return;
    }

    alert('Thanks! Your inquiry has been submitted. We will get back to you within 24 hours.');
    setFormData({ name: '', email: '', role: 'brand', budget: '', message: '', portfolio: '', resume: '', companyWebsite: '' });
  };

  const triggerMockAlert = (type) => {
    setAlertType(type);
    setIsAlertOpen(true);
  };

  const getAlertConfig = () => {
    switch (alertType) {
      case 'auth':
        return {
          title: 'Authentication Required',
          message: 'Please log in or sign up to submit an inquiry to our network.',
          icon: ShieldAlert,
          actions: (
            <>
              <Link to="/login" className="btn-skew btn-skew--outline" style={{ display: 'inline-flex' }}>
                <span>Log In</span>
              </Link>
              <Link to="/signup" className="btn-skew btn-skew--cyan" style={{ display: 'inline-flex' }}>
                <span>Sign Up</span>
              </Link>
            </>
          )
        };
      case 'network':
        return {
          title: 'No Network Connection',
          message: 'You appear to be offline. Please check your internet connection and try again.',
          icon: Zap,
          actions: (
            <button onClick={() => setIsAlertOpen(false)} className="btn-skew btn-skew--purple">
              <span>Dismiss</span>
            </button>
          )
        };
      case 'no-account':
        return {
          title: 'No Account Found',
          message: 'We couldn\'t find an account matching these details. Care to join the network?',
          icon: ShieldCheck,
          actions: (
            <>
              <button onClick={() => setIsAlertOpen(false)} className="btn-skew btn-skew--outline">
                <span>Cancel</span>
              </button>
              <Link to="/signup" className="btn-skew btn-skew--cyan" style={{ display: 'inline-flex' }}>
                <span>Sign Up</span>
              </Link>
            </>
          )
        };
      default:
        return {};
    }
  };

  const alertConfig = getAlertConfig();

  return (
    <>
      <section className="contact-section section-padding" id="contact">
        <div className="container">
          <div className="contact-wrapper glass-panel reveal">
            <div className="contact-info">
              <h2>
                Let&apos;s <span className="text-cyan">Connect</span>
              </h2>
              <p>
                Tell us who you are and what kind of creator or brand you&apos;re looking for.
                We&apos;ll handle the matchmaking.
              </p>

              <div className="contact-perks">
                <div className="contact-perk">
                  <div className="contact-perk-icon">
                    <Zap size={16} />
                  </div>
                  <span>Response within 24 hours</span>
                </div>
                <div className="contact-perk">
                  <div className="contact-perk-icon">
                    <ShieldCheck size={16} />
                  </div>
                  <span>Your data is encrypted & private</span>
                </div>
                <div className="contact-perk">
                  <div className="contact-perk-icon">
                    <Handshake size={16} />
                  </div>
                  <span>No commitment required</span>
                </div>
              </div>
              
              <div style={{ marginTop: '2rem', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button type="button" className="btn-skew btn-skew--outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => triggerMockAlert('network')}>
                  <span>Test Network Alert</span>
                </button>
                <button type="button" className="btn-skew btn-skew--outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => triggerMockAlert('no-account')}>
                  <span>Test No Account Alert</span>
                </button>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Aarav Sharma"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="aarav@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-role">I am a</label>
                  <select
                    id="contact-role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                  >
                    <option value="brand">Brand looking for creators</option>
                    <option value="videographer">Videographer</option>
                    <option value="editor">Video Editor</option>
                    <option value="influencer">Influencer</option>
                    <option value="cameraman">Cameraman</option>
                    <option value="designer">Thumbnail / Graphic Designer</option>
                    <option value="scriptwriter">Scriptwriter</option>
                    <option value="voiceover">Voiceover Artist</option>
                    <option value="youtuber">YouTuber</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-budget">
                    {isCreator ? 'Expected Pay Range (Per Project/Video)' : 'Budget Range'}
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select range</option>
                    <option value="under-5000">Under \u20B95,000</option>
                    <option value="5000-15000">\u20B95,000 \u2013 \u20B915,000</option>
                    <option value="15000-50000">\u20B915,000 \u2013 \u20B950,000</option>
                    <option value="50000+">\u20B950,000+</option>
                  </select>
                </div>
              </div>

              {isCreator ? (
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-portfolio">Portfolio / Best Work Link (URL)</label>
                    <input
                      id="contact-portfolio"
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      placeholder="https://..."
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-resume">Resume / Media Kit Link (URL)</label>
                    <input
                      id="contact-resume"
                      type="url"
                      name="resume"
                      value={formData.resume}
                      onChange={handleChange}
                      placeholder="https://..."
                    />
                  </div>
                </div>
              ) : (
                <div className="form-group">
                  <label htmlFor="contact-companyWebsite">Company Website / Brand Profile Link (URL)</label>
                  <input
                    id="contact-companyWebsite"
                    type="url"
                    name="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                    placeholder="https://..."
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="contact-message">Tell us more</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe what kind of creator or brand you are looking for..."
                  rows="4"
                  required
                />
              </div>

              <button type="submit" className="btn-skew btn-skew--purple">
                <span>Submit Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <AlertModal 
        isOpen={isAlertOpen} 
        onClose={() => setIsAlertOpen(false)} 
        {...alertConfig} 
      />
    </>
  );
};

export default ContactForm;
