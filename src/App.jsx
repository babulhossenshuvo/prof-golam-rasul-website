import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './utils/i18n';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Platform from './pages/Platform';
import Achievements from './pages/Achievements';
import News from './pages/News';
import Events from './pages/Events';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Media from './pages/Media';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  // Apply RTL for Arabic on initial load
  useEffect(() => {
    const currentLang = localStorage.getItem('language') || 'bengali';
    if (currentLang === 'arabic') {
      document.documentElement.setAttribute('dir', 'rtl');
    }
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      {showSplash ? (
        <SplashScreen onFinish={handleSplashFinish} />
      ) : (
        <Router>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/platform" element={<Platform />} />
                <Route path="/achievements" element={<Achievements />} />
                <Route path="/news" element={<News />} />
                <Route path="/events" element={<Events />} />
                <Route path="/services" element={<Services />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/media" element={<Media />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      )}
    </I18nextProvider>
  );
}

export default App;
