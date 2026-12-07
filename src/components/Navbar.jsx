import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useLockBodyScroll from '../hooks/useLockBodyScroll';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  const languages = [
    { code: 'jp', label: '日本語' },
    { code: 'zh', label: '繁體中文' },
    { code: 'en', label: 'English' },
  ];

  const rawLang = (i18n.resolvedLanguage || i18n.language || 'jp').toLowerCase();
  const activeLang = rawLang.startsWith('zh')
    ? 'zh'
    : rawLang.startsWith('en')
      ? 'en'
      : 'jp';
  const currentLangLabel =
    languages.find((l) => l.code === activeLang)?.label || '日本語';

  const changeLang = (code) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
  };

  return (
    <>
    {menuOpen && (
      <button
        type="button"
        className="nav-backdrop"
        aria-label={t('nav.menu')}
        onClick={() => setMenuOpen(false)}
      />
    )}
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <NavLink to="/" className="logo">
          <img src="/images/logo.png" alt="NIGHTFOX" className="logo-img" />
        </NavLink>

        <nav className={`nav-buttons ${menuOpen ? 'active' : ''}`}>
          <p className="nav-drawer-title">{t('nav.menu')}</p>
          <NavLink to="/" className="nav-btn" onClick={() => setMenuOpen(false)}>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/artworks" className="nav-btn" onClick={() => setMenuOpen(false)}>
            {t('nav.artworks')}
          </NavLink>
          <NavLink to="/commer" className="nav-btn" onClick={() => setMenuOpen(false)}>
            {t('nav.request')}
          </NavLink>
          <NavLink to="/commissions" className="nav-btn" onClick={() => setMenuOpen(false)}>
            {t('nav.commissions')}
          </NavLink>
          <NavLink to="/contact" className="nav-btn" onClick={() => setMenuOpen(false)}>
            {t('nav.contact')}
          </NavLink>

          <div className="custom-language-selector">
            <div
              className={`selected-language ${langOpen ? 'active' : ''}`}
              onClick={() => setLangOpen(!langOpen)}
            >
              <span className="language-icon">🌐</span>
              <span className="selected-text">{currentLangLabel}</span>
              <span className="dropdown-arrow">▼</span>
            </div>
            {langOpen && (
              <div className="language-dropdown-menu">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className={`language-option ${
                      activeLang === lang.code ? 'current' : ''
                    }`}
                    onClick={() => changeLang(lang.code)}
                  >
                    <span>{lang.label}</span>
                    <span className="check-mark">✓</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="nav-lang-list" role="group" aria-label={currentLangLabel}>
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                className={`nav-lang-option ${
                  activeLang === lang.code ? 'is-current' : ''
                }`}
                onClick={() => changeLang(lang.code)}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </nav>

        <button
          className={`mobile-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t('nav.menu') : 'menu'}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
    </>
  );
}