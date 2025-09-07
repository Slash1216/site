import React, { useState } from 'react';
import { clinicData } from '../mock/data';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const { faq } = clinicData;
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (id) => {
    setOpenItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <section className="section-padding-small" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '60px',
          maxWidth: '800px',
          margin: '0 auto 60px'
        }}>
          <h2 className="heading-1" style={{ marginBottom: '16px' }}>
            Dúvidas? Nós respondemos
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            Perguntas Frequentes
          </p>
        </div>

        {/* FAQ Items */}
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {faq.map((item) => (
            <div 
              key={item.id}
              style={{
                background: 'var(--bg-primary)',
                borderRadius: '0px',
                border: '1px solid var(--border-light)',
                overflow: 'hidden'
              }}
            >
              {/* Question */}
              <button
                onClick={() => toggleItem(item.id)}
                style={{
                  width: '100%',
                  padding: '24px',
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  transition: 'all 0.2s ease'
                }}
                className="faq-button"
              >
                <span className="body-regular" style={{ 
                  fontWeight: '600',
                  color: 'var(--text-primary)'
                }}>
                  {item.question}
                </span>
                
                <div style={{
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'transform 0.2s ease',
                  transform: openItems.has(item.id) ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>
                  {openItems.has(item.id) ? (
                    <Minus size={16} style={{ color: 'var(--text-secondary)' }} />
                  ) : (
                    <Plus size={16} style={{ color: 'var(--text-secondary)' }} />
                  )}
                </div>
              </button>

              {/* Answer */}
              <div 
                style={{
                  maxHeight: openItems.has(item.id) ? '200px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  borderTop: openItems.has(item.id) ? '1px solid var(--border-light)' : 'none'
                }}
              >
                <div style={{ padding: '24px' }}>
                  <p className="body-regular" style={{ 
                    color: 'var(--text-secondary)',
                    margin: 0,
                    lineHeight: '1.6'
                  }}>
                    {item.answer}
                  </p>
                </div>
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
            Não encontrou sua dúvida? Entre em contato conosco!
          </p>
          <button 
            className="btn-primary"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Fale conosco
          </button>
        </div>
      </div>

      <style jsx>{`
        .faq-button:hover {
          background-color: var(--bg-subtle);
        }
        
        .faq-button:focus {
          outline: 2px solid var(--focus-outline);
          outline-offset: -2px;
        }
      `}</style>
    </section>
  );
};

export default FAQ;