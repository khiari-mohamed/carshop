import React from 'react';
import { motion } from 'framer-motion';
import CarCard from './CarCard';

const CarGrid = ({ cars, onAddToCart, onAddToWishlist }) => {
  return (
    <section className="py-20 px-4" id="cars">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {cars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
            >
              <CarCard car={car} onAddToCart={onAddToCart} onAddToWishlist={onAddToWishlist} />
            </motion.div>
          ))}
        </motion.div>

        {cars.length === 0 && (
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-6xl mb-4">🚗</div>
            <h3 className="text-2xl font-bold text-white mb-2">No Cars Found</h3>
            <p className="text-white/70">Try selecting a different category</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CarGrid;