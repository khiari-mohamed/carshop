import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiUser, FiMessageSquare } from 'react-icons/fi';

const ContactPage = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    // Handle form submission
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-primary overflow-y-auto">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-red-500/5 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="border-b border-white/10 bg-primary/80 backdrop-blur-md sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <motion.h1 
                className="text-4xl font-bold text-white"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
              >
                CONTACT US
              </motion.h1>
              <button
                onClick={onClose}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-xl">×</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Get In Touch With Elite Motors</h2>
            <p className="text-white/70 text-lg max-w-3xl mx-auto">
              Ready to experience luxury automotive excellence? Our concierge team is here to assist you with personalized service and expert guidance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="glass-effect rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FiMapPin className="text-accent text-xl" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Monaco Showroom</h4>
                      <p className="text-white/70">123 Luxury Avenue</p>
                      <p className="text-white/70">Monaco, MC 98000</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FiPhone className="text-accent text-xl" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Phone Numbers</h4>
                      <p className="text-white/70">+377 123 456 789 (Sales)</p>
                      <p className="text-white/70">+377 987 654 321 (Service)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FiMail className="text-accent text-xl" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Email Addresses</h4>
                      <p className="text-white/70">sales@elitemotors.com</p>
                      <p className="text-white/70">service@elitemotors.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FiClock className="text-accent text-xl" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Business Hours</h4>
                      <p className="text-white/70">Monday - Friday: 9:00 AM - 8:00 PM</p>
                      <p className="text-white/70">Saturday: 9:00 AM - 6:00 PM</p>
                      <p className="text-white/70">Sunday: 11:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="glass-effect rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-4">Visit Our Showroom</h3>
                <div className="bg-white/10 rounded-xl h-64 flex items-center justify-center">
                  <div className="text-center">
                    <FiMapPin className="text-accent text-4xl mx-auto mb-4" />
                    <p className="text-white/70">Interactive Map</p>
                    <p className="text-white/50 text-sm">Monaco Luxury District</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="glass-effect rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-8">Send Us a Message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <FiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                        required
                      />
                    </div>
                    
                    <div className="relative">
                      <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <FiPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div className="relative">
                    <FiMessageSquare className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                      required
                    />
                  </div>

                  <div className="relative">
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="6"
                      className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors resize-none"
                      required
                    ></textarea>
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FiSend />
                    <span>SEND MESSAGE</span>
                  </motion.button>
                </form>
              </div>

              {/* Quick Contact Cards */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="glass-effect rounded-xl p-4 text-center hover:bg-white/10 transition-colors cursor-pointer">
                  <FiPhone className="text-accent text-2xl mx-auto mb-2" />
                  <div className="text-white font-semibold text-sm">Call Sales</div>
                  <div className="text-white/60 text-xs">Immediate Assistance</div>
                </div>
                <div className="glass-effect rounded-xl p-4 text-center hover:bg-white/10 transition-colors cursor-pointer">
                  <FiMail className="text-accent text-2xl mx-auto mb-2" />
                  <div className="text-white font-semibold text-sm">Email Us</div>
                  <div className="text-white/60 text-xs">24/7 Response</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;