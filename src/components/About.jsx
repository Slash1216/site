import React from 'react';
import { clinicData } from '../mock/data';
import { Check } from 'lucide-react';

const About = () => {
  const { about } = clinicData;

  return (
    <section id="about" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="grid-two-column">
          {/* Image Placeholder */}
          <div style={{
            background: 'var(--bg-primary)',
            borderRadius: '0px',
            minHeight: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            order: '1'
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
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9,22 9,12 15,12 15,22"/>
                </svg>
              </div>
              <p className="body-small">
                Espaço para foto da estrutura<br />
                [Imagem será fornecida]
              </p>
            </div>
          </div>

          {/* Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', order: '2' }}>
            <div>
              <h2 className="heading-1" style={{ marginBottom: '16px' }}>
                {about.title}
              </h2>
              <p className="heading-3" style={{ 
                color: 'var(--text-secondary)', 
                fontStyle: 'italic',
                marginBottom: '24px'
              }}>
                {about.subtitle}
              </p>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                {about.description}
              </p>
            </div>

            {/* Mission & Vision */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <h3 className="heading-3" style={{ marginBottom: '12px' }}>Missão</h3>
                <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                  {about.mission}
                </p>
              </div>

              <div>
                <h3 className="heading-3" style={{ marginBottom: '12px' }}>Visão</h3>
                <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                  {about.vision}
                </p>
              </div>

              <div>
                <h3 className="heading-3" style={{ marginBottom: '16px' }}>Valores</h3>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(2, 1fr)', 
                  gap: '12px' 
                }}>
                  {about.values.map((value, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px' 
                    }}>
                      <Check size={16} style={{ color: 'var(--text-secondary)' }} />
                      <span className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="heading-3" style={{ marginBottom: '12px' }}>Nossa Estrutura</h3>
                <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                  {about.structure}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .grid-two-column > div:first-child {
            order: 2 !important;
          }
          .grid-two-column > div:last-child {
            order: 1 !important;
          }
        }
        
        @media (max-width: 640px) {
          .grid-two-column > div:nth-child(1) > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;