import React from 'react';

const base = import.meta.env.BASE_URL;

const partners = [
  { name: 'EM School', logo: 'assets/partners/EM-School-logo.png' },
  { name: 'Jasper', logo: 'assets/partners/logo jasper.png' },
  { name: 'KCP', logo: 'assets/partners/kcp_logo.png' },
  { name: 'Manipal', logo: 'assets/partners/manipal.jpeg' },
  { name: 'MEIL', logo: 'assets/partners/meil.jpeg' },
  { name: 'MRB', logo: 'assets/partners/mrb.png' },
  { name: 'Partner', logo: 'assets/partners/primary-logo480x320.png' },
  { name: 'Priya', logo: 'assets/partners/priya.jpeg' },
  { name: 'Sentini', logo: 'assets/partners/sentini.png' },
];

const logoSrc = (path) => {
  const segments = path.split('/');
  const file = segments.pop();
  return `${base}${segments.join('/')}/${encodeURIComponent(file)}`;
};

const PartnerLogo = ({ partner }) => (
  <div className="trusted-partner-item" title={partner.name}>
    <img
      src={logoSrc(partner.logo)}
      alt={`${partner.name} logo`}
      loading="lazy"
      decoding="async"
    />
  </div>
);

const TrustedPartnersMarquee = () => {
  const track = [...partners, ...partners];

  return (
    <section className="trusted-partners bg-light" aria-label="Trusted partners">
      <div className="container">
        <div className="section-header text-center fade-in-up">
          <h2>Our Trusted Partners</h2>
          <p>Organizations across education, infrastructure, and enterprise trust Sharp Computers.</p>
        </div>
      </div>
      <div className="trusted-partners-marquee fade-in-up" style={{ animationDelay: '0.15s' }}>
        <div className="trusted-partners-track">
          {track.map((partner, index) => (
            <PartnerLogo key={`${partner.name}-${index}`} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedPartnersMarquee;