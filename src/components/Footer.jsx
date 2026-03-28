import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaFacebook, FaYoutube, FaTwitter, FaTiktok, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt, FaExternalLinkAlt, FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';
import siteConfig from '../data/siteConfig.json';
import jamaatLogo from '../assets/images/jamat-logo-8b503fcaee529ae31c12feac73bc4880.svg';

const Footer = () => {
  const { t } = useTranslation();

  const socialLinks = [
    { name: 'Facebook', icon: FaFacebook, url: siteConfig.socialMedia.facebook, color: '#1877F2' },
    { name: 'YouTube', icon: FaYoutube, url: siteConfig.socialMedia.youtube, color: '#FF0000' },
    { name: 'Twitter', icon: FaTwitter, url: siteConfig.socialMedia.twitter, color: '#1DA1F2' },
    { name: 'TikTok', icon: FaTiktok, url: siteConfig.socialMedia.tiktok, color: '#000000' },
    { name: 'Instagram', icon: FaInstagram, url: siteConfig.socialMedia.instagram, color: '#E4405F' }
  ];

  const externalLinks = [
    { 
      name: 'চলো বাংলাদেশ', 
      nameEn: 'Cholo Bangladesh',
      url: 'https://cholobangladesh.net/',
      description: 'রাজনৈতিক সংবাদ ও বিশ্লেষণ'
    },
    { 
      name: 'বাংলাদেশ জামায়াতে ইসলামী', 
      nameEn: 'Jamaat-e-Islami',
      url: 'https://jamaat-e-islami.org/',
      description: 'কেন্দ্রীয় ওয়েবসাইট'
    },
    { 
      name: 'জনতার রিশতেহার', 
      nameEn: 'Janatar Rishtehar',
      url: 'https://www.janatarishtehar.org/',
      description: 'জনগণের ইশতেহার'
    },
    { 
      name: 'জুলাই শহীদ', 
      nameEn: 'July Shahid',
      url: 'https://julyshohid.com/index.php',
      description: 'শহীদদের স্মরণে'
    }
  ];

  return (
    <footer className="relative mt-20 text-white bg-gradient-to-br from-primary via-primary-dark to-gray-900 overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-light rounded-full blur-3xl pulse-slow"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent shimmer"></div>
        </div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>
      
      {/* Main Footer Content */}
      <div className="relative z-10 px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* About Section - Wider Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center space-x-4 mb-6 group">
              <div className="relative">
                {/* Glowing background for logo */}
                <div className="absolute inset-0 bg-accent/30 blur-2xl rounded-full group-hover:bg-accent/50 transition-all duration-500"></div>
                <img src={jamaatLogo} alt="Jamaat-e-Islami" className="relative h-16 w-auto drop-shadow-2xl group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold gradient-text bg-gradient-to-r from-white via-accent-light to-white bg-clip-text">
                  প্রফেসর গোলাম রাসুল
                </h3>
                <p className="text-sm text-gray-300 font-medium mt-1">Professor Golam Rasul</p>
              </div>
            </div>
            <p className="mb-4 text-gray-200 leading-relaxed font-medium">
              {siteConfig.politician.positions[0]}
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              {siteConfig.politician.positions[1]}
            </p>
            <div className="mt-6 p-5 bg-gradient-to-br from-white/15 to-white/5 rounded-xl backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 group/badge">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold text-accent-light">যশোর-৪ আসন</p>
                  <p className="text-xs text-gray-300 mt-1">Jashore-4 Constituency</p>
                </div>
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center group-hover/badge:rotate-12 transition-transform duration-300">
                  <span className="text-2xl">🏛️</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-lg font-extrabold flex items-center">
              <span className="w-1.5 h-7 bg-accent rounded-full mr-3 shadow-lg shadow-accent/50"></span>
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-200 transition-all hover:text-accent-light hover:translate-x-2 inline-flex items-center group">
                  <span className="mr-2 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300">→</span>
                  <span className="relative">
                    {t('nav.about')}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/platform" className="text-gray-200 transition-all hover:text-accent-light hover:translate-x-2 inline-flex items-center group">
                  <span className="mr-2 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300">→</span>
                  <span className="relative">
                    {t('nav.platform')}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="text-gray-200 transition-all hover:text-accent-light hover:translate-x-2 inline-flex items-center group">
                  <span className="mr-2 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300">→</span>
                  <span className="relative">
                    {t('nav.achievements')}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-200 transition-all hover:text-accent-light hover:translate-x-2 inline-flex items-center group">
                  <span className="mr-2 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300">→</span>
                  <span className="relative">
                    {t('nav.news')}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-200 transition-all hover:text-accent-light hover:translate-x-2 inline-flex items-center group">
                  <span className="mr-2 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300">→</span>
                  <span className="relative">
                    {t('nav.events')}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-200 transition-all hover:text-accent-light hover:translate-x-2 inline-flex items-center group">
                  <span className="mr-2 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300">→</span>
                  <span className="relative">
                    {t('nav.gallery')}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-lg font-extrabold flex items-center">
              <span className="w-1.5 h-7 bg-accent rounded-full mr-3 shadow-lg shadow-accent/50"></span>
              {t('footer.contact')}
            </h3>
            <ul className="space-y-4 text-gray-200">
              <li className="flex items-start space-x-3 group hover:text-white transition-all">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-all group-hover:scale-110 shadow-md">
                  <FaMapMarkerAlt className="flex-shrink-0 text-accent-light" />
                </div>
                <span className="text-sm leading-relaxed pt-2">{siteConfig.politician.office.address}</span>
              </li>
              <li className="flex items-center space-x-3 group hover:text-white transition-all">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-all group-hover:scale-110 shadow-md">
                  <FaPhone className="flex-shrink-0 text-accent-light" />
                </div>
                <a href={`tel:${siteConfig.politician.office.phone}`} className="text-sm font-medium hover:text-accent-light transition-colors">
                  {siteConfig.politician.office.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3 group hover:text-white transition-all">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-all group-hover:scale-110 shadow-md">
                  <FaEnvelope className="flex-shrink-0 text-accent-light" />
                </div>
                <a href={`mailto:${siteConfig.politician.office.email}`} className="text-sm font-medium hover:text-accent-light transition-colors">
                  {siteConfig.politician.office.email}
                </a>
              </li>
            </ul>
            
            {/* Social Media */}
            <div className="mt-8">
              <h4 className="mb-4 text-sm font-bold text-accent-light">{t('footer.followUs')}</h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative p-3.5 text-white transition-all bg-white/15 rounded-xl hover:bg-white/25 backdrop-blur-md shadow-lg hover:shadow-2xl border border-white/10 group overflow-hidden"
                    aria-label={social.name}
                  >
                    {/* Glow effect on hover */}
                    <span className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <social.icon size={20} className="relative z-10" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* External Links - Enhanced */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-lg font-extrabold flex items-center">
              <span className="w-1.5 h-7 bg-accent rounded-full mr-3 shadow-lg shadow-accent/50"></span>
              সংশ্লিষ্ট লিংক
            </h3>
            <ul className="space-y-3">
              {externalLinks.map((link, index) => (
                <motion.li 
                  key={link.url}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block p-4 bg-gradient-to-br from-white/15 to-white/5 rounded-xl hover:from-white/25 hover:to-white/10 transition-all duration-300 group backdrop-blur-md border border-white/10 hover:border-accent/30 shadow-lg hover:shadow-2xl overflow-hidden"
                  >
                    {/* Shimmer effect */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity shimmer"></span>
                    
                    <div className="relative z-10 flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-bold text-white text-sm group-hover:text-accent-light transition-colors mb-1">
                          {link.name}
                        </p>
                        <p className="text-xs text-gray-300 leading-relaxed">{link.description}</p>
                      </div>
                      <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-all ml-3 group-hover:rotate-12">
                        <FaExternalLinkAlt className="text-accent-light" size={14} />
                      </div>
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar - Enhanced */}
        <div className="relative pt-10 mt-16 border-t-2 border-white/20">
          {/* Decorative line accent */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full"></div>
          
          <div className="flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0">
            <div className="flex flex-col items-center md:items-start space-y-2">
              <p className="text-sm text-gray-200 flex items-center flex-wrap justify-center md:justify-start gap-2">
                <span className="font-semibold">{t('footer.copyright')}</span>
              </p>
              <p className="text-xs text-gray-300 flex items-center gap-2">
                <span>Made with</span>
                <FaHeart className="text-secondary-light animate-pulse" size={14} />
                <span>for the people of Bangladesh</span>
              </p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <Link to="/privacy" className="relative text-sm text-gray-200 transition-all hover:text-accent-light group">
                <span className="relative">
                  {t('footer.privacyPolicy')}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                </span>
              </Link>
              <span className="text-gray-500">•</span>
              <Link to="/terms" className="relative text-sm text-gray-200 transition-all hover:text-accent-light group">
                <span className="relative">
                  {t('footer.termsOfService')}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                </span>
              </Link>
              <span className="text-gray-500">•</span>
              <Link to="/contact" className="relative text-sm text-gray-200 transition-all hover:text-accent-light group">
                <span className="relative">
                  যোগাযোগ করুন
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                </span>
              </Link>
            </div>
          </div>
          
          {/* Back to top button */}
          <div className="mt-6 text-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-primary bg-white/90 rounded-full hover:bg-white transition-all hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span>↑</span>
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
