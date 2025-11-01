import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sophie Martin',
      role: 'S?ance Famille',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      text: 'Une exp?rience exceptionnelle ! Le photographe a su capturer l\'essence de notre famille avec une sensibilit? remarquable. Les photos sont magnifiques et la galerie en ligne est tr?s pratique.',
      rating: 5
    },
    {
      name: 'Thomas Dubois',
      role: 'Portrait Professionnel',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      text: 'Photos professionnelles de haute qualit? pour mon profil LinkedIn. Le processus de r?servation ?tait simple et le r?sultat d?passe mes attentes. Je recommande vivement !',
      rating: 5
    },
    {
      name: 'Marie Leclerc',
      role: 'Maternit?',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      text: 'Les photos de ma grossesse sont absolument sublimes. L\'?quipe est douce, patiente et professionnelle. Un moment inoubliable immortalis? avec art.',
      rating: 5
    },
    {
      name: 'Lucas Bernard',
      role: 'Coffret Cadeau',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      text: 'J\'ai offert un coffret cadeau ? ma femme et elle ?tait ravie ! La facilit? d\'utilisation du site et la qualit? des photos sont remarquables.',
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl"></div>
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
            className="font-playfair font-bold text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4"
          >
            T?moignages Clients
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mb-6"
          />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Ce que nos clients disent de leur exp?rience
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          <div className="relative h-[500px] md:h-[400px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center"
              >
                <div className="w-full bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-8 lg:p-12">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                      className="relative flex-shrink-0"
                    >
                      <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden ring-4 ring-pink-500/30">
                        <img
                          src={testimonials[currentIndex].image}
                          alt={testimonials[currentIndex].name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg"
                      >
                        &quot;
                      </motion.div>
                    </motion.div>

                    <div className="flex-1 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start mb-4">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 * i }}
                            className="text-yellow-400 text-xl"
                          >
                            ?
                          </motion.span>
                        ))}
                      </div>

                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-gray-700 text-lg lg:text-xl leading-relaxed mb-6 italic"
                      >
                        {testimonials[currentIndex].text}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        <h4 className="font-semibold text-xl text-gray-900">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-pink-600 font-medium">
                          {testimonials[currentIndex].role}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
            >
              ?
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'w-8 bg-gradient-to-r from-pink-500 to-purple-600'
                      : 'w-3 bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
            >
              ?
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 bg-gradient-to-r from-pink-50 to-purple-50 px-8 py-6 rounded-2xl">
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="font-bold text-4xl text-transparent bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text mb-2"
              >
                500+
              </motion.div>
              <p className="text-gray-600 text-sm">Clients satisfaits</p>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-bold text-4xl text-transparent bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text mb-2"
              >
                4.9/5
              </motion.div>
              <p className="text-gray-600 text-sm">Note moyenne</p>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="font-bold text-4xl text-transparent bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text mb-2"
              >
                98%
              </motion.div>
              <p className="text-gray-600 text-sm">Recommandations</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
