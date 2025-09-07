import React from 'react';
import { clinicData } from '../mock/data';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const { testimonials } = clinicData;

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, index) => (
      <Star 
        key={index} 
        size={16} 
        style={{ 
          color: index < rating ? 'var(--text-secondary)' : 'var(--text-light)',
          fill: index < rating ? 'var(--text-secondary)' : 'none'
        }} 
      />
    ));
  };

  return (
    <section className="section-padding-small" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '60px',
          maxWidth: '800px',
          margin: '0 auto 60px'
        }}>
          <h2 className="heading-1" style={{ marginBottom: '16px' }}>
            Depoimentos
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            O que nossos pacientes dizem sobre nós
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid-three-column">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="hover-lift"
              style={{
                background: 'var(--bg-secondary)',
                padding: '32px 24px',
                borderRadius: '0px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                position: 'relative',
                transition: 'all 0.2s ease'
              }}
            >
              {/* Quote Icon */}
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                opacity: 0.3
              }}>
                <Quote size={24} style={{ color: 'var(--text-light)' }} />
              </div>

              {/* Rating */}
              <div style={{ 
                display: 'flex', 
                gap: '4px',
                marginBottom: '8px'
              }}>
                {renderStars(testimonial.rating)}
              </div>

              {/* Testimonial Text */}
              <p className="body-regular" style={{ 
                color: 'var(--text-primary)',
                flex: 1,
                fontStyle: 'italic',
                lineHeight: '1.6'
              }}>
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div style={{
                borderTop: '1px solid var(--border-light)',
                paddingTop: '16px',
                marginTop: 'auto'
              }}>
                <p className="body-regular" style={{ 
                  fontWeight: '600',
                  color: 'var(--text-primary)',
                  margin: 0
                }}>
                  {testimonial.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <p className="body-regular" style={{ 
            color: 'var(--text-secondary)', 
            marginBottom: '24px' 
          }}>
            Faça parte dessa história de cuidado e confiança
          </p>
          <button 
            className="btn-primary"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Agende sua consulta
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;