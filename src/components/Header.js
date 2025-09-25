import React, { useState } from 'react';
import { AiOutlineHome, AiOutlineShop, AiOutlineCar, AiOutlineFileText, AiOutlinePhone, AiOutlineUser } from 'react-icons/ai';

const HEADER_HEIGHT = 86;
const SEARCH_WIDTH = 920;
const SEARCH_HEIGHT = 52;
const SEARCH_BORDER_RADIUS = 26;
const LOGO_FONT_SIZE = 18;
const NAV_FONT_SIZE = 14;

const Header = ({ cartCount, wishlistCount, onCartClick, onWishlistClick, onBlogClick, onAuthClick, onProductClick, onContactClick }) => {
  const [showShopDropdown, setShowShopDropdown] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const shopCategories = [
    { name: 'Supercars', count: '12+ Models', icon: '🏎️' },
    { name: 'Hypercars', count: '8+ Models', icon: '⚡' },
    { name: 'Luxury Sedans', count: '15+ Models', icon: '🚗' },
    { name: 'Sports Cars', count: '20+ Models', icon: '🏁' },
    { name: 'Electric Vehicles', count: '10+ Models', icon: '🔋' },
    { name: 'Classic Cars', count: '25+ Models', icon: '🎩' }
  ];
  return (
    <header
      className="absolute top-0 left-0 right-0 z-50"
      style={{
        height: HEADER_HEIGHT + 'px',
        background: 'transparent'
      }}
    >
      <div
        className="w-full px-6 flex items-center justify-between"
        style={{ height: HEADER_HEIGHT + 'px', maxWidth: '100%' }}
      >
        {/* LEFT: Logo */}
        <div className="flex items-center">
          <div
            className="select-none whitespace-nowrap"
            style={{
              fontFamily: "'Orbitron', 'Segoe UI', Roboto, system-ui, sans-serif",
              fontWeight: 800,
              fontSize: LOGO_FONT_SIZE + 'px',
              letterSpacing: '0.5px',
              color: '#ffffff',
              textTransform: 'uppercase'
            }}
          >
            ELITE MOTORS
          </div>
        </div>

        {/* CENTER: Search bar - Desktop */}
        <div className="hidden md:flex flex-1 justify-center">
          <div
            role="search"
            style={{
              width: SEARCH_WIDTH + 'px',
              height: SEARCH_HEIGHT + 'px',
              borderRadius: SEARCH_BORDER_RADIUS + 'px',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 18,
                paddingRight: 14,
                height: '100%',
                borderRight: '1px solid rgba(0,0,0,0.05)'
              }}
            >
              <span style={{ fontSize: 12, textTransform: 'uppercase', fontWeight: 700, color: '#666' }}>All categories</span>
              <svg style={{ marginLeft: 8 }} width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L9 1" stroke="#999" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <input
              placeholder="ENTER YOUR KEYWORD"
              style={{
                flex: 1,
                height: '100%',
                border: 'none',
                outline: 'none',
                paddingLeft: 18,
                paddingRight: 12,
                textTransform: 'uppercase',
                fontWeight: 500,
                fontSize: 13,
                color: '#6b6b6b'
              }}
            />

            <button
              style={{
                width: 46,
                height: 46,
                borderRadius: 23,
                marginRight: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                background: 'transparent'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 21L15.8 15.8" stroke="#111" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10.5 18C14.0899 18 17 15.0899 17 11.5C17 7.91015 14.0899 5 10.5 5C6.91015 5 4 7.91015 4 11.5C4 15.0899 6.91015 18 10.5 18Z" stroke="#111" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* CENTER: Search Icon - Mobile */}
        <div className="md:hidden flex-1 flex justify-center">
          <button
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            className="w-10 h-10 flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 21L15.8 15.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10.5 18C14.0899 18 17 15.0899 17 11.5C17 7.91015 14.0899 5 10.5 5C6.91015 5 4 7.91015 4 11.5C4 15.0899 6.91015 18 10.5 18Z" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* RIGHT: account + icons */}
        <div className="flex items-center" style={{ gap: 18, minWidth: 'auto', justifyContent: 'flex-end' }}>
          <button 
            onClick={onAuthClick}
            className="hidden md:block"
            style={{ textAlign: 'right', lineHeight: 1, background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Account</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>Hello, Login</div>
          </button>

          <button
            onClick={onWishlistClick}
            style={{ position: 'relative', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.8 7.6C20.2 5.6 18.6 4 16.6 4C15.2 4 14 4.8 13.4 5.6C12.8 4.8 11.6 4 10.2 4C8.2 4 6.6 5.6 6 7.6C5.2 10 7 12.6 10.2 15.6L12 17.2L13.8 15.6C17 12.6 18.8 10 20 7.6H20.8Z" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ position: 'absolute', top: -6, right: -6, background: '#ff2b2b', color: '#fff', fontSize: 11, width: 16, height: 16, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{wishlistCount || 0}</span>
          </button>

          <button 
            onClick={onCartClick}
            style={{ position: 'relative', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6H21L20 12H9L6 6Z" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 16C7.55228 16 8 15.5523 8 15C8 14.4477 7.55228 14 7 14C6.44772 14 6 14.4477 6 15C6 15.5523 6.44772 16 7 16Z" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M17 16C17.5523 16 18 15.5523 18 15C18 14.4477 17.5523 14 17 14C16.4477 14 16 14.4477 16 15C16 15.5523 16.4477 16 17 16Z" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ position: 'absolute', top: -6, right: -6, background: '#ff2b2b', color: '#fff', fontSize: 11, width: 16, height: 16, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{cartCount || 0}</span>
          </button>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className="md:hidden fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-full flex items-center p-2">
              <input
                placeholder="Search..."
                className="flex-1 px-4 py-2 outline-none"
                autoFocus
              />
              <button
                onClick={() => setShowMobileSearch(false)}
                className="w-10 h-10 flex items-center justify-center text-gray-500"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NAVIGATION - Desktop */}
      <nav style={{ height: 40 }} className="hidden md:flex w-full items-center justify-center relative">
        <ul style={{ display: 'flex', gap: 36, alignItems: 'center', paddingLeft: 0, margin: 0, listStyle: 'none' }}>
          {['Home', 'Shop', 'Product', 'Blog', 'Contact'].map((it, idx) => (
            <li 
              key={it} 
              className="relative"
              style={{ fontSize: NAV_FONT_SIZE + 'px', fontWeight: 700, color: idx === 0 ? '#c81010' : '#ffffff', textTransform: 'uppercase', cursor: 'pointer' }}
              onClick={() => {
                if (it === 'Blog') onBlogClick();
                if (it === 'Product') onProductClick();
                if (it === 'Contact') onContactClick();
              }}
              onMouseEnter={() => it === 'Shop' ? setShowShopDropdown(true) : null}
              onMouseLeave={() => it === 'Shop' ? setShowShopDropdown(false) : null}
            >
              {it}
              {it === 'Shop' && (
                <span style={{ marginLeft: '4px', fontSize: '10px' }}>▼</span>
              )}
              
              {/* Shop Dropdown */}
              {it === 'Shop' && showShopDropdown && (
                <div 
                  className="fixed left-0 right-0 top-[126px] shadow-2xl border-t border-white/20 z-50"
                  style={{
                    backgroundImage: 'url(/banner3-3.webp)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                  onMouseEnter={() => setShowShopDropdown(true)}
                  onMouseLeave={() => setShowShopDropdown(false)}
                >
                  <div className="bg-black/80 backdrop-blur-sm">
                    <div className="max-w-7xl mx-auto px-4 py-8">
                      <div className="grid grid-cols-4 gap-8">
                        
                        {/* Section 1: Luxury Cars */}
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-white mb-4 border-b border-accent pb-2">LUXURY CARS</h3>
                          <ul className="space-y-2">
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Supercars</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Hypercars</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Luxury Sedans</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Sports Cars</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Convertibles</a></li>
                          </ul>
                        </div>
                        
                        {/* Section 2: By Brand */}
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-white mb-4 border-b border-accent pb-2">BY BRAND</h3>
                          <ul className="space-y-2">
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Ferrari</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Lamborghini</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">McLaren</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Porsche</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Bugatti</a></li>
                          </ul>
                        </div>
                        
                        {/* Section 3: Services */}
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-white mb-4 border-b border-accent pb-2">SERVICES</h3>
                          <ul className="space-y-2">
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Financing</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Leasing</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Trade-In</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Maintenance</a></li>
                            <li><a href="#" className="text-white/80 hover:text-accent transition-colors text-sm">Insurance</a></li>
                          </ul>
                        </div>
                        
                        {/* Section 4: Featured */}
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-white mb-4 border-b border-accent pb-2">FEATURED</h3>
                          <div className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-colors cursor-pointer">
                            <div className="text-accent font-bold text-sm mb-1">NEW ARRIVALS</div>
                            <div className="text-white text-xs mb-2">Latest luxury vehicles</div>
                            <button className="text-accent text-xs font-semibold hover:text-white transition-colors">
                              VIEW ALL →
                            </button>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-colors cursor-pointer">
                            <div className="text-accent font-bold text-sm mb-1">SPECIAL OFFERS</div>
                            <div className="text-white text-xs mb-2">Limited time deals</div>
                            <button className="text-accent text-xs font-semibold hover:text-white transition-colors">
                              EXPLORE →
                            </button>
                          </div>
                        </div>
                        
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Navigation - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-md border-t border-gray-800 z-50">
        <div className="flex justify-around items-center py-2">
          {[
            { name: 'Home', icon: AiOutlineHome },
            { name: 'Account', icon: AiOutlineUser, action: onAuthClick },
            { name: 'Product', icon: AiOutlineCar, action: onProductClick },
            { name: 'Blog', icon: AiOutlineFileText, action: onBlogClick },
            { name: 'Contact', icon: AiOutlinePhone, action: onContactClick }
          ].map((item) => (
            <button
              key={item.name}
              onClick={item.action || (() => {})}
              className="flex flex-col items-center text-white text-xs py-1 px-2"
            >
              <item.icon className="text-xl mb-1" />
              <span className="text-xs">{item.name}</span>
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;