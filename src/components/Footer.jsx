import React from 'react';
import { clinicData } from '../mock/data';
import { MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  const { contact, socialMedia } = clinicData;

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ 
      background: 'var(--bg-secondary)', 
      borderTop: '1px solid var(--border-light)' 
    }}>
      <div className="container">
        {/* Main Footer Content */}
        <div style={{ 
          padding: '80px 0 40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px'
        }}>
          {/* Clinic Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h3 className="heading-2" style={{ marginBottom: '8px' }}>
                Clínica Veris
              </h3>
              <p className="body-regular" style={{ 
                color: 'var(--text-secondary)',
                fontStyle: 'italic'
              }}>
                Transformando cuidados em confiança
              </p>
            </div>
            
            <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
              Oferecemos medicina que escuta, que acolhe e que transforma vidas, 
              combinando ciência de ponta com um atendimento profundamente humano.
            </p>

            {/* Social Media */}
            <div>
              <h4 className="body-regular" style={{ 
                fontWeight: '600', 
                marginBottom: '12px',
                color: 'var(--text-primary)'
              }}>
                Siga-nos
              </h4>
              <div style={{ display: 'flex', gap: '16px' }}>
                <a 
                  href={socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                  className="social-link"
                >
                  <Instagram size={18} />
                  <span className="body-small">Instagram</span>
                </a>
                <a 
                  href={socialMedia.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                  className="social-link"
                >
                  <MessageCircle size={18} />
                  <span className="body-small">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h4 className="body-regular" style={{ 
              fontWeight: '600',
              color: 'var(--text-primary)'
            }}>
              Navegação
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Home', id: 'home' },
                { label: 'Sobre a Clínica', id: 'about' },
                { label: 'Especialidades', id: 'specialties' },
                { label: 'Equipe Médica', id: 'team' },
                { label: 'Contato', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    fontSize: '14px',
                    fontWeight: '400',
                    padding: '4px 0',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'color 0.2s ease'
                  }}
                  className="footer-link"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Specialties */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h4 className="body-regular" style={{ 
              fontWeight: '600',
              color: 'var(--text-primary)'
            }}>
              Especialidades
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Oftalmologia', 'Dermatologia', 'Estética'].map((specialty) => (
                <button
                  key={specialty}
                  onClick={() => scrollToSection('specialties')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    fontSize: '14px',
                    fontWeight: '400',
                    padding: '4px 0',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'color 0.2s ease'
                  }}
                  className="footer-link"
                >
                  {specialty}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h4 className="body-regular" style={{ 
              fontWeight: '600',
              color: 'var(--text-primary)'
            }}>
              Contato
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={16} style={{ color: 'var(--text-secondary)', marginTop: '2px' }} />
                <p className="body-small" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  {contact.address}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={16} style={{ color: 'var(--text-secondary)' }} />
                <p className="body-small" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  {contact.phone}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={16} style={{ color: 'var(--text-secondary)' }} />
                <p className="body-small" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  {contact.email}
                </p>
              </div>
            </div>

            <div>
              <p className="body-small" style={{ 
                color: 'var(--text-secondary)',
                fontWeight: '600',
                marginBottom: '4px'
              }}>
                Horário de funcionamento:
              </p>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                {contact.hours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div style={{
          borderTop: '1px solid var(--border-light)',
          padding: '24px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <p className="body-small" style={{ color: 'var(--text-light)', margin: 0 }}>
            © 2025 Clínica Veris. Todos os direitos reservados.
          </p>
          
          <button 
            className="btn-secondary"
            onClick={() => scrollToSection('contact')}
            style={{ fontSize: '12px', padding: '8px 12px' }}
          >
            Agende sua consulta
          </button>
        </div>
      </div>

      <style jsx>{`
        .social-link:hover,
        .footer-link:hover {
          color: var(--interactive-hover) !important;
        }
        
        @media (max-width: 640px) {
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;