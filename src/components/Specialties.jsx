import React from 'react';
import { clinicData } from '../mock/data';
import { Eye, Heart, Sparkles } from 'lucide-react';

const Specialties = () => {
  const { specialties } = clinicData;

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Eye':
        return <Eye size={32} />;
      case 'Heart':
        return <Heart size={32} />;
      case 'Sparkles':
        return <Sparkles size={32} />;
      default:
        return <Heart size={32} />;
    }
  };

  return (
    <section id="specialties" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '80px',
          maxWidth: '800px',
          margin: '0 auto 80px'
        }}>
          <h2 className="heading-1" style={{ marginBottom: '16px' }}>
            Especialidades
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            Especialidades que cuidam do seu corpo com carinho e respeito à sua beleza natural.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid-three-column">
          {specialties.map((specialty) => (
            <div 
              key={specialty.id}
              className="hover-lift"
              style={{
                background: 'var(--bg-secondary)',
                padding: '40px 32px',
                borderRadius: '0px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {/* Icon */}
              <div style={{
                width: '64px',
                height: '64px',
                background: 'var(--bg-primary)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
                marginBottom: '8px'
              }}>
                {getIcon(specialty.icon)}
              </div>

              {/* Content */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 className="heading-2" style={{ marginBottom: '8px' }}>
                  {specialty.name}
                </h3>
                
                <p className="body-regular" style={{ 
                  color: 'var(--text-secondary)',
                  fontStyle: 'italic',
                  marginBottom: '8px'
                }}>
                  {specialty.title}
                </p>

                <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                  {specialty.description}
                </p>

                {/* Services List */}
                <div style={{ marginTop: 'auto' }}>
                  <ul style={{ 
                    listStyle: 'none', 
                    padding: 0, 
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}>
                    {specialty.services.map((service, index) => (
                      <li key={index} style={{ 
                        display: 'flex', 
                        alignItems: 'flex-start', 
                        gap: '8px' 
                      }}>
                        <span style={{ 
                          color: 'var(--text-secondary)', 
                          fontSize: '12px',
                          marginTop: '4px'
                        }}>
                          •
                        </span>
                        <span className="body-small" style={{ color: 'var(--text-meta)' }}>
                          {service}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Image Placeholder */}
              <div style={{
                background: 'var(--bg-primary)',
                borderRadius: '0px',
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: '16px'
              }}>
                <div style={{
                  textAlign: 'center',
                  color: 'var(--text-light)'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'var(--bg-subtle)',
                    borderRadius: '50%',
                    margin: '0 auto 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="9" cy="9" r="2"/>
                      <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                    </svg>
                  </div>
                  <p className="body-small">
                    Foto da especialidade<br />
                    [Imagem será fornecida]
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;