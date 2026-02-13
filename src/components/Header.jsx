import { useState, useRef, useEffect } from 'react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [language, setLanguage] = useState('fr');
  const menuRef = useRef(null);
  const languageMenuRef = useRef(null);

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' }
  ];

  // Fermer les menus quand on clique en dehors
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target)) {
        setIsLanguageOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleLanguageMenu = () => {
    setIsLanguageOpen(!isLanguageOpen);
  };

  const selectLanguage = (lang) => {
    setLanguage(lang);
    setIsLanguageOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { fr: 'Accueil', en: 'Home', id: 'home' },
    { fr: 'À Propos', en: 'About Us', id: 'about' },
    { fr: 'Nos Produits', en: 'Products', id: 'products' },
    { fr: 'Contact', en: 'Contact', id: 'contact' },
  ];

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logoContainer}>
          <a href="/" style={styles.logo}>
            <span role="img" aria-label="Fruit" style={styles.logoIcon}>🌱</span>
            <span>AgriWeb</span>
          </a>
        </div>

        {/* Menu pour mobile */}
        <button 
          style={styles.menuButton} 
          onClick={toggleMenu}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
        >
          <span style={styles.menuIcon}></span>
          <span style={styles.menuIcon}></span>
          <span style={styles.menuIcon}></span>
        </button>

        {/* Navigation */}
        <nav 
          ref={menuRef}
          style={{
            ...styles.nav,
            ...(window.innerWidth <= 992 && {
              position: 'fixed',
              top: '80px',
              left: isMenuOpen ? '0' : '100%',
              width: '100%',
              height: 'calc(100vh - 80px)',
              backgroundColor: '#2e7d32',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              padding: '2rem',
              transition: 'left 0.3s ease',
              zIndex: 998,
            })
          }}
        >
          <ul style={styles.navList}>
            {navItems.map((item, index) => (
              <li key={index} style={styles.navItem}>
                <a 
                  href={`#${item.id}`}
                  style={styles.navLink}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                >
                  {language === 'fr' ? item.fr : item.en}
                </a>
              </li>
            ))}
            
            {/* Sélecteur de langue */}
            <li style={styles.navItem} ref={languageMenuRef}>
              <button 
                onClick={toggleLanguageMenu}
                style={styles.languageButton}
                aria-expanded={isLanguageOpen}
                aria-haspopup="true"
              >
                {language === 'fr' ? '🇫🇷' : '🇬🇧'}
                <span style={styles.languageText}>
                  {language === 'fr' ? 'Français' : 'English'}
                </span>
                <span style={styles.arrowIcon}>▼</span>
              </button>
              
              {isLanguageOpen && (
                <div style={styles.languageDropdown}>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      style={{
                        ...styles.languageOption,
                        ...(language === lang.code ? styles.languageOptionActive : {})
                      }}
                      onClick={() => selectLanguage(lang.code)}
                    >
                      <span style={styles.flag}>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    width: '100%',
    position: 'fixed',
    top: 0,
    left: 0,
    backgroundColor: '#2e7d32',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    zIndex: 1000,
    fontFamily: "'Poppins', sans-serif",
    padding: '1rem 0',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
    color: 'white',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    gap: '0.5rem',
  },
  logoIcon: {
    fontSize: '1.8rem',
  },
  menuButton: {
    display: 'none',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: '30px',
    height: '21px',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: 0,
    zIndex: 1000,
    '&:focus': {
      outline: 'none',
    },
    '@media (max-width: 992px)': {
      display: 'flex',
    },
  },
  menuIcon: {
    width: '100%',
    height: '3px',
    backgroundColor: 'white',
    borderRadius: '3px',
    transition: 'all 0.3s ease',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    '@media (max-width: 992px)': {
      display: 'flex',
    },
  },
  navList: {
    display: 'flex',
    listStyle: 'none',
    margin: 0,
    padding: 0,
    alignItems: 'center',
    gap: '2rem',
    '@media (max-width: 992px)': {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '1.5rem',
    },
  },
  navItem: {
    position: 'relative',
    '@media (max-width: 992px)': {
      width: '100%',
    },
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: '1rem',
    padding: '0.5rem 0',
    position: 'relative',
    transition: 'all 0.3s ease',
    display: 'block',
    '&:after': {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '0',
      height: '2px',
      backgroundColor: 'white',
      transition: 'width 0.3s ease',
    },
    '&:hover:after': {
      width: '100%',
    },
    '&:hover': {
      opacity: 0.9,
    },
    '@media (max-width: 992px)': {
      padding: '0.5rem 0',
      fontSize: '1.2rem',
    },
  },
  languageButton: {
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 500,
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
  },
  languageText: {
    margin: '0 0.3rem',
  },
  arrowIcon: {
    fontSize: '0.6rem',
    transition: 'transform 0.3s ease',
  },
  languageDropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    backgroundColor: '#2e7d32',
    borderRadius: '4px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    minWidth: '150px',
    zIndex: 1001,
    marginTop: '0.5rem',
    overflow: 'hidden',
    '@media (max-width: 992px)': {
      position: 'static',
      marginTop: '0.5rem',
      width: '100%',
    },
  },
  languageOption: {
    width: '100%',
    padding: '0.6rem 1rem',
    border: 'none',
    background: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    fontSize: '0.9rem',
    color: 'white',
    transition: 'background-color 0.2s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    '@media (max-width: 992px)': {
      padding: '0.8rem 1rem',
    },
  },
  languageOptionActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    fontWeight: 500,
  },
  flag: {
    fontSize: '1.1rem',
  },
};

// Ajouter la police Poppins
if (typeof document !== 'undefined') {
  const link = document.createElement('link');
  link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap';
  link.rel = 'stylesheet';
  document.head.appendChild(link);
}

export default Header;