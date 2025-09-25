import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiHeart, FiShoppingCart, FiZap, FiShare2 } from 'react-icons/fi';
import { RiSpeedLine, RiGasStationLine } from 'react-icons/ri';

const QuickView = ({ car, isOpen, onClose, onAddToCart, onAddToWishlist }) => {
  if (!car) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            className="relative bg-gradient-to-br from-[#0a0e13] to-[#1a1f26] rounded-2xl shadow-2xl border border-accent/20 flex flex-col m-4"
            style={{ width: '90vw', maxWidth: '1200px', height: '90vh' }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10 flex-shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                    <FiZap className="text-accent" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Quick View</h2>
                    <p className="text-white/60 text-sm">Premium Car Details</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  <FiX className="text-white" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                  {/* Left: Image */}
                  <div className="relative bg-white/5">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-accent text-dark text-xs font-bold rounded-full uppercase">
                        {car.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <button className="w-8 h-8 bg-black/50 backdrop-blur-sm hover:bg-black/70 rounded-full flex items-center justify-center transition-colors">
                        <FiHeart className="text-white text-sm" />
                      </button>
                      <button className="w-8 h-8 bg-black/50 backdrop-blur-sm hover:bg-black/70 rounded-full flex items-center justify-center transition-colors">
                        <FiShare2 className="text-white text-sm" />
                      </button>
                    </div>
                  </div>

                  {/* Right: Details */}
                  <div className="p-6 overflow-y-auto space-y-4">
                    {/* Title & Brand */}
                    <div>
                      <h1 className="text-2xl font-black text-white mb-1">{car.name}</h1>
                      <p className="text-accent font-semibold">{car.brand} • {car.year}</p>
                    </div>

                    {/* Price */}
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="text-center">
                        <div className="text-2xl font-black text-accent mb-1">
                          {formatPrice(car.price)}
                        </div>
                        <p className="text-white/60 text-sm">Starting Price</p>
                      </div>
                    </div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center space-x-2 mb-1">
                          <FiZap className="text-accent text-sm" />
                          <span className="text-white/80 text-xs font-semibold">Power</span>
                        </div>
                        <div className="text-white font-bold text-sm">{car.specs.horsepower} HP</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center space-x-2 mb-1">
                          <RiSpeedLine className="text-accent text-sm" />
                          <span className="text-white/80 text-xs font-semibold">Top Speed</span>
                        </div>
                        <div className="text-white font-bold text-sm">{car.specs.topSpeed}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center space-x-2 mb-1">
                          <RiGasStationLine className="text-accent text-sm" />
                          <span className="text-white/80 text-xs font-semibold">Engine</span>
                        </div>
                        <div className="text-white font-bold text-xs">{car.specs.engine}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-accent text-sm">⚡</span>
                          <span className="text-white/80 text-xs font-semibold">0-100km/h</span>
                        </div>
                        <div className="text-white font-bold text-sm">{car.specs.acceleration}</div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <motion.button
                        onClick={() => {
                          onAddToCart(car);
                          onClose();
                        }}
                        className="w-full bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-accent/25 transition-all flex items-center justify-center space-x-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <FiShoppingCart className="text-sm" />
                        <span>ADD TO CART</span>
                      </motion.button>
                      
                      <motion.button
                        onClick={() => {
                          onAddToWishlist(car);
                          onClose();
                        }}
                        className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center space-x-2 border border-white/20"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <FiHeart className="text-sm" />
                        <span>ADD TO WISHLIST</span>
                      </motion.button>
                    </div>

                    {/* Features */}
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <h3 className="text-white font-bold mb-2 text-sm">Premium Features</h3>
                      <div className="grid grid-cols-1 gap-1 text-xs">
                        <div className="flex items-center space-x-2 text-white/80">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                          <span>Carbon Fiber Body</span>
                        </div>
                        <div className="flex items-center space-x-2 text-white/80">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                          <span>Premium Interior</span>
                        </div>
                        <div className="flex items-center space-x-2 text-white/80">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                          <span>Advanced Safety</span>
                        </div>
                        <div className="flex items-center space-x-2 text-white/80">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                          <span>Sport Suspension</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickView;