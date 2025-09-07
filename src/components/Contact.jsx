import React, { useState } from 'react';
import { clinicData } from '../mock/data';
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle } from 'lucide-react';

const Contact = () => {
  const { contact } = clinicData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        specialty: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '80px',
          maxWidth: '800px',
          margin: '0 auto 80px'
        }}>
          <h2 className="heading-1" style={{ marginBottom: '16px' }}>
            {contact.title}
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            {contact.subtitle}
          </p>
          <p className="body-regular" style={{ color: 'var(--text-secondary)', marginTop: '16px' }}>
            {contact.description}
          </p>
        </div>

        <div className="grid-two-column">
          {/* Contact Information */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <MapPin size={20} style={{ color: 'var(--text-secondary)', marginTop: '2px' }} />
                <div>
                  <h4 className="body-regular" style={{ fontWeight: '600', marginBottom: '4px' }}>
                    Endereço
                  </h4>
                  <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                    {contact.address}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <Phone size={20} style={{ color: 'var(--text-secondary)', marginTop: '2px' }} />
                <div>
                  <h4 className="body-regular" style={{ fontWeight: '600', marginBottom: '4px' }}>
                    Telefone / WhatsApp
                  </h4>
                  <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                    {contact.phone}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <Mail size={20} style={{ color: 'var(--text-secondary)', marginTop: '2px' }} />
                <div>
                  <h4 className="body-regular" style={{ fontWeight: '600', marginBottom: '4px' }}>
                    E-mail
                  </h4>
                  <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                    {contact.email}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <Clock size={20} style={{ color: 'var(--text-secondary)', marginTop: '2px' }} />
                <div>
                  <h4 className="body-regular" style={{ fontWeight: '600', marginBottom: '4px' }}>
                    Horário de funcionamento
                  </h4>
                  <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                    {contact.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div>
              <h4 className="body-regular" style={{ fontWeight: '600', marginBottom: '16px' }}>
                Siga-nos nas redes sociais
              </h4>
              <div style={{ display: 'flex', gap: '16px' }}>
                <a 
                  href={clinicData.socialMedia.instagram}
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
                  <Instagram size={20} />
                  <span className="body-regular">Instagram</span>
                </a>
                <a 
                  href={clinicData.socialMedia.whatsapp}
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
                  <MessageCircle size={20} />
                  <span className="body-regular">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{
            background: 'var(--bg-secondary)',
            padding: '40px',
            borderRadius: '0px'
          }}>
            <h3 className="heading-2" style={{ marginBottom: '24px' }}>
              Agende sua consulta
            </h3>

            {submitted && (
              <div style={{
                background: 'var(--bg-primary)',
                padding: '16px',
                marginBottom: '24px',
                border: '1px solid var(--border-light)',
                borderRadius: '0px'
              }}>
                <p className="body-regular" style={{ color: 'var(--status-success)' }}>
                  Mensagem enviada com sucesso! Entraremos em contato em breve.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label className="body-regular" style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '600'
                }}>
                  Nome completo *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '0px',
                    background: 'var(--bg-primary)',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div>
                <label className="body-regular" style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '600'
                }}>
                  E-mail *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '0px',
                    background: 'var(--bg-primary)',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div>
                <label className="body-regular" style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '600'
                }}>
                  Telefone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '0px',
                    background: 'var(--bg-primary)',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div>
                <label className="body-regular" style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '600'
                }}>
                  Especialidade
                </label>
                <select
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '0px',
                    background: 'var(--bg-primary)',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    color: 'var(--text-primary)'
                  }}
                >
                  <option value="">Selecione uma especialidade</option>
                  <option value="oftalmologia">Oftalmologia</option>
                  <option value="dermatologia">Dermatologia</option>
                  <option value="estetica">Estética</option>
                </select>
              </div>

              <div>
                <label className="body-regular" style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '600'
                }}>
                  Mensagem
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '0px',
                    background: 'var(--bg-primary)',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    color: 'var(--text-primary)',
                    resize: 'vertical'
                  }}
                  placeholder="Conte-nos como podemos ajudá-lo..."
                />
              </div>

              <button 
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
                style={{ 
                  marginTop: '16px',
                  opacity: isSubmitting ? 0.7 : 1
                }}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .social-link:hover {
          color: var(--interactive-hover) !important;
        }
        
        input:focus,
        select:focus,
        textarea:focus {
          outline: 2px solid var(--focus-outline);
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
};

export default Contact;