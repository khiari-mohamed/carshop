import React from 'react';
import { motion } from 'framer-motion';

const BlogSection = () => {
  const featuredArticle = {
    id: 1,
    title: "Growing in a Recession: Maximize Sales in the Parts Department 2",
    category: "Batteries Power",
    excerpt: "Duis commodo faucibus lectus, et accumsan quam egestas at. Praesent eros mi, condimentum sit amet felis quis, hendrerit ullamcorper turpis vehicula nibh mauris. gravida odio in sem laoreet tempus. Nunc...",
    image: "/front-car-lights-night-road.jpg",
    date: "15th Mar 2024"
  };

  const articles = [
    {
      id: 2,
      title: "Growing in a Recession: Maximize Sales in the Parts Department 6",
      excerpt: "Duis commodo faucibus lectus, et accumsan quam egestas at. Praesent eros mi, condimentum sit amet felis quis, hendrerit...",
      image: "/b2.jpeg",
      date: "12th Mar 2024"
    },
    {
      id: 3,
      title: "Growing in a Recession: Maximize Sales in the Parts Department 12",
      excerpt: "Duis commodo faucibus lectus, et accumsan quam egestas at. Praesent eros mi, condimentum sit amet felis quis, hendrerit...",
      image: "/bb.jpeg",
      date: "14th Feb 2024"
    },
    {
      id: 4,
      title: "Growing in a Recession: Maximize Sales in the Parts Department 9",
      excerpt: "Duis commodo faucibus lectus, et accumsan quam egestas at. Praesent eros mi, condimentum sit amet felis quis, hendrerit...",
      image: "/images (1).jpeg",
      date: "08th Feb 2024"
    },
    {
      id: 5,
      title: "Growing in a Recession: Maximize Sales in the Parts Department 8",
      excerpt: "Duis commodo faucibus lectus, et accumsan quam egestas at. Praesent eros mi, condimentum sit amet felis quis, hendrerit...",
      image: "/images (2).jpeg",
      date: "09th Jan 2024"
    },
    {
      id: 6,
      title: "Growing in a Recession: Maximize Sales in the Parts Department 7",
      excerpt: "Duis commodo faucibus lectus, et accumsan quam egestas at. Praesent eros mi, condimentum sit amet felis quis, hendrerit...",
      image: "/hd.jpg",
      date: "04th Jan 2024"
    }
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-2xl md:text-4xl font-bold mb-8 md:mb-16 text-white text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          LATEST NEWS
        </motion.h2>
        
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left: Featured Article */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-effect rounded-2xl overflow-hidden h-full">
              <div className="relative h-48 md:h-64">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-accent text-dark text-xs font-bold rounded-full uppercase">
                    {featuredArticle.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg md:text-xl font-bold text-white mb-3 leading-tight">
                  {featuredArticle.title}
                </h3>
                <p className="text-white/70 text-xs md:text-sm leading-relaxed mb-4">
                  {featuredArticle.excerpt}
                </p>
                <div className="text-accent text-sm font-semibold">
                  {featuredArticle.date}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Scrollable Articles */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-[400px] lg:h-[500px] overflow-y-auto pr-2 lg:pr-4 space-y-4 scrollbar-thin scrollbar-thumb-accent scrollbar-track-white/10">
              {articles.map((article, index) => (
                <motion.div
                  key={article.id}
                  className="flex gap-4 glass-effect rounded-xl p-4 hover:bg-white/10 transition-all cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-accent text-xs font-semibold mb-1">
                      {article.date}
                    </div>
                    <h4 className="text-white font-bold text-xs md:text-sm mb-2 leading-tight">
                      {article.title}
                    </h4>
                    <p className="text-white/60 text-xs leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;