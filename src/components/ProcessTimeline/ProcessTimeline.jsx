import React from 'react';

const steps = [
  {
    badge: 'Step 1',
    title: 'Apply & Create Your Profile',
    description:
      'Sign up in under two minutes. Upload your portfolio, set your rates, and define the kind of work you want.',
  },
  {
    badge: 'Step 2',
    title: 'Get Matched with Brands',
    description:
      'Our algorithm pairs you with brands based on your niche, style, and availability. No cold DMs required.',
  },
  {
    badge: 'Step 3',
    title: 'Sign the Contract',
    description:
      'Review the scope, deliverables, and payment terms. Sign digitally and lock in the deal — protected by our platform.',
  },
  {
    badge: 'Step 4',
    title: 'Deliver Your Work',
    description:
      'Create, submit, and collaborate with the brand directly through our secure workspace. Revisions are tracked.',
  },
  {
    badge: 'Step 5',
    title: 'Get Paid — On Time',
    description:
      'Funds are held in escrow and released upon delivery. Fast, secure, no chasing invoices.',
  },
];

const ProcessTimeline = () => {
  return (
    <section className="timeline-section section-padding" id="process">
      <div className="container">
        <div className="section-header reveal">
          <h2>
            How It <span className="text-purple">Works</span>
          </h2>
          <p>From signup to payday — five simple steps.</p>
        </div>

        <div className="timeline">
          {steps.map((step, i) => (
            <div className="timeline-step reveal" key={i}>
              <div className="timeline-dot">
                <div className="timeline-dot-inner" />
              </div>
              <div className="timeline-card glass-panel">
                <div className="timeline-step-badge">{step.badge}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
