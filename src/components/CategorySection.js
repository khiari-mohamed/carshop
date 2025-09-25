import React from 'react';
import CategorySidebar from './CategorySidebar';

const CategorySection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl font-bold mb-12 text-white text-center">
          BROWSE CATEGORIES
        </h2>
        
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left Sidebar */}
          <div className="w-full lg:w-auto lg:flex-shrink-0">
            <CategorySidebar />
          </div>
          
          {/* Right Banner */}
          <div className="flex-1">
            <div 
              className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden"
              style={{
                backgroundImage: 'url(/pexels-pixabay-248747.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
              
              <div className="absolute left-4 md:left-8 top-16 md:top-32 text-left">
                <h3 className="text-lg md:text-2xl font-black text-red-500 mb-2 uppercase">
                  Auto Painting Services
                </h3>
                <p className="text-sm md:text-lg text-white font-semibold mb-4 md:mb-6">
                  Auto body Paint Repair Services
                </p>
                <button className="bg-white hover:bg-red-600 text-black hover:text-white text-xs md:text-sm font-bold py-2 px-4 md:px-6 rounded-full transition-all duration-300 transform hover:scale-105">
                  SHOP NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;