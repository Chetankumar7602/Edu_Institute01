import { useState, useEffect } from 'react';
import './Header.css';
import Logo from '../assets/Logo.jpg'; // adjust the path if needed


function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // dark mode state (persisted in localStorage)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('dark-mode') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // apply/remove class on body and persist preference
  useEffect(() => {
    const className = 'dark-mode';
    const body = document.body;
    if (isDarkMode) body.classList.add(className);
    else body.classList.remove(className);

    try {
      localStorage.setItem('dark-mode', isDarkMode ? 'true' : 'false');
    } catch { }
  }, [isDarkMode]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo-container">
          <div className="logo">
            <span className="logo-icon">
              <img src={Logo} alt="School Logo" className="logo-image" />
            </span>

            <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
              <span
                className={`logo-text ${isScrolled ? 'scrolled' : ''}`}
                style={{ fontSize: '24px' }}
              >
                Subudhendra Teertha Vidya Samaste (R)
              </span>

              <span
                className={`logo-text ${isScrolled ? 'scrolled' : ''}`}
                style={{ fontSize: '14px', fontWeight: '400' }}
              >
                Hosaritti, Haveri
              </span>

            </div>
          </div>
        </div>

        <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <button onClick={() => scrollToSection('home')} className="nav-link">Home</button>
          <button onClick={() => scrollToSection('about')} className="nav-link">About Us</button>
          <button onClick={() => scrollToSection('impact')} className="nav-link">Our Impact</button>
          <button onClick={() => scrollToSection('founder')} className="nav-link">Founder's Story</button>
          <button style={{ color: "#fff" }} onClick={() => scrollToSection('donate')} className="nav-link donate-link">Donate</button>
        </nav>

        {/* Dark mode toggle button */}
        <button
          className={`dark-toggle ${isDarkMode ? 'active' : ''}`}
          onClick={toggleDarkMode}
          aria-label={isDarkMode ? 'Disable dark mode' : 'Enable dark mode'}
          aria-pressed={isDarkMode}
          title={isDarkMode ? 'Light mode' : 'Dark mode'}
        >
          {/* Simple moon/sun SVG toggle */}
          {isDarkMode ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zM1 13h3v-2H1v2zm10 9h2v-3h-2v3zm7.66-3.59l1.79 1.79 1.41-1.41-1.8-1.79-1.4 1.41zM20 13v-2h3v2h-3zM4.22 19.78l1.41-1.41-1.79-1.8-1.41 1.41 1.79 1.8zM12 6a6 6 0 100 12 6 6 0 000-12z" fill="currentColor" />
            </svg>
          )}
        </button>

        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
