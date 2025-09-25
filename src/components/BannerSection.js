import React from 'react';
import GlareHover from './GlareHover';

const BannerSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-[94%] mx-auto">
          {/* First Banner - Michelin Tire */}
          <GlareHover
            width="100%"
            height="400px"
            background="url('/banner3-1.webp')"
            borderRadius="15px"
            borderColor="transparent"
            glareColor="#ffffff"
            glareOpacity={0.3}
            glareAngle={-30}
            glareSize={300}
            transitionDuration={800}
            style={{
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="absolute left-8 top-16 text-left text-white">
              <h2 className="text-2xl md:text-3xl font-black text-yellow-400 mb-2 uppercase tracking-wider">
                MICHELIN TIRE
              </h2>
              <p className="text-sm mb-4 font-semibold">
                PREMIUM PERFORMANCE
              </p>
              <button className="bg-white hover:bg-red-600 text-black hover:text-white text-sm font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105">
                SHOP NOW
              </button>
            </div>
          </GlareHover>

          {/* Second Banner - Better Brakes */}
          <GlareHover
            width="100%"
            height="400px"
            background="url('/banner3-2.webp')"
            borderRadius="15px"
            borderColor="transparent"
            glareColor="#ffffff"
            glareOpacity={0.3}
            glareAngle={-30}
            glareSize={300}
            transitionDuration={800}
            style={{
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="absolute left-8 top-16 text-left text-white">
              <h2 className="text-2xl md:text-3xl font-black text-yellow-400 mb-2 uppercase tracking-wider">
                BETTER BRAKES
              </h2>
              <p className="text-sm mb-4 font-semibold">
                BEST SELLERS BRAKES SYSTEM
              </p>
              <button className="bg-white hover:bg-red-600 text-black hover:text-white text-sm font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105">
                SHOP NOW
              </button>
            </div>
          </GlareHover>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;