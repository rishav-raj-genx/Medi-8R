import React from 'react';

const brands = [
  'Lumina Media',
  'Horizon Goods',
  'VibeCraft Studios',
  'Zenith Apparel',
  'EchoTech',
  'Bloom & Co.',
  'Driftwood Roasters',
  'Nova Digital',
];

const Brands = () => {
  return (
    <section className="brands-section" id="brands">
      <p className="brands-label">Trusted by growing brands worldwide</p>
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {/* Render twice for seamless infinite scroll */}
          {[...brands, ...brands].map((name, i) => (
            <div className="marquee-item" key={i}>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
