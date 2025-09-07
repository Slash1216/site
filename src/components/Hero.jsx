import React from 'react';
import { clinicData } from '../mock/data';

const Hero = () => {
  const { hero, slogan } = clinicData;

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="grid-two-column">
          {/* Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <h1 className="hero-large" style={{ marginBottom: '16px' }}>
                {hero.title}
              </h1>
              <p className="hero-medium" style={{ 
                color: 'var(--text-secondary)', 
                fontStyle: 'italic',
                marginBottom: '24px'
              }}>
                {slogan}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <p className="body-large">
                {hero.subtitle}
              </p>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                {hero.description}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
              <button 
                className="btn-primary"
                onClick={scrollToContact}
              >
                Agende sua consulta
              </button>
              <button 
                className="btn-secondary"
                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
              >
                Conheça nossa clínica
              </button>
            </div>
          </div>

          {/* Image Placeholder */}
          <div style={{
            background: 'var(--bg-secondary)',
            borderRadius: '0px',
            minHeight: '500px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              textAlign: 'center',
              color: 'var(--text-light)',
              padding: '40px'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'var(--bg-subtle)',
                borderRadius: '50%',
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="9" cy="9" r="2"/>
                  <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                </svg>
              </div>
              <p className="body-small">
                Espaço para foto da clínica<br />
                [Imagem será fornecida]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;