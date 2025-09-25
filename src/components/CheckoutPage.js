import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCreditCard, FiLock, FiCheck, FiTruck, FiShield } from 'react-icons/fi';

const CheckoutPage = ({ cart, onBack, onOrderComplete }) => {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.085;
  const total = subtotal + tax;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onOrderComplete();
  };

  return (
    <div className="min-h-screen bg-primary py-8 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div 
          className="flex items-center mb-6 md:mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors mr-4 md:mr-8"
          >
            <FiArrowLeft className="text-base md:text-lg" />
            <span className="text-sm md:text-base">Back to Cart</span>
          </button>
          <h1 className="text-2xl md:text-4xl font-bold text-white">Checkout</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-12">
          {/* Left: Forms */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            
            {/* Contact Information */}
            <motion.div 
              className="glass-effect rounded-xl lg:rounded-2xl p-4 md:p-6 lg:p-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-lg md:text-2xl font-bold text-white mb-4 md:mb-6 flex items-center">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-accent rounded-full flex items-center justify-center mr-2 md:mr-3 text-dark font-bold text-xs md:text-sm">1</div>
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                />
                <div></div>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                />
              </div>
            </motion.div>

            {/* Shipping Address */}
            <motion.div 
              className="glass-effect rounded-xl lg:rounded-2xl p-4 md:p-6 lg:p-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-lg md:text-2xl font-bold text-white mb-4 md:mb-6 flex items-center">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-accent rounded-full flex items-center justify-center mr-2 md:mr-3 text-dark font-bold text-xs md:text-sm">2</div>
                Shipping Address
              </h2>
              <div className="space-y-4 md:space-y-6">
                <input
                  type="text"
                  name="address"
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                  />
                </div>
              </div>
            </motion.div>

            {/* Payment Information */}
            <motion.div 
              className="glass-effect rounded-xl lg:rounded-2xl p-4 md:p-6 lg:p-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-lg md:text-2xl font-bold text-white mb-4 md:mb-6 flex items-center">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-accent rounded-full flex items-center justify-center mr-2 md:mr-3 text-dark font-bold text-xs md:text-sm">3</div>
                Payment Information
                <FiLock className="ml-2 text-accent text-sm md:text-base" />
              </h2>
              <div className="space-y-4 md:space-y-6">
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  <input
                    type="text"
                    name="expiryDate"
                    placeholder="MM/YY"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                  />
                  <div className="hidden md:block"></div>
                </div>
                <input
                  type="text"
                  name="nameOnCard"
                  placeholder="Name on Card"
                  value={formData.nameOnCard}
                  onChange={handleInputChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm md:text-base"
                />
              </div>
            </motion.div>
          </div>

          {/* Right: Order Summary */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="glass-effect rounded-xl lg:rounded-2xl p-4 md:p-6 lg:p-8 lg:sticky lg:top-8">
              <h2 className="text-lg md:text-2xl font-bold text-white mb-4 md:mb-6">Order Summary</h2>
              
              {/* Cart Items */}
              <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex space-x-3 md:space-x-4">
                    <div className="w-12 h-10 md:w-16 md:h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-xs md:text-sm">{item.name}</h4>
                      <p className="text-white/60 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-accent font-bold text-xs md:text-sm">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Pricing */}
              <div className="space-y-2 md:space-y-3 border-t border-white/10 pt-4 md:pt-6">
                <div className="flex justify-between text-white/80 text-sm md:text-base">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-white/80 text-sm md:text-base">
                  <span>Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-white/80 text-sm md:text-base">
                  <span>Shipping</span>
                  <span className="text-green-400">FREE</span>
                </div>
                <div className="flex justify-between text-lg md:text-xl font-bold text-white border-t border-white/10 pt-2 md:pt-3">
                  <span>Total</span>
                  <span className="text-accent">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Security Features */}
              <div className="mt-4 md:mt-6 space-y-2 md:space-y-3">
                <div className="flex items-center space-x-2 text-white/80 text-xs md:text-sm">
                  <FiShield className="text-green-400" />
                  <span>SSL Encrypted Payment</span>
                </div>
                <div className="flex items-center space-x-2 text-white/80 text-xs md:text-sm">
                  <FiTruck className="text-accent" />
                  <span>Free Premium Delivery</span>
                </div>
                <div className="flex items-center space-x-2 text-white/80 text-xs md:text-sm">
                  <FiCheck className="text-green-400" />
                  <span>30-Day Money Back Guarantee</span>
                </div>
              </div>

              {/* Place Order Button */}
              <motion.button
                onClick={handleSubmit}
                className="w-full mt-6 md:mt-8 bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold py-3 md:py-4 rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 flex items-center justify-center space-x-2 text-sm md:text-base"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FiCreditCard className="text-sm md:text-base" />
                <span>PLACE ORDER</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;