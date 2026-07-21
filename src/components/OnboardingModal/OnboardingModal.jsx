import React, { useState, useEffect } from 'react';
import { Rocket, Clapperboard, Building2, Sparkles } from 'lucide-react';

const ONBOARDING_KEY = 'connectcreators_onboarding_seen';

const steps = [
  {
    icon: <Rocket size={48} className="text-cyan" />,
    title: 'Welcome to Medi-8R',
    description:
      'The premium platform that bridges the gap between talented creators and ambitious brands. Your next opportunity is one connection away.',
  },
  {
    icon: <Clapperboard size={48} className="text-purple" />,
    title: 'For Creators',
    description:
      'Videographers, editors, influencers, and more \u2014 secure contracts with vetted brands, get paid per project, and grow your career without the hassle of cold outreach.',
  },
  {
    icon: <Building2 size={48} className="text-green" />,
    title: 'For Brands',
    description:
      'Find pre-vetted, top-tier creative talent instantly. Browse portfolios, send offers, and launch campaigns faster than ever before.',
  },
  {
    icon: <Sparkles size={48} className="text-cyan" />,
    title: 'You\'re All Set',
    description:
      'Explore the platform, discover opportunities, and start building connections that matter. The creator economy awaits.',
  },
];

const OnboardingModal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const seen = localStorage.getItem(ONBOARDING_KEY);
    if (!seen) {
      setIsVisible(true);
    }
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleClose();
    }
  };

  const handleClose = () => {
    localStorage.setItem(ONBOARDING_KEY, 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  const step = steps[currentStep];
  const isLast = currentStep === steps.length - 1;

  return (
    <div className="onboarding-overlay" onClick={handleClose}>
      <div className="onboarding-modal" onClick={(e) => e.stopPropagation()}>
        <div className="onboarding-step">
          <div className="onboarding-icon">{step.icon}</div>
          <h2>{step.title}</h2>
          <p>{step.description}</p>

          <div className="onboarding-dots">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`onboarding-dot ${i === currentStep ? 'active' : ''}`}
              />
            ))}
          </div>

          <div className="onboarding-actions">
            {!isLast && (
              <button className="onboarding-skip" onClick={handleClose}>
                Skip
              </button>
            )}
            <button className="btn-skew btn-skew--cyan" onClick={handleNext}>
              <span>{isLast ? 'Enter Platform' : 'Next'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
