import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1529420705456-b6c6bb41f4bb?w=800&q=80', category: 'portrait', title: 'Portrait ?l?gant' },
    { id: 2, url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80', category: 'family', title: 'Famille Heureuse' },
    { id: 3, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', category: 'maternity', title: 'Maternit? Douce' },
    { id: 4, url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80', category: 'event', title: '?v?nement Sp?cial' },
    { id: 5, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', category: 'portrait', title: 'Portrait Professionnel' },
    { id: 6, url: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=800&q=80', category: 'family', title: 'Moments en Famille' },
    { id: 7, url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80', category: 'portrait', title: 'Portrait Naturel' },
    { id: 8, url: 'https://images.unsplash.com/photo-1516733968668-dbdce39c4651?w=800&q=80', category: 'maternity', title: 'Attente Magique' }
  ];

  const categories = [
    { id: 'all', label: 'Tous', icon: '???' },
    { id: 'portrait', label: 'Portraits', icon: '??' },
    { id: 'family', label: 'Famille', icon: '???????????' },
    { id: 'maternity', label: 'Maternit?', icon: '??' },
    { id: 'event', label: '?v?nements', icon: '??' }
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="font-playfair font-bold text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4"
          >
            Notre Galerie
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mb-6"
          />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            D?couvrez quelques-unes de nos plus belles r?alisations
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat, index) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(image.id)}
                className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg aspect-square"
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-4"
                >
                  <div className="text-white">
                    <h4 className="font-semibold text-lg mb-1">{image.title}</h4>
                    <motion.p
                      initial={{ x: -20, opacity: 0 }}
                      whileHover={{ x: 0, opacity: 1 }}
                      className="text-sm text-gray-300 flex items-center"
                    >
                      Voir en d?tail
                      <span className="ml-2">?</span>
                    </motion.p>
                  </div>
                </motion.div>
                <motion.div
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.2, rotate: 90 }}
                >
                  <span className="text-pink-600 text-xl">+</span>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full"
              >
                <img
                  src={images.find(img => img.id === selectedImage)?.url}
                  alt="Vue d?taill?e"
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 text-2xl shadow-lg"
                >
                  ?
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full shadow-lg text-lg"
          >
            Voir toute la galerie
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
