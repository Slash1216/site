import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header style={{ 
      background: 'var(--bg-primary)',
      borderBottom: '1px solid var(--border-light)',
      padding: '20px 0',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container">
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {/* Logo */}
          <div 
            style={{
              fontSize: '20px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              cursor: 'pointer'
            }}
            onClick={() => scrollToSection('home')}
          >
            Clínica Veris
          </div>

          {/* Desktop Menu */}
          <ul style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
            listStyle: 'none',
            margin: 0,
            padding: 0
          }}
          className="desktop-menu"
          >
            {[
              { label: 'Home', id: 'home' },
              { label: 'Sobre', id: 'about' },
              { label: 'Especialidades', id: 'specialties' },
              { label: 'Equipe', id: 'team' },
              { label: 'Contato', id: 'contact' }
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    fontWeight: '400',
                    padding: '12px 0',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.2s ease'
                  }}
                  className="nav-link"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-primary desktop-cta"
          >
            Agende sua consulta
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px'
            }}
            className="mobile-menu-toggle"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div 
          style={{
            display: isMenuOpen ? 'flex' : 'none',
            flexDirection: 'column',
            gap: '20px',
            marginTop: '20px',
            padding: '20px 0',
            borderTop: '1px solid var(--border-light)'
          }}
          className="mobile-menu"
        >
          {[
            { label: 'Home', id: 'home' },
            { label: 'Sobre', id: 'about' },
            { label: 'Especialidades', id: 'specialties' },
            { label: 'Equipe', id: 'team' },
            { label: 'Contato', id: 'contact' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '16px',
                fontWeight: '400',
                padding: '12px 0',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              {item.label}
            </button>
          ))}
          
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-primary"
            style={{ marginTop: '20px' }}
          >
            Agende sua consulta
          </button>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .desktop-menu,
          .desktop-cta {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: block !important;
          }
        }
        
        .nav-link:after {
          content: '';
          position: absolute;
          bottom: 8px;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--text-primary);
          transition: width 0.5s ease-in-out;
        }
        
        .nav-link:hover:after {
          width: 100%;
        }
      `}</style>
    </header>
  );
};

export default Header;