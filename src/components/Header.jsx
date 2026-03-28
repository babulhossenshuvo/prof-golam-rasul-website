import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaBars, FaTimes, FaGlobe, FaChevronDown, FaPhone, FaEnvelope } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import navigation from '../data/navigation.json';
import jamaatLogo from '../assets/images/jamat-logo-8b503fcaee529ae31c12feac73bc4880.svg';
import profileImg from '../assets/images/hero-portrait.png';
import bdFlag from '../assets/images/BJI Election Cover-03 Web.jpg';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
    setLangMenuOpen(false);
    
    // Apply RTL for Arabic
    if (lng === 'arabic') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }
  };

  const languages = [
    { code: 'bengali', name: 'বাংলা', flag: '🇧🇩' },
    { code: 'english', name: 'English', flag: '🇬🇧' },
    { code: 'arabic', name: 'العربية', flag: '🇸🇦' }
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-white shadow-2xl shadow-primary/10' : 'bg-white/98 backdrop-blur-md shadow-lg'
    }`}>
      {/* Enhanced Top Bar with Contact Info */}
      <div className="relative border-b-2 border-primary/10 bg-gradient-to-r from-primary/5 via-white to-accent/5 overflow-hidden">
        {/* Animated light effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent shimmer"></div>
        
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url(${bdFlag})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>
        
        <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2">
            {/* Left: Party Logo and Info */}
            <div className="flex items-center space-x-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full group-hover:bg-accent/40 transition-all duration-500 animate-pulse" style={{ animationDuration: '3s' }}></div>
                <div className="relative bg-white p-1.5 rounded-full shadow-lg">
                  <img src={jamaatLogo} alt="Jamaat-e-Islami" className="h-12 w-auto drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-extrabold bg-gradient-to-r from-primary via-primary-light to-primary bg-clip-text text-transparent">
                  Bangladesh Jamaat-e-Islami
                </p>
                <p className="text-xs text-gray-700 font-semibold">Jashore District • যশোর জেলা</p>
              </div>
            </div>

            {/* Center: Contact Info (Hidden on mobile) */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition-colors group">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <FaPhone className="text-white text-xs" />
                </div>
                <span className="font-medium">+880 123-456-789</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition-colors group">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <FaEnvelope className="text-white text-xs" />
                </div>
                <span className="font-medium">contact@example.com</span>
              </div>
            </div>
            
            {/* Right: Constituency Badge */}
            <div className="text-right">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-primary-light rounded-full shadow-lg border-2 border-white">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-white text-xs font-bold">৪</span>
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-tight">যশোর-৪ আসন</p>
                  <p className="text-xs text-white/90 leading-tight hidden sm:block">Jashore-4</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - Enhanced */}
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Profile Image & Name - Enhanced with glow effect */}
          <Link to="/" className="flex items-center space-x-4 group">
            <div className="relative">
              {/* Multi-layer glowing rings */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary-light rounded-full blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 animate-pulse" style={{ animationDuration: '3s' }}></div>
              <div className="absolute -inset-2 bg-gradient-to-br from-accent via-primary to-accent rounded-full blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              
              {/* Profile Image Container */}
              <div className="relative">
                {/* Rotating border */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_200%] rounded-full animate-gradient-rotate"></div>
                
                {/* Profile Image */}
                <div className="relative w-20 h-20 rounded-full overflow-hidden ring-4 ring-white shadow-2xl group-hover:ring-accent transition-all duration-300">
                  <img 
                    src={profileImg} 
                    alt="Professor Golam Rasul" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                {/* Status indicator */}
                <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-lg">
                  <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
                </div>
              </div>
            </div>
            
            <div className="hidden md:block">
              <h1 className="text-2xl font-extrabold bg-gradient-to-r from-gray-900 via-primary to-gray-900 bg-clip-text text-transparent group-hover:from-primary group-hover:via-accent group-hover:to-primary transition-all duration-500">
                প্রফেসর গোলাম রাসুল
              </h1>
              <p className="text-sm text-gray-600 font-semibold mt-0.5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Professor Golam Rasul
                <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full font-bold">যশোর নেতা</span>
              </p>
            </div>
          </Link>

          {/* Desktop Navigation - Enhanced with light effects */}
          <nav className="hidden lg:flex items-center space-x-1.5">
            {navigation.mainNavigation.filter(item => item.visible).map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={`relative px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 overflow-hidden group/nav ${
                  location.pathname === item.path
                    ? 'bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/30'
                    : 'text-gray-700 hover:text-primary'
                }`}
              >
                {/* Hover light effect */}
                {location.pathname !== item.path && (
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300 rounded-xl"></span>
                )}
                
                {/* Active indicator */}
                {location.pathname === item.path && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-accent rounded-full"></span>
                )}
                
                <span className="relative z-10">{t(`nav.${item.id}`)}</span>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            {/* Language Switcher - Enhanced */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="relative flex items-center px-4 py-2.5 space-x-2 text-gray-700 transition-all rounded-xl hover:bg-gradient-to-r hover:from-primary/5 hover:to-primary/10 border-2 border-gray-200 hover:border-primary/30 shadow-sm hover:shadow-md overflow-hidden group"
              >
                {/* Shimmer effect on hover */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity shimmer"></span>
                
                <FaGlobe className="text-primary relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                <span className="hidden sm:inline font-semibold relative z-10">
                  {languages.find(l => l.code === i18n.language)?.name || 'বাংলা'}
                </span>
                <FaChevronDown className={`text-xs transition-transform duration-300 relative z-10 ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 mt-2 bg-white border-2 border-primary/20 rounded-2xl shadow-2xl shadow-primary/10 w-48 overflow-hidden backdrop-blur-sm"
                  >
                    {languages.map((lang, index) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full px-4 py-3 text-left hover:bg-gradient-to-r hover:from-primary/10 hover:to-primary/5 flex items-center space-x-3 transition-all group/lang ${
                          i18n.language === lang.code ? 'bg-gradient-to-r from-primary/15 to-primary/10 text-primary font-bold shadow-inner' : 'text-gray-700'
                        } ${index !== languages.length - 1 ? 'border-b border-gray-100' : ''}`}
                      >
                        <span className="text-2xl group-hover/lang:scale-110 transition-transform">{lang.flag}</span>
                        <span>{lang.name}</span>
                        {i18n.language === lang.code && (
                          <span className="ml-auto w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button - Enhanced */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="relative lg:hidden p-3 text-white bg-gradient-to-br from-primary to-primary-light rounded-xl hover:shadow-lg hover:shadow-primary/40 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden group"
              aria-label="Toggle menu"
            >
              {/* Glow effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity shimmer"></span>
              
              <span className="relative z-10">
                {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Enhanced */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden border-t-2 border-primary/10 bg-gradient-to-b from-white to-green-50/30 overflow-hidden backdrop-blur-sm"
          >
            <nav className="px-4 py-6 space-y-3 max-h-[70vh] overflow-y-auto">
              {navigation.mainNavigation.filter(item => item.visible).map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`relative block px-5 py-4 rounded-xl font-semibold transition-all overflow-hidden group ${
                      location.pathname === item.path
                        ? 'bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/20'
                        : 'text-gray-700 hover:text-primary border-2 border-gray-200 hover:border-primary/30 bg-white'
                    }`}
                  >
                    {/* Hover effect */}
                    {location.pathname !== item.path && (
                      <span className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    )}
                    
                    {/* Active indicator */}
                    {location.pathname === item.path && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-accent rounded-r-full"></span>
                    )}
                    
                    <span className="relative z-10 flex items-center justify-between">
                      {t(`nav.${item.id}`)}
                      {location.pathname === item.path && (
                        <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                      )}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
