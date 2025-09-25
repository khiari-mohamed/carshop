import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiEye, FiZap } from 'react-icons/fi';
import { RiSpeedLine, RiGasStationLine } from 'react-icons/ri';
import QuickView from './QuickView';

const CarCard = ({ car, onAddToCart, onAddToWishlist }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div 
      className="car-card group cursor-pointer"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-xl mb-6">
        <div className="aspect-w-16 aspect-h-9 bg-white/10 rounded-xl">
          <img
            src={car.image}
            alt={car.name}
            className={`w-full h-64 object-cover rounded-xl transition-all duration-700 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-white/10 animate-pulse rounded-xl flex items-center justify-center">
              <div className="text-white/50">Loading...</div>
            </div>
          )}
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl">
          <div className="absolute bottom-4 left-4 right-4 flex justify-between">
            <motion.button
              className="p-3 glass-effect rounded-full hover:bg-white/20"
              onClick={() => setShowQuickView(true)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiEye className="text-white text-lg" />
            </motion.button>
            <motion.button
              className={`p-3 glass-effect rounded-full transition-colors ${
                isLiked ? 'text-red-500' : 'text-white hover:text-red-400'
              }`}
              onClick={() => {
                setIsLiked(!isLiked);
                if (!isLiked) {
                  onAddToWishlist(car);
                }
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiHeart className={`text-lg ${isLiked ? 'fill-current' : ''}`} />
            </motion.button>
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-accent text-dark text-xs font-bold rounded-full uppercase">
            {car.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {/* Title & Brand */}
        <div>
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-accent transition-colors">
            {car.name}
          </h3>
          <p className="text-white/70 text-sm font-medium">{car.brand} • {car.year}</p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center space-x-2 text-white/80">
            <FiZap className="text-accent" />
            <span className="text-sm">{car.specs.horsepower} HP</span>
          </div>
          <div className="flex items-center space-x-2 text-white/80">
            <RiSpeedLine className="text-accent" />
            <span className="text-sm">{car.specs.topSpeed}</span>
          </div>
          <div className="flex items-center space-x-2 text-white/80">
            <RiGasStationLine className="text-accent" />
            <span className="text-sm">{car.specs.engine}</span>
          </div>
          <div className="flex items-center space-x-2 text-white/80">
            <span className="text-accent">⚡</span>
            <span className="text-sm">{car.specs.acceleration}</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-4 border-t border-white/20">
          <div>
            <div className="text-2xl font-bold text-white">
              {formatPrice(car.price)}
            </div>
            <div className="text-white/60 text-sm">Starting price</div>
          </div>
          
          <motion.button
            className="p-3 bg-accent text-dark rounded-full hover:bg-accent/90 transition-colors"
            onClick={() => onAddToCart(car)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiShoppingCart className="text-lg" />
          </motion.button>
        </div>
      </div>
      
      {/* QuickView Modal */}
      {showQuickView && createPortal(
        <QuickView
          car={car}
          isOpen={showQuickView}
          onClose={() => setShowQuickView(false)}
          onAddToCart={onAddToCart}
          onAddToWishlist={onAddToWishlist}
        />,
        document.body
      )}
    </motion.div>
  );
};

export default CarCard;