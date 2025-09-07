import React from 'react';
import { clinicData } from '../mock/data';

const Team = () => {
  const { team } = clinicData;

  return (
    <section id="team" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '80px',
          maxWidth: '800px',
          margin: '0 auto 80px'
        }}>
          <h2 className="heading-1" style={{ marginBottom: '16px' }}>
            Equipe Médica
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            Profissionais que unem excelência técnica e um olhar humano.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid-three-column">
          {team.map((doctor) => (
            <div 
              key={doctor.id}
              className="hover-lift"
              style={{
                background: 'var(--bg-primary)',
                borderRadius: '0px',
                overflow: 'hidden',
                transition: 'all 0.2s ease',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Image Placeholder */}
              <div style={{
                background: 'var(--bg-subtle)',
                height: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <div style={{
                  textAlign: 'center',
                  color: 'var(--text-light)'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'var(--bg-secondary)',
                    borderRadius: '50%',
                    margin: '0 auto 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <p className="body-small">
                    Foto do médico<br />
                    [Imagem será fornecida]
                  </p>
                </div>
              </div>

              {/* Content */}
              <div style={{ 
                padding: '32px 24px',
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}>
                <div>
                  <h3 className="heading-3" style={{ marginBottom: '4px' }}>
                    {doctor.name}
                  </h3>
                  <p className="body-regular" style={{ 
                    color: 'var(--text-secondary)',
                    fontWeight: '600',
                    marginBottom: '4px'
                  }}>
                    {doctor.specialty}
                  </p>
                  <p className="body-small" style={{ color: 'var(--text-light)' }}>
                    {doctor.crm}
                  </p>
                </div>

                <p className="body-regular" style={{ 
                  color: 'var(--text-secondary)',
                  flex: 1
                }}>
                  {doctor.description}
                </p>

                {/* CTA Button */}
                <button 
                  className="btn-secondary"
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  style={{ alignSelf: 'flex-start', marginTop: '16px' }}
                >
                  Agendar consulta
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;