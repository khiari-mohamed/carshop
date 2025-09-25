import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiX, FiShare2, FiEye, FiStar, FiFilter, FiGrid, FiList } from 'react-icons/fi';

const WishlistPage = ({ wishlist, onRemoveFromWishlist, onAddToCart, onClose }) => {
  const [viewMode, setViewMode] = useState('grid');

  const [selectedCategory, setSelectedCategory] = useState('all');

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const categories = ['all', 'supercar', 'hypercar', 'luxury', 'sports'];

  const filteredWishlist = wishlist.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  );

  return (
    <div className="fixed inset-0 z-50 bg-primary overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <motion.div 
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-8 border-b border-white/10 space-y-4 sm:space-y-0"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-3 md:space-x-6">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25">
                <FiHeart className="text-white text-lg md:text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl md:text-4xl font-black text-white">MY WISHLIST</h1>
                <p className="text-white/60 text-sm md:text-base">{wishlist.length} dream cars saved</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 md:space-x-4">
            {/* View Mode Toggle */}
            <div className="hidden sm:flex bg-white/10 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 md:p-3 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-accent text-dark' : 'text-white/60 hover:text-white'}`}
              >
                <FiGrid className="text-sm md:text-base" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 md:p-3 rounded-lg transition-all ${viewMode === 'list' ? 'bg-accent text-dark' : 'text-white/60 hover:text-white'}`}
              >
                <FiList className="text-sm md:text-base" />
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors"
            >
              <FiX className="text-white text-lg md:text-xl" />
            </button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-8 border-b border-white/10 space-y-4 sm:space-y-0"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6">
            <div className="flex items-center space-x-2">
              <FiFilter className="text-white/60 text-sm md:text-base" />
              <span className="text-white/60 font-semibold text-sm md:text-base">Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-semibold transition-all text-sm md:text-base ${
                    selectedCategory === category
                      ? 'bg-accent text-dark'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {filteredWishlist.length === 0 ? (
            <motion.div 
              className="flex flex-col items-center justify-center h-full text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-32 h-32 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-full flex items-center justify-center mb-8">
                <FiHeart className="text-red-400 text-4xl" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Your wishlist is empty</h3>
              <p className="text-white/60 text-base md:text-lg mb-8">Start adding your dream cars to see them here</p>
              <button
                onClick={onClose}
                className="bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold py-4 px-8 rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all"
              >
                EXPLORE CARS
              </button>
            </motion.div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8' : 'space-y-4 md:space-y-6'}>
              <AnimatePresence>
                {filteredWishlist.map((car, index) => (
                  <motion.div
                    key={car.id}
                    layout
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.1 }}
                    className={viewMode === 'grid' ? 'group' : 'flex space-x-6 group'}
                  >
                    {viewMode === 'grid' ? (
                      // Grid View
                      <div className="glass-effect rounded-xl md:rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 group-hover:scale-105">
                        <div className="relative h-48 md:h-64">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                              <button className="p-3 glass-effect rounded-full hover:bg-white/20 transition-colors">
                                <FiEye className="text-white" />
                              </button>
                              <button className="p-3 glass-effect rounded-full hover:bg-white/20 transition-colors">
                                <FiShare2 className="text-white" />
                              </button>
                            </div>
                          </div>
                          <button
                            onClick={() => onRemoveFromWishlist(car.id)}
                            className="absolute top-2 right-2 md:top-4 md:right-4 w-8 h-8 md:w-10 md:h-10 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100"
                          >
                            <FiX className="text-white text-sm md:text-base" />
                          </button>
                          <div className="absolute top-2 left-2 md:top-4 md:left-4">
                            <span className="px-2 py-0.5 md:px-3 md:py-1 bg-accent text-dark text-xs font-bold rounded-full uppercase">
                              {car.category}
                            </span>
                          </div>
                        </div>
                        <div className="p-4 md:p-6">
                          <h3 className="text-lg md:text-xl font-bold text-white mb-2">{car.name}</h3>
                          <p className="text-white/70 text-xs md:text-sm mb-3 md:mb-4">{car.brand} • {car.year}</p>
                          <div className="flex items-center justify-between mb-3 md:mb-4">
                            <span className="text-lg md:text-2xl font-bold text-accent">{formatPrice(car.price)}</span>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <FiStar key={i} className="text-yellow-400 text-xs md:text-sm fill-current" />
                              ))}
                            </div>
                          </div>
                          <button
                            onClick={() => onAddToCart(car)}
                            className="w-full bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold py-2 md:py-3 rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all flex items-center justify-center space-x-2 text-sm md:text-base"
                          >
                            <FiShoppingCart className="text-sm md:text-base" />
                            <span>ADD TO CART</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      // List View
                      <div className="glass-effect rounded-xl md:rounded-2xl p-4 md:p-6 w-full hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300">
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                          <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                            <img
                              src={car.image}
                              alt={car.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3 md:mb-4">
                              <div>
                                <h3 className="text-lg md:text-2xl font-bold text-white mb-2">{car.name}</h3>
                                <p className="text-white/70 text-sm md:text-base">{car.brand} • {car.year}</p>
                              </div>
                              <button
                                onClick={() => onRemoveFromWishlist(car.id)}
                                className="w-8 h-8 md:w-10 md:h-10 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
                              >
                                <FiX className="text-white text-sm md:text-base" />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4 mb-3 md:mb-4">
                              <div className="text-white/80">
                                <span className="text-xs md:text-sm">Engine: </span>
                                <span className="font-semibold text-sm md:text-base">{car.specs?.engine || 'V8'}</span>
                              </div>
                              <div className="text-white/80">
                                <span className="text-xs md:text-sm">Power: </span>
                                <span className="font-semibold text-sm md:text-base">{car.specs?.horsepower || '500'} HP</span>
                              </div>
                            </div>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
                              <span className="text-xl md:text-3xl font-bold text-accent">{formatPrice(car.price)}</span>
                              <button
                                onClick={() => onAddToCart(car)}
                                className="bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold py-2 md:py-3 px-4 md:px-6 rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all flex items-center space-x-2 text-sm md:text-base"
                              >
                                <FiShoppingCart className="text-sm md:text-base" />
                                <span>ADD TO CART</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;