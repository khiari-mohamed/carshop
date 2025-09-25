import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import BannerSection from './components/BannerSection';
import CategorySection from './components/CategorySection';
import ChooseYourBeast from './components/ChooseYourBeast';
import CarGrid from './components/CarGrid';
import BlogSection from './components/BlogSection';
import CarServices from './components/CarServices';
import BestSellers from './components/BestSellers';
import TestimonialNewsletter from './components/TestimonialNewsletter';
import Footer from './components/Footer';
import BlogPage from './components/BlogPage';
import AuthModal from './components/AuthModal';
import ProductPage from './components/ProductPage';
import ContactPage from './components/ContactPage';
import ShoppingCart from './components/ShoppingCart';
import CheckoutPage from './components/CheckoutPage';
import WishlistPage from './components/WishlistPage';
import { cars } from './data/cars';

function App() {
  const [filteredCars, setFilteredCars] = useState(cars);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showBlog, setShowBlog] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showProduct, setShowProduct] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const addToCart = (car) => {
    const existingItem = cart.find(item => item.id === car.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === car.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...car, quantity: 1 }]);
    }
    setIsCartOpen(true);
  };

  const updateQuantity = (id, quantity) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const handleOrderComplete = () => {
    setCart([]);
    setShowCheckout(false);
    alert('Order placed successfully!');
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToWishlist = (car) => {
    if (!wishlist.find(item => item.id === car.id)) {
      setWishlist([...wishlist, car]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-primary w-full overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none w-full">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Header 
          cartCount={cartItemCount}
          wishlistCount={wishlist.length}
          onCartClick={() => setIsCartOpen(true)}
          onWishlistClick={() => setShowWishlist(true)}
          onBlogClick={() => setShowBlog(true)}
          onAuthClick={() => setShowAuth(true)}
          onProductClick={() => setShowProduct(true)}
          onContactClick={() => setShowContact(true)}
        />
        <Hero />
        <Features />
        


        <BannerSection />
        <CategorySection />
        <ChooseYourBeast />
        <CarGrid cars={filteredCars} onAddToCart={addToCart} onAddToWishlist={addToWishlist} />
        <BlogSection />
        <CarServices />
        <BestSellers 
          onAddToCart={addToCart}
          onAddToWishlist={addToWishlist}
        />
        <TestimonialNewsletter />
        <Footer />
      </div>
      
      {/* Shopping Cart Sidebar */}
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />
      
      {/* Checkout Page */}
      {showCheckout && (
        <div className="absolute inset-0 z-50 bg-primary overflow-y-auto">
          <CheckoutPage
            cart={cart}
            onBack={() => setShowCheckout(false)}
            onOrderComplete={handleOrderComplete}
          />
        </div>
      )}
      
      {/* Wishlist Page */}
      {showWishlist && (
        <WishlistPage
          wishlist={wishlist}
          onRemoveFromWishlist={removeFromWishlist}
          onAddToCart={addToCart}
          onClose={() => setShowWishlist(false)}
        />
      )}
      
      {/* Blog Page */}
      {showBlog && (
        <BlogPage
          onClose={() => setShowBlog(false)}
        />
      )}
      
      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
      />
      
      {/* Product Page */}
      {showProduct && (
        <ProductPage
          onClose={() => setShowProduct(false)}
        />
      )}
      
      {/* Contact Page */}
      {showContact && (
        <ContactPage
          onClose={() => setShowContact(false)}
        />
      )}
    </div>
  );
}

export default App;