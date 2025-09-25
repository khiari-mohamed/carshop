import React from 'react';
import { motion } from 'framer-motion';

const CarServices = () => {
  const services = [
    {
      id: 1,
      icon: '/servce/headlight2.svg',
      title: 'Headlight Services',
      items: [
        'LED Conversion',
        'Headlight Restoration',
        'Bulb Replacement',
        'Alignment & Calibration'
      ]
    },
    {
      id: 2,
      icon: '/servce/brake2.svg',
      title: 'Brake System',
      items: [
        'Brake Pad Replacement',
        'Disc Rotor Service',
        'Brake Fluid Change',
        'Performance Upgrades'
      ]
    },
    {
      id: 3,
      icon: '/servce/car-wheel2.svg',
      title: 'Wheel Services',
      items: [
        'Tire Installation',
        'Wheel Balancing',
        'Alignment Service',
        'Tire Rotation'
      ]
    },
    {
      id: 4,
      icon: '/servce/suspension2.svg',
      title: 'Suspension',
      items: [
        'Shock Absorbers',
        'Strut Replacement',
        'Spring Service',
        'Performance Tuning'
      ]
    },
    {
      id: 5,
      icon: '/servce/audio-system2.svg',
      title: 'Audio System',
      items: [
        'Sound System Install',
        'Speaker Upgrades',
        'Amplifier Setup',
        'Custom Integration'
      ]
    },
    {
      id: 6,
      icon: '/servce/rims2.svg',
      title: 'Custom Rims',
      items: [
        'Alloy Wheel Install',
        'Custom Designs',
        'Rim Repair',
        'Performance Wheels'
      ]
    }
  ];

  return (
    <section className="py-16 px-8 bg-primary">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-4xl font-bold mb-16 text-white text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          OUR CAR SERVICES
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="bg-primary rounded-xl p-8 text-center hover:scale-105 transition-transform duration-300"
              style={{ minWidth: '250px' }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Icon */}
              <div className="mb-4 flex justify-center">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-16 h-16"
                  style={{ filter: 'brightness(0) saturate(100%) invert(77%) sepia(97%) saturate(1398%) hue-rotate(359deg) brightness(102%) contrast(103%)' }}
                />
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-3 leading-tight">
                {service.title}
              </h3>
              
              {/* Service List */}
              <ul className="space-y-2">
                {service.items.map((item, itemIndex) => (
                  <li 
                    key={itemIndex}
                    className="text-gray-300 text-sm leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarServices;