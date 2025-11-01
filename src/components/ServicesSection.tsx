import React from 'react';
import { motion } from 'framer-motion';

const ServicesSection: React.FC = () => {
  const services = [
    {
      title: 'R?servation Multi-Agenda',
      description: 'R?servez facilement votre s?ance photo selon vos disponibilit?s et le type de session souhait?.',
      icon: '??',
      image: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&q=80',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Galerie S?curis?e',
      description: 'Consultez et s?lectionnez vos photos pr?f?r?es dans un espace priv? et s?curis? avec acc?s personnalis?.',
      icon: '??',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      title: 'Coffrets Cadeaux',
      description: 'Offrez une exp?rience unique avec nos coffrets photo personnalisables, avec ou sans code d\'activation.',
      icon: '??',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Boutique WooCommerce',
      description: 'Achetez vos tirages, albums et produits d?riv?s directement en ligne avec livraison s?curis?e.',
      icon: '??',
      image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=600&q=80',
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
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
            className="font-playfair font-bold text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4"
          >
            Nos Services
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mb-6"
          />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Une plateforme compl?te pour g?rer vos s?ances photo, consulter vos images et commander vos produits
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-60 group-hover:opacity-40 transition-opacity`} />
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="absolute top-4 right-4 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl shadow-lg"
                >
                  {service.icon}
                </motion.div>
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-xl text-gray-900 mb-3 group-hover:text-pink-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                  className={`h-1 bg-gradient-to-r ${service.gradient} mt-4 rounded-full`}
                />

                <motion.button
                  whileHover={{ x: 5 }}
                  className="mt-4 text-pink-600 font-medium text-sm flex items-center group/btn"
                >
                  En savoir plus
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-2"
                  >
                    ?
                  </motion.span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full shadow-lg text-lg"
          >
            D?couvrir tous nos services
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
