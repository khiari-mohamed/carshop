import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag } from 'react-icons/fi';

const ShoppingCart = ({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Cart Sidebar */}
          <motion.div
            className="fixed right-0 top-0 h-full w-full sm:w-[400px] lg:w-[480px] bg-gradient-to-b from-[#0a0e13] to-[#1a1f26] shadow-2xl z-50 border-l border-accent/20 flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 lg:p-6 border-b border-white/10">
              <div className="flex items-center space-x-2 lg:space-x-3">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-accent/20 rounded-full flex items-center justify-center">
                  <FiShoppingBag className="text-accent text-base lg:text-lg" />
                </div>
                <div>
                  <h2 className="text-lg lg:text-xl font-bold text-white">Shopping Cart</h2>
                  <p className="text-white/60 text-xs lg:text-sm">{cart.length} items</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 lg:w-10 lg:h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <FiX className="text-white text-base lg:text-lg" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-3 lg:space-y-4 max-h-[calc(100vh-280px)] lg:max-h-[calc(100vh-300px)]">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 lg:h-64 text-center">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <FiShoppingBag className="text-white/40 text-xl lg:text-2xl" />
                  </div>
                  <h3 className="text-white font-semibold mb-2 text-sm lg:text-base">Your cart is empty</h3>
                  <p className="text-white/60 text-xs lg:text-sm">Add some luxury cars to get started</p>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    className="glass-effect rounded-xl p-4 group"
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className="flex space-x-3 lg:space-x-4">
                      {/* Car Image */}
                      <div className="w-16 h-12 lg:w-20 lg:h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      
                      {/* Car Details */}
                      <div className="flex-1">
                        <h4 className="text-white font-semibold text-xs lg:text-sm mb-1">{item.name}</h4>
                        <p className="text-white/60 text-xs mb-2">{item.brand} • {item.year}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-accent font-bold">{formatPrice(item.price)}</span>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-1 lg:space-x-2">
                            <button
                              onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="w-6 h-6 lg:w-7 lg:h-7 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                            >
                              <FiMinus className="text-white text-xs" />
                            </button>
                            <span className="text-white font-semibold text-xs lg:text-sm w-6 lg:w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 lg:w-7 lg:h-7 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                            >
                              <FiPlus className="text-white text-xs" />
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="w-6 h-6 lg:w-8 lg:h-8 bg-red-500/20 hover:bg-red-500/30 rounded-full flex items-center justify-center transition-colors opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                      >
                        <FiTrash2 className="text-red-400 text-xs lg:text-sm" />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-4 lg:p-6 border-t border-white/10 space-y-3 lg:space-y-4">
                {/* Subtotal */}
                <div className="flex justify-between items-center">
                  <span className="text-white/80 text-sm lg:text-base">Subtotal</span>
                  <span className="text-white font-semibold text-sm lg:text-base">{formatPrice(total)}</span>
                </div>
                
                {/* Tax */}
                <div className="flex justify-between items-center">
                  <span className="text-white/80 text-sm lg:text-base">Tax (8.5%)</span>
                  <span className="text-white font-semibold text-sm lg:text-base">{formatPrice(total * 0.085)}</span>
                </div>
                
                {/* Total */}
                <div className="flex justify-between items-center pt-3 lg:pt-4 border-t border-white/10">
                  <span className="text-lg lg:text-xl font-bold text-white">Total</span>
                  <span className="text-xl lg:text-2xl font-bold text-accent">{formatPrice(total * 1.085)}</span>
                </div>
                
                {/* Checkout Button */}
                <motion.button
                  onClick={onCheckout}
                  className="w-full bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold py-3 lg:py-4 rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 text-sm lg:text-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  PROCEED TO CHECKOUT
                </motion.button>
                
                {/* Continue Shopping */}
                <button
                  onClick={onClose}
                  className="w-full text-white/80 hover:text-white font-semibold py-2 transition-colors text-sm lg:text-base"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ShoppingCart;