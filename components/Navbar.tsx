
import React from 'react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm px-6 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-[#ff9a9e] rounded-full flex items-center justify-center text-white text-xl">
          <i className="fas fa-heart"></i>
        </div>
        <a href="#" className="font-brand text-2xl text-[#ff4757] tracking-tight">Deana Store</a>
      </div>
      
      <div className="hidden md:flex space-x-8 font-medium text-gray-600">
        <a href="#" className="hover:text-[#ff9a9e] transition-colors">Home</a>
        <a href="#collection" className="hover:text-[#ff9a9e] transition-colors">Collection</a>
        <a href="#" className="hover:text-[#ff9a9e] transition-colors">About</a>
        <a href="#" className="hover:text-[#ff9a9e] transition-colors">Contact</a>
      </div>

      <button 
        onClick={onCartClick}
        className="relative p-2 text-gray-700 hover:text-[#ff4757] transition-colors"
      >
        <i className="fas fa-shopping-bag text-2xl"></i>
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#ff4757] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
            {cartCount}
          </span>
        )}
      </button>
    </nav>
  );
};

export default Navbar;
