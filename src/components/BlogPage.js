import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiUser, FiEye, FiArrowRight, FiSearch, FiTag } from 'react-icons/fi';

const BlogPage = ({ onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['all', 'reviews', 'news', 'technology', 'lifestyle', 'maintenance'];

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Automotive Excellence: 2024 Supercar Revolution',
      excerpt: 'Discover how cutting-edge technology and innovative design are reshaping the luxury automotive landscape in 2024.',
      image: '/blog/1-1024x620.webp',
      category: 'news',
      author: 'Marcus Sterling',
      date: '2024-03-15',
      readTime: '8 min read',
      views: 2847,
      featured: true
    },
    {
      id: 2,
      title: 'Batmobile Concept: When Fiction Meets Reality',
      excerpt: 'Exploring the incredible engineering behind concept cars that blur the line between fantasy and automotive innovation.',
      image: '/blog/batmobile-concept-car-with-neon-lights.jpg',
      category: 'technology',
      author: 'Elena Rodriguez',
      date: '2024-03-12',
      readTime: '6 min read',
      views: 1923,
      featured: false
    },
    {
      id: 3,
      title: 'Dubai\'s Evolving Cityscape: A Paradise for Luxury Cars',
      excerpt: 'How Dubai has become the ultimate playground for supercar enthusiasts and luxury automotive culture.',
      image: '/blog/futuristic-exploration-dubai-s-evolving-cityscape.jpg',
      category: 'lifestyle',
      author: 'Ahmed Al-Rashid',
      date: '2024-03-10',
      readTime: '5 min read',
      views: 3156,
      featured: true
    },
    {
      id: 4,
      title: 'The Art of Automotive Photography: Capturing Speed and Beauty',
      excerpt: 'Professional techniques for photographing luxury vehicles and creating stunning automotive imagery.',
      image: '/blog/anime-car-city.jpg',
      category: 'lifestyle',
      author: 'Sophie Chen',
      date: '2024-03-08',
      readTime: '7 min read',
      views: 1654,
      featured: false
    },
    {
      id: 5,
      title: 'Dashboard Technology: The Digital Revolution in Luxury Cars',
      excerpt: 'Exploring the latest advancements in automotive dashboard technology and user experience design.',
      image: '/blog/car-dashboard-lit-red-with-steering-wheel-night.jpg',
      category: 'technology',
      author: 'David Kim',
      date: '2024-03-05',
      readTime: '9 min read',
      views: 2234,
      featured: false
    },
    {
      id: 6,
      title: 'Vintage Superhero Cars: Timeless Design Meets Modern Performance',
      excerpt: 'A deep dive into classic car designs that continue to inspire modern automotive engineering.',
      image: '/blog/superhero-car-vintage-style.jpg',
      category: 'reviews',
      author: 'James Morrison',
      date: '2024-03-02',
      readTime: '6 min read',
      views: 1876,
      featured: false
    },
    {
      id: 7,
      title: 'Essential Maintenance Tips for Luxury Supercars',
      excerpt: 'Expert advice on maintaining your high-performance vehicle to ensure optimal performance and longevity.',
      image: '/blog/3-1024x620.webp',
      category: 'maintenance',
      author: 'Robert Thompson',
      date: '2024-02-28',
      readTime: '10 min read',
      views: 3421,
      featured: false
    },
    {
      id: 8,
      title: 'The Evolution of Electric Supercars: Performance Meets Sustainability',
      excerpt: 'How electric powertrains are revolutionizing the supercar industry without compromising on performance.',
      image: '/blog/4-1024x620.webp',
      category: 'technology',
      author: 'Lisa Wang',
      date: '2024-02-25',
      readTime: '8 min read',
      views: 2987,
      featured: true
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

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
                AUTOMOTIVE BLOG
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

        {/* Search and Filters */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-6 mb-12">
            {/* Search */}
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="flex space-x-2 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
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

          {/* Featured Posts */}
          {selectedCategory === 'all' && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-white mb-8">Featured Articles</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredPosts.slice(0, 2).map((post, index) => (
                  <motion.article
                    key={post.id}
                    className="group cursor-pointer"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="relative h-80 rounded-2xl overflow-hidden mb-6">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-accent text-dark text-xs font-bold rounded-full uppercase">
                          {post.category}
                        </span>
                      </div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-white/80 mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-white/60 text-sm">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <FiUser className="w-4 h-4" />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FiCalendar className="w-4 h-4" />
                              <span>{new Date(post.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FiEye className="w-4 h-4" />
                            <span>{post.views.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          )}

          {/* Regular Posts Grid */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-8">
              {selectedCategory === 'all' ? 'Latest Articles' : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Articles`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  className="glass-effect rounded-2xl overflow-hidden group cursor-pointer hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-1 bg-accent text-dark text-xs font-bold rounded-full uppercase">
                        <FiTag className="inline w-3 h-3 mr-1" />
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-white/70 text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-white/60 text-xs mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <FiUser className="w-3 h-3" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FiCalendar className="w-3 h-3" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FiEye className="w-3 h-3" />
                        <span>{post.views.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-accent text-sm font-semibold">{post.readTime}</span>
                      <button className="flex items-center space-x-1 text-accent hover:text-white transition-colors">
                        <span className="text-sm">Read More</span>
                        <FiArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-accent to-[#0099cc] text-dark font-bold rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              LOAD MORE ARTICLES
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;