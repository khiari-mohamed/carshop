import React from 'react';

const Features = () => {
  const items = [
    {
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 3L1 17C1 17.5523 1.44772 18 2 18L15 18C15.5523 18 16 17.5523 16 17L16 3C16 2.44772 15.5523 2 15 2L2 2C1.44772 2 1 2.44772 1 3Z" stroke="white" strokeWidth="1.5" fill="white" fillOpacity="0.1"/>
          <path d="M16 8L20.2 8C20.6 8 21 8.2 21.2 8.6L23.8 12.6C23.9 12.8 24 13 24 13.2L24 16C24 16.6 23.6 17 23 17L16 17L16 8Z" stroke="white" strokeWidth="1.5" fill="white" fillOpacity="0.1"/>
          <circle cx="5.5" cy="19.5" r="2" stroke="white" strokeWidth="1.5" fill="white"/>
          <circle cx="18.5" cy="19.5" r="2" stroke="white" strokeWidth="1.5" fill="white"/>
          <path d="M8 10L12 10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      title: "FREE US DELIVERY",
      text: "For US customers (including Alaska and Hawaii) or orders over $200",
    },
    {
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="5" width="20" height="14" rx="3" ry="3" stroke="white" strokeWidth="1.5" fill="white" fillOpacity="0.1"/>
          <line x1="2" y1="10" x2="22" y2="10" stroke="white" strokeWidth="1.5"/>
          <rect x="4" y="13" width="4" height="2" rx="1" fill="white"/>
          <rect x="10" y="13" width="6" height="2" rx="1" fill="white" fillOpacity="0.6"/>
          <circle cx="19" cy="7.5" r="1" fill="white"/>
        </svg>
      ),
      title: "SECURE PAYMENT",
      text: "We accept Visa, American Express, Paypal, Payoneer Mastercard and Discover",
    },
    {
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C16.97 2 21 6.03 21 11C21 11.55 20.45 12 19.89 12H4.11C3.55 12 3 11.55 3 11C3 6.03 7.03 2 12 2Z" stroke="white" strokeWidth="1.5" fill="white" fillOpacity="0.2"/>
          <path d="M12 12V20" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M12 20C12 21.1 11.1 22 10 22C8.9 22 8 21.1 8 20" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M6 11L12 5L18 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "1 YEAR WARRANTY",
      text: "All of our products are made with care and covered for one year against manufacturing defects",
    },
  ];

  return (
    <div className="bg-transparent py-6">
      <div className="w-full flex flex-col md:flex-row justify-start text-white px-4 md:px-8 space-y-6 md:space-y-0 md:space-x-8">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-4 md:flex-1">
            <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-red-600 flex-shrink-0">
              {item.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-red-500 text-xs md:text-sm font-semibold uppercase mb-1">
                {item.title}
              </h3>
              <p className="text-white text-xs md:text-sm leading-snug">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;