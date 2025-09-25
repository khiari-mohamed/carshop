import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiEye, FiStar } from 'react-icons/fi';
import QuickView from './QuickView';

const BestSellers = ({ onAddToCart, onAddToWishlist }) => {
  const [activeTab, setActiveTab] = useState('tires');
  const [likedProducts, setLikedProducts] = useState(new Set());
  const [showQuickView, setShowQuickView] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const tabs = [
    { id: 'tires', name: 'Tires & Wheels' },
    { id: 'headlight', name: 'Headlight' },
    { id: 'rims', name: 'Automotive Rims' },
    { id: 'brakes', name: 'Brakes' },
    { id: 'audio', name: 'Audio System' }
  ];

  const products = {
    tires: [
      {
        id: 1,
        image: '/product/1-2-768x768.webp',
        category: 'TIRES',
        title: 'Premium Performance Tire Set',
        name: 'Premium Performance Tire Set',
        brand: 'Michelin',
        year: 2024,
        rating: 4.8,
        reviews: 124,
        price: 899,
        inStock: true,
        specs: {
          horsepower: 'N/A',
          topSpeed: 'N/A',
          engine: 'Tire Product',
          acceleration: 'N/A'
        }
      },
      {
        id: 2,
        image: '/product/1-23-768x768.webp',
        category: 'WHEELS',
        title: 'Alloy Wheel Collection',
        name: 'Alloy Wheel Collection',
        brand: 'BBS',
        year: 2024,
        rating: 4.9,
        reviews: 89,
        price: 1299,
        inStock: true,
        specs: {
          horsepower: 'N/A',
          topSpeed: 'N/A',
          engine: 'Wheel Product',
          acceleration: 'N/A'
        }
      },
      {
        id: 3,
        image: '/product/1-24-768x768.webp',
        category: 'TIRES',
        title: 'Sport Racing Tires',
        name: 'Sport Racing Tires',
        brand: 'Pirelli',
        year: 2024,
        rating: 4.7,
        reviews: 156,
        price: 1199,
        inStock: true,
        specs: {
          horsepower: 'N/A',
          topSpeed: 'N/A',
          engine: 'Tire Product',
          acceleration: 'N/A'
        }
      },
      {
        id: 4,
        image: '/product/1-25-200x200.webp',
        category: 'WHEELS',
        title: 'Custom Chrome Wheels',
        name: 'Custom Chrome Wheels',
        brand: 'HRE',
        year: 2024,
        rating: 4.6,
        reviews: 78,
        price: 1599,
        inStock: false,
        specs: {
          horsepower: 'N/A',
          topSpeed: 'N/A',
          engine: 'Wheel Product',
          acceleration: 'N/A'
        }
      }
    ],
    headlight: [
      {
        id: 5,
        image: '/product/p1.webp',
        category: 'HEADLIGHTS',
        title: 'LED Headlight Assembly',
        name: 'LED Headlight Assembly',
        brand: 'Osram',
        year: 2024,
        rating: 4.9,
        reviews: 203,
        price: 599,
        inStock: true,
        specs: {
          horsepower: 'N/A',
          topSpeed: 'N/A',
          engine: 'LED Technology',
          acceleration: 'N/A'
        }
      },
      {
        id: 6,
        image: '/product/p2.webp',
        category: 'HEADLIGHTS',
        title: 'Xenon HID Kit',
        name: 'Xenon HID Kit',
        brand: 'Philips',
        year: 2024,
        rating: 4.8,
        reviews: 167,
        price: 399,
        inStock: true,
        specs: {
          horsepower: 'N/A',
          topSpeed: 'N/A',
          engine: 'HID Technology',
          acceleration: 'N/A'
        }
      }
    ],
    rims: [
      {
        id: 7,
        image: '/product/2-2-600x600.webp',
        category: 'RIMS',
        title: 'Forged Aluminum Rims',
        name: 'Forged Aluminum Rims',
        brand: 'Vossen',
        year: 2024,
        rating: 4.9,
        reviews: 145,
        price: 2199,
        inStock: true,
        specs: {
          horsepower: 'N/A',
          topSpeed: 'N/A',
          engine: 'Forged Aluminum',
          acceleration: 'N/A'
        }
      },
      {
        id: 8,
        image: '/product/2-24-200x200.webp',
        category: 'RIMS',
        title: 'Carbon Fiber Rims',
        name: 'Carbon Fiber Rims',
        brand: 'Carbon Revolution',
        year: 2024,
        rating: 4.7,
        reviews: 92,
        price: 3299,
        inStock: true,
        specs: {
          horsepower: 'N/A',
          topSpeed: 'N/A',
          engine: 'Carbon Fiber',
          acceleration: 'N/A'
        }
      }
    ]
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section className="py-16 px-8" style={{ backgroundColor: '#0B0F15' }}>
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.h2 
          className="text-3xl font-bold text-white text-center mb-12"
          style={{ letterSpacing: '1px' }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          BEST SELLERS
        </motion.h2>

        {/* Tabs */}
        <div className="mb-12 overflow-x-auto">
          <div className="flex justify-center md:justify-center space-x-6 md:space-x-8 min-w-max px-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-sm md:text-base font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'text-red-500 border-b-2 border-red-500 pb-1' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {(products[activeTab] || []).map((product, index) => (
            <motion.div
              key={product.id}
              className="group relative bg-transparent rounded-xl overflow-hidden cursor-pointer"
              style={{ width: '280px', margin: '0 auto' }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Image Container */}
              <div className="relative h-56 bg-white rounded-xl overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Default Content */}
              <div className="p-4">
                <div className="text-xs uppercase text-gray-400 mb-2 tracking-wider">
                  {product.category}
                </div>
                <h3 className="text-white font-medium mb-2 leading-tight">
                  {product.title}
                </h3>
                <div className="text-red-500 font-bold text-lg">
                  {formatPrice(product.price)}
                </div>
              </div>

              {/* Hover Slide-Up Container */}
              <div className="absolute bottom-0 left-0 right-0 bg-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center mr-2">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviews})</span>
                </div>

                {/* Stock Status */}
                <div className="mb-4">
                  <span className={`text-sm font-medium ${
                    product.inStock ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  <motion.button 
                    onClick={() => onAddToCart && onAddToCart(product)}
                    className="flex-1 bg-black text-white py-2 px-4 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FiShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </motion.button>
                  <motion.button
                    className={`w-10 h-10 bg-black rounded-full flex items-center justify-center transition-colors ${
                      likedProducts.has(product.id) ? 'text-red-500' : 'text-white hover:text-red-400'
                    }`}
                    onClick={() => {
                      const newLiked = new Set(likedProducts);
                      if (likedProducts.has(product.id)) {
                        newLiked.delete(product.id);
                      } else {
                        newLiked.add(product.id);
                        onAddToWishlist && onAddToWishlist(product);
                      }
                      setLikedProducts(newLiked);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiHeart className={`w-4 h-4 ${likedProducts.has(product.id) ? 'fill-current' : ''}`} />
                  </motion.button>
                  <motion.button
                    className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                    onClick={() => {
                      setQuickViewProduct(product);
                      setShowQuickView(true);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiEye className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* QuickView Modal */}
      {showQuickView && quickViewProduct && createPortal(
        <QuickView
          car={quickViewProduct}
          isOpen={showQuickView}
          onClose={() => setShowQuickView(false)}
          onAddToCart={onAddToCart}
          onAddToWishlist={onAddToWishlist}
        />,
        document.body
      )}
    </section>
  );
};

export default BestSellers;