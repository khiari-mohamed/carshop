import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiFilter, FiGrid, FiList, FiHeart, FiStar, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const ProductPage = ({ onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 220]);
  const [gridView, setGridView] = useState(4);
  const [sortBy, setSortBy] = useState('default');
  const [expandedFilters, setExpandedFilters] = useState({ categories: true, price: true });

  const categories = [
    { name: 'All Products', count: 26, image: '/categoris/All-Products.webp' },
    { name: 'Accessories', count: 7, image: '/categoris/Accessories.webp' },
    { name: 'Automotive Rims', count: 12, image: '/categoris/automotive-rims.webp' },
    { name: 'Brakes', count: 8, image: '/categoris/Brakes.webp' },
    { name: 'Headlights', count: 15, image: '/categoris/headlight-1.webp' },
    { name: 'Tires', count: 18, image: '/categoris/tire-1.webp' }
  ];

  const products = [
    {
      id: 1,
      name: 'Premium Brake Disc Set',
      category: 'Brakes',
      price: 189,
      originalPrice: 220,
      rating: 4.8,
      reviews: 24,
      image: '/product/1-2-768x768.webp',
      isNew: true
    },
    {
      id: 2,
      name: 'LED Headlight Assembly',
      category: 'Headlights',
      price: 156,
      originalPrice: null,
      rating: 4.9,
      reviews: 18,
      image: '/product/p1.webp',
      isNew: false
    },
    {
      id: 3,
      name: 'Carbon Fiber Rims',
      category: 'Automotive Rims',
      price: 299,
      originalPrice: 350,
      rating: 4.7,
      reviews: 32,
      image: '/product/2-2-600x600.webp',
      isNew: true
    },
    {
      id: 4,
      name: 'Performance Tire Set',
      category: 'Tires',
      price: 89,
      originalPrice: null,
      rating: 4.6,
      reviews: 45,
      image: '/product/1-23-768x768.webp',
      isNew: false
    },
    {
      id: 5,
      name: 'Interior Accessories Kit',
      category: 'Accessories',
      price: 45,
      originalPrice: 65,
      rating: 4.5,
      reviews: 12,
      image: '/product/1-24-768x768.webp',
      isNew: false
    },
    {
      id: 6,
      name: 'Sport Brake Pads',
      category: 'Brakes',
      price: 78,
      originalPrice: null,
      rating: 4.8,
      reviews: 28,
      image: '/product/1-25-200x200.webp',
      isNew: true
    },
    {
      id: 7,
      name: 'Xenon HID Kit',
      category: 'Headlights',
      price: 134,
      originalPrice: 160,
      rating: 4.7,
      reviews: 19,
      image: '/product/p2.webp',
      isNew: false
    },
    {
      id: 8,
      name: 'Alloy Wheel Set',
      category: 'Automotive Rims',
      price: 210,
      originalPrice: null,
      rating: 4.9,
      reviews: 36,
      image: '/product/2-24-200x200.webp',
      isNew: true
    }
  ];

  const toggleFilter = (filterName) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#F9F9F9] overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs md:text-sm text-gray-500 mb-2">Home / Shop</div>
              <h1 className="text-xl md:text-3xl font-bold text-gray-900 uppercase">SHOP</h1>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
            >
              <span className="text-gray-600 text-lg md:text-xl">×</span>
            </button>
          </div>
        </div>
      </div>

      {/* Categories Carousel */}
      <div className="bg-white py-4 md:py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="overflow-x-auto">
            <div className="flex space-x-4 md:space-x-8 md:justify-between px-2 md:px-8 pb-4 min-w-max md:min-w-0">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="flex flex-col items-center cursor-pointer group flex-shrink-0"
                  onClick={() => setSelectedCategory(category.name.toLowerCase())}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-12 h-12 md:w-20 md:h-20 object-contain mb-2 md:mb-4 group-hover:scale-110 transition-transform"
                  />
                  <div className="text-xs md:text-base font-semibold text-gray-900 text-center">{category.name}</div>
                  <div className="text-xs md:text-sm text-gray-500 text-center">({category.count})</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-8">
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
          
          {/* Left Sidebar - Filters */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
              <div className="flex items-center mb-4 md:mb-6">
                <FiFilter className="mr-2 text-gray-600 text-sm md:text-base" />
                <h3 className="font-bold text-gray-900 uppercase text-sm md:text-base">Filter By</h3>
              </div>

              {/* Categories Filter */}
              <div className="mb-4 md:mb-6">
                <button
                  onClick={() => toggleFilter('categories')}
                  className="flex items-center justify-between w-full py-2 font-semibold text-gray-900 text-sm md:text-base"
                >
                  CATEGORIES
                  {expandedFilters.categories ? <FiChevronUp className="text-sm md:text-base" /> : <FiChevronDown className="text-sm md:text-base" />}
                </button>
                {expandedFilters.categories && (
                  <div className="mt-3 space-y-2">
                    {categories.map((category) => (
                      <label key={category.name} className="flex items-center text-sm text-gray-600">
                        <input type="checkbox" className="mr-2 rounded" />
                        {category.name} ({category.count})
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Price Filter */}
              <div className="mb-4 md:mb-6">
                <button
                  onClick={() => toggleFilter('price')}
                  className="flex items-center justify-between w-full py-2 font-semibold text-gray-900 text-sm md:text-base"
                >
                  PRICE
                  {expandedFilters.price ? <FiChevronUp className="text-sm md:text-base" /> : <FiChevronDown className="text-sm md:text-base" />}
                </button>
                {expandedFilters.price && (
                  <div className="mt-3">
                    <input
                      type="range"
                      min="0"
                      max="350"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600 mt-2">
                      Range: ${priceRange[0]} — ${priceRange[1]}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Content - Products */}
          <div className="flex-1">
            {/* Top Controls */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 md:mb-6 bg-white rounded-lg shadow-md border-2 border-gray-300 p-4 md:p-6 space-y-4 md:space-y-0">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 md:space-x-6 w-full md:w-auto">
                <div className="flex items-center space-x-2 border-2 border-gray-400 rounded-lg p-1">
                  <button
                    onClick={() => setGridView(3)}
                    className={`p-2 rounded-lg transition-colors ${gridView === 3 ? 'bg-gray-900 text-white' : 'hover:bg-gray-200 text-gray-700'}`}
                  >
                    <FiGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setGridView(4)}
                    className={`p-2 rounded-lg transition-colors ${gridView === 4 ? 'bg-gray-900 text-white' : 'hover:bg-gray-200 text-gray-700'}`}
                  >
                    <FiGrid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setGridView(2)}
                    className={`p-2 rounded-lg transition-colors ${gridView === 2 ? 'bg-gray-900 text-white' : 'hover:bg-gray-200 text-gray-700'}`}
                  >
                    <FiList className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-xs md:text-base font-semibold text-gray-800 bg-gray-100 px-3 md:px-4 py-2 rounded-lg border-2 border-gray-400">
                  Showing {products.length} of 26 results
                </div>
              </div>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border-2 border-gray-400 rounded-lg px-3 md:px-4 py-2 text-xs md:text-sm font-semibold bg-gray-800 text-white hover:bg-gray-700 focus:outline-none focus:border-gray-900 transition-colors w-full md:w-auto"
              >
                <option value="default">Default sorting</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Products Grid */}
            <div className={`grid gap-4 md:gap-6 ${
              gridView === 4 ? 'grid-cols-2 lg:grid-cols-4' : 
              gridView === 3 ? 'grid-cols-2 lg:grid-cols-3' : 
              'grid-cols-1 sm:grid-cols-2'
            }`}>
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group cursor-pointer"
                  whileHover={{ y: -5 }}
                >
                  <div className="relative p-3 md:p-4">
                    <div className="aspect-square bg-gray-50 rounded-lg mb-3 md:mb-4 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                      <button className="absolute top-2 right-2 w-6 h-6 md:w-8 md:h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-colors">
                        <FiHeart className="w-3 h-3 md:w-4 md:h-4 text-gray-600 hover:text-red-500" />
                      </button>
                      {product.isNew && (
                        <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-1.5 md:px-2 py-0.5 md:py-1 rounded">
                          NEW
                        </div>
                      )}
                    </div>
                    
                    <div className="text-xs text-gray-500 uppercase mb-1">{product.category}</div>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm md:text-base">{product.name}</h3>
                    
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(product.rating) 
                                ? 'text-orange-400 fill-current' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-gray-900 text-sm md:text-base">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-xs md:text-sm text-gray-500 line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8 md:mt-12">
              <div className="flex items-center space-x-2 md:space-x-3">
                <button className="px-3 md:px-4 py-2 border-2 border-gray-400 rounded-lg hover:bg-gray-100 font-semibold text-gray-700 hover:border-gray-600 transition-colors text-sm md:text-base">Previous</button>
                <button className="px-3 md:px-4 py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors text-sm md:text-base">1</button>
                <button className="px-3 md:px-4 py-2 border-2 border-gray-400 rounded-lg hover:bg-gray-100 font-semibold text-gray-700 hover:border-gray-600 transition-colors text-sm md:text-base">2</button>
                <button className="px-3 md:px-4 py-2 border-2 border-gray-400 rounded-lg hover:bg-gray-100 font-semibold text-gray-700 hover:border-gray-600 transition-colors text-sm md:text-base">3</button>
                <button className="px-3 md:px-4 py-2 border-2 border-gray-400 rounded-lg hover:bg-gray-100 font-semibold text-gray-700 hover:border-gray-600 transition-colors text-sm md:text-base">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;