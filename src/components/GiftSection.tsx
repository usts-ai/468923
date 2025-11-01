import React from 'react';
import { motion } from 'framer-motion';

const GiftSection: React.FC = () => {
  const giftBoxes = [
    {
      name: 'Coffret D?couverte',
      price: '120?',
      features: ['S?ance photo 45 min', '5 photos retouch?es', 'Galerie priv?e 30 jours', 'Code activation inclus'],
      color: 'from-pink-400 to-rose-500',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80'
    },
    {
      name: 'Coffret Premium',
      price: '250?',
      features: ['S?ance photo 1h30', '15 photos retouch?es', 'Album photo 20x30cm', 'Galerie priv?e 60 jours', 'Tirage 40x60cm offert'],
      color: 'from-purple-500 to-indigo-600',
      image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&q=80',
      popular: true
    },
    {
      name: 'Coffret Prestige',
      price: '450?',
      features: ['S?ance photo 2h', '30 photos retouch?es', 'Album premium 30x40cm', 'Galerie priv?e illimit?e', '3 tirages grand format', 'Coffret luxe personnalis?'],
      color: 'from-amber-500 to-orange-600',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="font-playfair font-bold text-4xl md:text-5xl lg:text-6xl mb-4"
          >
            Coffrets Cadeaux
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-pink-400 to-purple-500 mx-auto mb-6"
          />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Offrez une exp?rience photo unique avec nos coffrets personnalisables
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-8">
          {giftBoxes.map((box, index) => (
            <motion.div
              key={box.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl ${
                box.popular ? 'ring-2 ring-pink-500 lg:scale-105' : ''
              }`}
            >
              {box.popular && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-4 right-4 z-20"
                >
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    ? Populaire
                  </div>
                </motion.div>
              )}

              <div className="relative h-48 overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  src={box.image}
                  alt={box.name}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${box.color} opacity-60`}></div>
              </div>

              <div className="p-6 lg:p-8">
                <h3 className="font-playfair font-bold text-2xl lg:text-3xl mb-2">{box.name}</h3>
                <motion.div
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="flex items-baseline mb-6"
                >
                  <span className={`text-5xl font-bold bg-gradient-to-r ${box.color} bg-clip-text text-transparent`}>
                    {box.price.replace('?', '')}
                  </span>
                  <span className="text-2xl text-gray-400 ml-1">?</span>
                </motion.div>

                <ul className="space-y-3 mb-8">
                  {box.features.map((feature, idx) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + idx * 0.05 }}
                      className="flex items-start text-gray-300 text-sm"
                    >
                      <motion.span
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="text-pink-400 mr-2 mt-0.5"
                      >
                        ?
                      </motion.span>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-full font-semibold shadow-lg transition-all ${
                    box.popular
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white/20'
                  }`}
                >
                  Commander ce coffret
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto border border-white/10">
            <h4 className="font-semibold text-2xl mb-4">Coffret personnalis?</h4>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Vous souhaitez cr?er un coffret sur mesure ? Contactez-nous pour une offre personnalis?e adapt?e ? vos besoins et votre budget.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all"
            >
              Cr?er mon coffret
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GiftSection;
