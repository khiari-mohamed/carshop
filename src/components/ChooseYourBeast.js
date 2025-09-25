import React from 'react';
import { motion } from 'framer-motion';

const ChooseYourBeast = () => {
  const brands = [
    '/brands/brand-13.webp',
    '/brands/brand-14.webp',
    '/brands/brand-15.webp',
    '/brands/brand-16.webp',
    '/brands/brand-17.webp',
    '/brands/brand-18.webp',
    '/brands/brand-20.webp',
    '/brands/brand-21.webp',
    '/brands/brand-23.webp',
    '/brands/brand-24.webp',
    '/brands/brand-7.webp'
  ];

  return (
    <section className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-4xl font-bold mb-16 text-white text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          CHOOSE YOUR BEAST
        </motion.h2>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...brands, ...brands].map((brand, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 w-32 h-20 flex items-center justify-center"
              >
                <img
                  src={brand}
                  alt={`Brand ${index + 1}`}
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseYourBeast;