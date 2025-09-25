import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiShield } from 'react-icons/fi';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle authentication logic here
    console.log(isLogin ? 'Login' : 'Signup', formData);
    onClose();
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      confirmPassword: ''
    });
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
            className="relative bg-gradient-to-br from-[#0a0e13] to-[#1a1f26] rounded-xl lg:rounded-2xl shadow-2xl border border-accent/20 overflow-hidden mx-4 lg:mx-0 w-full max-w-sm sm:max-w-md lg:max-w-4xl h-auto lg:h-[600px]"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col lg:flex-row h-full">
              {/* Left Side - Image */}
              <div className="hidden lg:block lg:w-1/2 relative">
                <img
                  src="/superhero-car-vintage-style.jpg"
                  alt="Luxury Car"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <h2 className="text-4xl font-bold mb-4">ELITE MOTORS</h2>
                    <p className="text-lg opacity-90">
                      Join the exclusive world of luxury automotive excellence
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side - Form */}
              <div className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8 flex flex-col">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  <FiX className="text-white text-lg" />
                </button>

                {/* Header */}
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-accent to-[#0099cc] rounded-xl flex items-center justify-center">
                      <FiShield className="text-2xl text-dark" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {isLogin ? 'Welcome Back' : 'Join Elite Motors'}
                  </h3>
                  <p className="text-white/70">
                    {isLogin ? 'Sign in to your account' : 'Create your premium account'}
                  </p>
                </div>

                {/* Toggle Buttons */}
                <div className="flex bg-white/10 rounded-xl p-1 mb-8">
                  <button
                    onClick={() => setIsLogin(true)}
                    className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                      isLogin 
                        ? 'bg-accent text-dark' 
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setIsLogin(false)}
                    className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                      !isLogin 
                        ? 'bg-accent text-dark' 
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex-1 space-y-4">
                  <AnimatePresence mode="wait">
                    {isLogin ? (
                      <motion.div
                        key="login"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        {/* Email */}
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

                        {/* Password */}
                        <div className="relative">
                          <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-12 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                          >
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                          </button>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between text-sm">
                          <label className="flex items-center text-white/70">
                            <input type="checkbox" className="mr-2 rounded" />
                            Remember me
                          </label>
                          <a href="#" className="text-accent hover:text-white transition-colors">
                            Forgot password?
                          </a>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="signup"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        {/* Name Fields */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="relative">
                            <FiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                            <input
                              type="text"
                              name="firstName"
                              placeholder="First Name"
                              value={formData.firstName}
                              onChange={handleInputChange}
                              className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                              required
                            />
                          </div>
                          <div className="relative">
                            <FiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                            <input
                              type="text"
                              name="lastName"
                              placeholder="Last Name"
                              value={formData.lastName}
                              onChange={handleInputChange}
                              className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                              required
                            />
                          </div>
                        </div>

                        {/* Email */}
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

                        {/* Password */}
                        <div className="relative">
                          <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-12 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                          >
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                          </button>
                        </div>

                        {/* Terms */}
                        <div className="text-sm">
                          <label className="flex items-start text-white/70">
                            <input type="checkbox" className="mr-2 mt-1 rounded" required />
                            <span>
                              I agree to the{' '}
                              <a href="#" className="text-accent hover:text-white transition-colors">
                                Terms of Service
                              </a>{' '}
                              and{' '}
                              <a href="#" className="text-accent hover:text-white transition-colors">
                                Privacy Policy
                              </a>
                            </span>
                          </label>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="w-full bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all mt-6"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
                  </motion.button>
                </form>

                {/* Social Login */}
                <div className="mt-6">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/20"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-[#1a1f26] text-white/60">Or continue with</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center px-4 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                      <span className="text-white font-semibold">Google</span>
                    </button>
                    <button className="flex items-center justify-center px-4 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                      <span className="text-white font-semibold">Facebook</span>
                    </button>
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

export default AuthModal;