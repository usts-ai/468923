import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BookingSection: React.FC = () => {
  const [selectedSession, setSelectedSession] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');

  const sessionTypes = [
    { id: 'portrait', name: 'Portrait Individuel', duration: '1h', price: '150?', icon: '??' },
    { id: 'family', name: 'S?ance Famille', duration: '1h30', price: '200?', icon: '???????????' },
    { id: 'maternity', name: 'Maternit? & Nouveau-n?', duration: '2h', price: '250?', icon: '??' },
    { id: 'event', name: '?v?nement', duration: '3h+', price: 'Sur devis', icon: '??' }
  ];

  const availableSlots = [
    { date: '2024-11-15', time: '10:00', available: true },
    { date: '2024-11-15', time: '14:00', available: true },
    { date: '2024-11-16', time: '11:00', available: false },
    { date: '2024-11-16', time: '15:00', available: true },
    { date: '2024-11-17', time: '10:00', available: true },
    { date: '2024-11-17', time: '13:00', available: true }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-white">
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
            R?servez Votre S?ance
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mb-6"
          />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Choisissez le type de s?ance et votre cr?neau pr?f?r? en quelques clics
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-semibold text-2xl text-gray-900 mb-6">Type de s?ance</h3>
              <div className="space-y-4">
                {sessionTypes.map((session, index) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedSession(session.id)}
                    className={`p-6 rounded-xl cursor-pointer transition-all ${
                      selectedSession === session.id
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-xl'
                        : 'bg-white text-gray-900 shadow-md hover:shadow-lg'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <motion.div
                          animate={selectedSession === session.id ? { rotate: [0, 360] } : {}}
                          transition={{ duration: 0.5 }}
                          className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${
                            selectedSession === session.id ? 'bg-white/20' : 'bg-gradient-to-br from-pink-100 to-purple-100'
                          }`}
                        >
                          {session.icon}
                        </motion.div>
                        <div>
                          <h4 className="font-semibold text-lg mb-1">{session.name}</h4>
                          <p className={`text-sm ${selectedSession === session.id ? 'text-white/80' : 'text-gray-500'}`}>
                            Dur?e: {session.duration}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-xl">{session.price}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-semibold text-2xl text-gray-900 mb-6">Cr?neaux disponibles</h3>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="grid grid-cols-1 gap-3">
                  {availableSlots.map((slot, index) => (
                    <motion.button
                      key={`${slot.date}-${slot.time}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={slot.available ? { scale: 1.02, x: 5 } : {}}
                      whileTap={slot.available ? { scale: 0.98 } : {}}
                      disabled={!slot.available}
                      onClick={() => setSelectedDate(`${slot.date}-${slot.time}`)}
                      className={`p-4 rounded-lg text-left transition-all ${
                        selectedDate === `${slot.date}-${slot.time}`
                          ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg'
                          : slot.available
                          ? 'bg-gray-50 hover:bg-gray-100 text-gray-900 border-2 border-gray-200'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{new Date(slot.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                          <p className={`text-sm mt-1 ${selectedDate === `${slot.date}-${slot.time}` ? 'text-white/80' : 'text-gray-500'}`}>
                            {slot.time}
                          </p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          selectedDate === `${slot.date}-${slot.time}`
                            ? 'bg-white/20 text-white'
                            : slot.available
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {slot.available ? 'Disponible' : 'Complet'}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  disabled={!selectedSession || !selectedDate}
                  className={`w-full mt-6 py-4 rounded-full font-semibold text-lg transition-all ${
                    selectedSession && selectedDate
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg hover:shadow-xl'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Confirmer ma r?servation
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 max-w-2xl mx-auto">
            <p className="text-gray-600 text-sm leading-relaxed">
              ?? <strong>Bon ? savoir :</strong> Une fois votre r?servation confirm?e, vous recevrez un email avec tous les d?tails de votre s?ance et un lien s?curis? pour acc?der ? votre galerie priv?e apr?s la s?ance.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
