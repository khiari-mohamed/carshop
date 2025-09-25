import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TestimonialNewsletter = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      image: "/testimonials/testimonial-1-1.webp",
      title: "Great Price",
      text: "Amazing service and unbeatable prices. Found exactly what I was looking for and the quality exceeded my expectations.",
      author: "John Smith",
      rating: 5
    },
    {
      id: 2,
      image: "/testimonials/testimonial-3.webp",
      title: "Excellent Quality",
      text: "Top-notch products and professional service. The team went above and beyond to ensure I got the perfect car.",
      author: "Sarah Johnson",
      rating: 5
    },
    {
      id: 3,
      image: "/testimonials/testimonial-4.webp",
      title: "Outstanding Service",
      text: "Incredible experience from start to finish. The staff was knowledgeable and helped me make the right choice.",
      author: "Mike Wilson",
      rating: 5
    }
  ];

  return (
    <section className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          
          {/* Left: Testimonials Sidebar */}
          <div className="w-full lg:w-auto lg:flex-shrink-0">
            <motion.div 
              className="relative w-full lg:w-64"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-[#0b0f14] rounded-xl p-4 lg:p-5 text-center h-auto lg:h-[500px] flex flex-col justify-center w-full max-w-sm lg:max-w-none lg:w-[320px] mx-auto lg:mx-0">
                {/* Profile Image with Quote Icon */}
                <div className="relative w-[100px] h-[100px] mx-auto mb-3">
                  <img
                    src={testimonials[activeTestimonial].image}
                    alt="Customer"
                    className="w-full h-full object-cover rounded-full"
                  />
                  <div className="absolute -top-1 -left-1 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-black text-lg font-bold">"</span>
                  </div>
                </div>
                
                {/* Stars */}
                <div className="flex justify-center mb-3 space-x-1">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <span key={i} className="text-[#00ff66] text-xl">★</span>
                  ))}
                </div>
                
                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-3">
                  {testimonials[activeTestimonial].title} & Services
                </h3>
                
                {/* Review Text */}
                <p className="text-[#9ca3af] text-sm leading-relaxed mb-5 w-[85%] mx-auto">
                  {testimonials[activeTestimonial].text}
                </p>
                
                {/* Author */}
                <p className="text-white font-semibold text-sm">
                  {testimonials[activeTestimonial].author} - From Seattle
                </p>
              </div>
              
              {/* Navigation Dots */}
              <div className="flex justify-center mt-3 space-x-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeTestimonial === index 
                        ? 'border-2 border-red-500 bg-transparent' 
                        : 'bg-[#9ca3af]'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Newsletter */}
          <div className="flex-1">
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex flex-col lg:flex-row rounded-2xl overflow-hidden shadow-2xl h-auto lg:h-[500px]">
              {/* Left Image */}
              <div className="w-full lg:w-1/2 h-48 lg:h-full">
                <img
                  src="/Car Wallpaper 4K HD Ultra.jpeg"
                  alt="Newsletter"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Right Content */}
              <div className="w-full lg:w-1/2 bg-white p-4 lg:p-8 flex flex-col justify-center relative">
                <div className="text-center">
                  <p className="text-red-500 text-sm font-bold uppercase mb-2">
                    Sign up Newsletter
                  </p>
                  <h3 className="text-2xl font-black text-black uppercase mb-4">
                    GET 15% DISCOUNT
                  </h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    Get 15% off your first purchase! Plus, be the first to know about sales, new product launches and exclusive offers!
                  </p>
                  
                  <div className="space-y-4">
                    <input
                      type="email"
                      placeholder="ENTER YOUR EMAIL"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm uppercase font-medium focus:outline-none focus:border-red-500"
                    />
                    <button className="w-full bg-black text-white py-3 rounded-lg font-bold uppercase hover:bg-gray-800 transition-colors">
                      SUBSCRIBE
                    </button>
                  </div>
                  
                  <div className="flex items-center mt-4 text-left">
                    <input
                      type="checkbox"
                      id="dontShow"
                      className="mr-2 w-4 h-4"
                    />
                    <label htmlFor="dontShow" className="text-gray-500 text-xs">
                      Don't show this popup again
                    </label>
                  </div>
                </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialNewsletter;