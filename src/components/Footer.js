import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiTwitter, FiFacebook, FiSend, FiAward, FiShield, FiTruck, FiCreditCard } from 'react-icons/fi';
import { RiCarLine } from 'react-icons/ri';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e13] via-[#1a1f26] to-[#0a0e13]"></div>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-red-500/5 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
      </div>
      
      {/* Newsletter Section */}
      <div className="relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <motion.div 
            className="text-center mb-6 md:mb-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">STAY IN THE FAST LANE</h3>
            <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto">
              Get exclusive access to new arrivals, special offers, and automotive insights delivered to your inbox.
            </p>
          </motion.div>
          
          <motion.form 
            onSubmit={handleNewsletterSubmit}
            className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 sm:gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors text-sm"
              required
            />
            <motion.button
              type="submit"
              className="px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold rounded-lg hover:shadow-lg hover:shadow-accent/25 transition-all flex items-center justify-center space-x-2 text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiSend className="text-sm" />
              <span>SUBSCRIBE</span>
            </motion.button>
          </motion.form>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 py-8 md:py-12">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-3 md:space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-accent to-[#0099cc] rounded-lg flex items-center justify-center">
                <RiCarLine className="text-lg md:text-xl text-dark" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">ELITE MOTORS</h3>
            </div>
            <p className="text-white/70 leading-relaxed max-w-md text-xs md:text-sm">
              The world's premier destination for luxury supercars and automotive excellence. 
              Where dreams meet reality on four wheels.
            </p>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-2 md:gap-3 max-w-sm">
              <div className="flex items-center space-x-2 text-white/80">
                <FiAward className="text-accent text-xs md:text-sm" />
                <span className="text-xs">Certified Dealer</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <FiShield className="text-accent text-xs md:text-sm" />
                <span className="text-xs">Secure Purchase</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <FiTruck className="text-accent text-xs md:text-sm" />
                <span className="text-xs">Global Delivery</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <FiCreditCard className="text-accent text-xs md:text-sm" />
                <span className="text-xs">Flexible Payment</span>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex space-x-2 md:space-x-3">
              <motion.a 
                href="#" 
                className="p-1.5 md:p-2 bg-white/10 hover:bg-accent/20 rounded-lg transition-all group"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <FiInstagram className="text-white group-hover:text-accent transition-colors text-sm" />
              </motion.a>
              <motion.a 
                href="#" 
                className="p-1.5 md:p-2 bg-white/10 hover:bg-accent/20 rounded-lg transition-all group"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <FiTwitter className="text-white group-hover:text-accent transition-colors text-sm" />
              </motion.a>
              <motion.a 
                href="#" 
                className="p-1.5 md:p-2 bg-white/10 hover:bg-accent/20 rounded-lg transition-all group"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <FiFacebook className="text-white group-hover:text-accent transition-colors text-sm" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 md:space-y-4">
            <h4 className="text-base md:text-lg font-bold text-white">EXPLORE</h4>
            <ul className="space-y-2">
              {['Home', 'Inventory', 'Services', 'Financing', 'About Us', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`}
                    className="text-white/70 hover:text-accent transition-colors hover:translate-x-1 inline-block text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3 md:space-y-4">
            <h4 className="text-base md:text-lg font-bold text-white">CATEGORIES</h4>
            <ul className="space-y-2">
              {['Supercars', 'Hypercars', 'Luxury Sedans', 'Sports Cars', 'Electric Vehicles', 'Classic Cars'].map((category) => (
                <li key={category}>
                  <a 
                    href="#"
                    className="text-white/70 hover:text-accent transition-colors hover:translate-x-1 inline-block text-sm"
                  >
                    {category}
                  </a>
                </li>
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 md:space-y-4">
            <h4 className="text-base md:text-lg font-bold text-white">GET IN TOUCH</h4>
            <div className="space-y-2 md:space-y-3">
              <div className="flex items-start space-x-3 text-white/70">
                <FiMapPin className="text-accent mt-1 flex-shrink-0 text-sm" />
                <div>
                  <div className="font-semibold text-white text-sm">Monaco Showroom</div>
                  <div className="text-xs">123 Luxury Avenue</div>
                  <div className="text-xs">Monaco, MC 98000</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-white/70">
                <FiPhone className="text-accent text-sm" />
                <div>
                  <div className="font-semibold text-white text-sm">+377 123 456 789</div>
                  <div className="text-xs">24/7 Concierge Service</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-white/70">
                <FiMail className="text-accent text-sm" />
                <div>
                  <div className="font-semibold text-white text-sm">concierge@elitemotors.com</div>
                  <div className="text-xs">VIP Customer Support</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment Methods */}
        <motion.div 
          className="mt-8 md:mt-12 pt-4 md:pt-6 border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div>
              <h5 className="text-white font-semibold mb-2 text-xs md:text-sm">Accepted Payment Methods</h5>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {['VISA', 'MASTERCARD', 'AMEX', 'PAYPAL', 'CRYPTO'].map((method) => (
                  <div key={method} className="px-2 py-1 bg-white/10 rounded text-white/80 text-xs font-semibold">
                    {method}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <div className="text-white/60 text-xs mb-2">
                © 2024 Elite Motors. All rights reserved.
              </div>
              <div className="flex flex-wrap justify-center md:justify-end gap-2 md:gap-4">
                <a href="#" className="text-white/60 hover:text-accent text-xs transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-white/60 hover:text-accent text-xs transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-white/60 hover:text-accent text-xs transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;