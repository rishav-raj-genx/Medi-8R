import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Video,
  Scissors,
  Smartphone,
  Camera,
  Palette,
  PenTool,
  Mic,
  CirclePlay,
  Link2,
  IndianRupee,
  Building2,
  Briefcase,
  Users,
  X,
} from 'lucide-react';

const creatorCategories = [
  { value: 'videographer', label: 'Videographer', icon: <Video size={16} /> },
  { value: 'editor', label: 'Video Editor', icon: <Scissors size={16} /> },
  { value: 'influencer', label: 'Influencer', icon: <Smartphone size={16} /> },
  { value: 'cameraman', label: 'Cameraman', icon: <Camera size={16} /> },
  { value: 'designer', label: 'Thumbnail / Graphic Designer', icon: <Palette size={16} /> },
  { value: 'scriptwriter', label: 'Scriptwriter', icon: <PenTool size={16} /> },
  { value: 'voiceover', label: 'Voiceover Artist', icon: <Mic size={16} /> },
  { value: 'youtuber', label: 'YouTuber', icon: <CirclePlay size={16} /> },
];

const DetailsModal = () => {
  const { user, detailsComplete, completeDetails } = useAuth();
  const [formData, setFormData] = useState({
    // Creator fields
    category: '',
    portfolio: '',
    expectedPay: '',
    // Brand fields
    companyName: '',
    industry: '',
    hiringNeeds: '',
  });

  if (!user || detailsComplete) return null;

  const isCreator = user.role === 'creator';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    completeDetails(formData);
  };

  return (
    <div className="details-overlay">
      <div className="details-modal glass-panel">
        <div className="details-modal-glow" />

        <div className="details-header">
          <h2>
            {isCreator ? 'Complete Your Creator Profile' : 'Tell Us About Your Brand'}
          </h2>
          <p>
            {isCreator
              ? 'Help brands find you by sharing your specialization and portfolio.'
              : 'Help us match you with the right creative talent.'}
          </p>
        </div>

        <form className="details-form" onSubmit={handleSubmit}>
          {isCreator ? (
            <>
              <div className="form-group">
                <label>
                  <Users size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Creator Category
                </label>
                <div className="details-category-grid">
                  {creatorCategories.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      className={`details-cat-btn ${formData.category === cat.value ? 'details-cat-btn--active' : ''}`}
                      onClick={() => setFormData((prev) => ({ ...prev, category: cat.value }))}
                    >
                      {cat.icon}
                      <span>{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="details-portfolio">
                  <Link2 size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Portfolio Links
                </label>
                <textarea
                  id="details-portfolio"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleChange}
                  placeholder="Paste your portfolio URL, YouTube channel, Instagram, or Behance links..."
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="details-pay">
                  <IndianRupee size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Expected Pay per Project
                </label>
                <input
                  id="details-pay"
                  type="text"
                  name="expectedPay"
                  value={formData.expectedPay}
                  onChange={handleChange}
                  placeholder="e.g., 3000 - 5000"
                  required
                />
              </div>
            </>
          ) : (
            <>
              <div className="form-group">
                <label htmlFor="details-company">
                  <Building2 size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Company Name
                </label>
                <input
                  id="details-company"
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Your company or brand name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="details-industry">
                  <Briefcase size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Industry
                </label>
                <select
                  id="details-industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your industry</option>
                  <option value="tech">Technology</option>
                  <option value="fashion">Fashion & Apparel</option>
                  <option value="food">Food & Beverage</option>
                  <option value="beauty">Beauty & Wellness</option>
                  <option value="fitness">Fitness & Sports</option>
                  <option value="education">Education</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="details-hiring">
                  <Users size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  What kind of creators do you need?
                </label>
                <textarea
                  id="details-hiring"
                  name="hiringNeeds"
                  value={formData.hiringNeeds}
                  onChange={handleChange}
                  placeholder="Describe the type of creators you're looking for and the project scope..."
                  rows="3"
                  required
                />
              </div>
            </>
          )}

          <button type="submit" className="btn-skew btn-skew--cyan auth-submit-btn">
            <span>Save & Continue</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default DetailsModal;
