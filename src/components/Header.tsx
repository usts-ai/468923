import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'fr' | 'nl'>('fr');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = {
    fr: ['Accueil', 'R?server', 'Galerie', 'Coffrets Cadeaux', '? Propos', 'Contact'],
    nl: ['Home', 'Reserveren', 'Galerij', 'Geschenkboxen', 'Over Ons', 'Contact']
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4 lg:px-8">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className={`font-playfair font-bold text-xl lg:text-2xl ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              PhotoInTheBox
            </span>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-8">
            {navItems[language].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className={`font-medium transition-colors relative group ${
                  isScrolled ? 'text-gray-700 hover:text-pink-600' : 'text-white hover:text-pink-300'
                }`}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLanguage(language === 'fr' ? 'nl' : 'fr')}
              className={`px-3 py-1 rounded-full border-2 ${
                isScrolled ? 'border-gray-700 text-gray-700' : 'border-white text-white'
              } font-medium transition-colors hover:bg-pink-500 hover:border-pink-500 hover:text-white`}
            >
              {language === 'fr' ? 'NL' : 'FR'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              {language === 'fr' ? 'R?server' : 'Reserveren'}
            </motion.button>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden flex flex-col space-y-1.5 ${isScrolled ? 'text-gray-900' : 'text-white'}`}
          >
            <span className={`block w-6 h-0.5 transition-all ${isScrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
            <span className={`block w-6 h-0.5 transition-all ${isScrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
            <span className={`block w-6 h-0.5 transition-all ${isScrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
          </motion.button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4"
            >
              <div className="flex flex-col space-y-4">
                {navItems[language].map((item, index) => (
                  <motion.a
                    key={item}
                    href="#"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`font-medium ${isScrolled ? 'text-gray-700' : 'text-white'} hover:text-pink-500 transition-colors`}
                  >
                    {item}
                  </motion.a>
                ))}
                <div className="flex space-x-3 pt-2">
                  <button
                    onClick={() => setLanguage(language === 'fr' ? 'nl' : 'fr')}
                    className={`px-4 py-2 rounded-full border-2 ${
                      isScrolled ? 'border-gray-700 text-gray-700' : 'border-white text-white'
                    } font-medium`}
                  >
                    {language === 'fr' ? 'NL' : 'FR'}
                  </button>
                  <button className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full">
                    {language === 'fr' ? 'R?server' : 'Reserveren'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
