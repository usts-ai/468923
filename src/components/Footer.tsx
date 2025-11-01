import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          <motion.div variants={itemVariants}>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="font-playfair font-bold text-xl">PhotoInTheBox</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Studio photo professionnel ? Bruxelles. Immortalisez vos moments pr?cieux avec ?l?gance et cr?ativit?.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'twitter', 'linkedin'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors"
                >
                  <span className="text-white text-sm font-semibold uppercase">{social[0]}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="font-semibold text-lg mb-4 text-pink-400">Liens Rapides</h3>
            <ul className="space-y-2">
              {['Accueil', 'R?server une s?ance', 'Galerie photos', 'Coffrets cadeaux', '? propos', 'Blog'].map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-pink-400 transition-colors text-sm flex items-center group"
                  >
                    <span className="mr-2 text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity">?</span>
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="font-semibold text-lg mb-4 text-pink-400">Nos Services</h3>
            <ul className="space-y-2">
              {[
                'S?ances portrait',
                'Photos de famille',
                'Maternit? & nouveau-n?',
                'Photos ?v?nementielles',
                'Photos professionnelles',
                'Retouche photo'
              ].map((service) => (
                <li key={service}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-pink-400 transition-colors text-sm flex items-center group"
                  >
                    <span className="mr-2 text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity">?</span>
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="font-semibold text-lg mb-4 text-pink-400">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <motion.li whileHover={{ x: 5 }} className="flex items-start">
                <span className="text-pink-500 mr-2">??</span>
                <span>123 Avenue Louise, 1050 Bruxelles, Belgique</span>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-start">
                <span className="text-pink-500 mr-2">??</span>
                <span>+32 2 123 45 67</span>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-start">
                <span className="text-pink-500 mr-2">??</span>
                <span>contact@photointhebox.be</span>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-start">
                <span className="text-pink-500 mr-2">??</span>
                <span>Lun - Sam: 9h - 19h<br />Dimanche: Sur rendez-vous</span>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <p className="text-gray-400 text-sm text-center md:text-left">
            ? 2024 PhotoInTheBox. Tous droits r?serv?s.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
            {['Mentions l?gales', 'Politique de confidentialit?', 'CGV', 'Cookies'].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ color: '#ec4899' }}
                className="hover:text-pink-400 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
