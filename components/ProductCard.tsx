
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-50">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#ff4757]">
          {product.category}
        </div>
      </div>
      
      <div className="p-5 text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-[#ff4757] font-bold text-xl mb-4">{formatCurrency(product.price)}</p>
        
        <button 
          onClick={() => onAddToCart(product)}
          className="w-full bg-[#ff9a9e] hover:bg-[#ff4757] text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center space-x-2"
        >
          <i className="fas fa-cart-plus"></i>
          <span>Add to Bag</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
