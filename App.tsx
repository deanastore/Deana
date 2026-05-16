
import React, { useState } from 'react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartModal from './components/CartModal';
import AIStylist from './components/AIStylist';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];
  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={cartTotalItems} onCartClick={() => setIsCartOpen(true)} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1544284231-1e9a97371846?auto=format&fit=crop&q=80&w=1920" 
              alt="Fashion Banner" 
              className="w-full h-full object-cover brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff9a9e]/60 to-transparent"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-6 text-center md:text-left">
            <div className="max-w-2xl bg-white/20 backdrop-blur-md p-8 md:p-12 rounded-[40px] border border-white/30 text-white">
              <h1 className="font-brand text-5xl md:text-7xl mb-6 drop-shadow-lg leading-tight">
                Pretty Style for <br /><span className="text-[#ff4757]">Deana Store</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed font-light">
                Temukan koleksi pakaian yang nyaman, menggemaskan, dan elegan yang dirancang khusus untuk setiap momen ajaib si kecil.
              </p>
              <a 
                href="#collection" 
                className="inline-block bg-[#ff4757] hover:bg-white hover:text-[#ff4757] text-white font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
              >
                Belanja Sekarang
              </a>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-[#ff9a9e] text-3xl">
                <i className="fas fa-leaf"></i>
              </div>
              <h3 className="text-xl font-bold">Bahan Alami</h3>
              <p className="text-gray-500">Katun lembut yang bernapas, aman untuk kulit sensitif anak-anak.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-[#ff9a9e] text-3xl">
                <i className="fas fa-shipping-fast"></i>
              </div>
              <h3 className="text-xl font-bold">Pengiriman Cepat</h3>
              <p className="text-gray-500">Proses kilat agar kebahagiaan si kecil sampai tepat waktu.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-[#ff9a9e] text-3xl">
                <i className="fas fa-heart"></i>
              </div>
              <h3 className="text-xl font-bold">Gaya Pilihan</h3>
              <p className="text-gray-500">Setiap desain dipilih dengan kasih sayang dan perhatian penuh pada detail.</p>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section id="collection" className="py-20 bg-[#fff5f8]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <h2 className="font-brand text-4xl text-gray-800 mb-2">Koleksi Terlaris Kami</h2>
                <p className="text-gray-500">Pakaian abadi yang sangat dicintai oleh orang tua dan para putri kecil.</p>
              </div>
              <div className="mt-6 md:mt-0 flex flex-wrap gap-2 justify-center">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                      activeCategory === cat 
                      ? 'bg-[#ff9a9e] text-white border-[#ff9a9e] shadow-md' 
                      : 'bg-white text-gray-600 border-pink-100 hover:bg-pink-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* AI Stylist Promo */}
        <section className="py-20 bg-gradient-to-br from-[#ff9a9e] to-[#fad0c4] relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10 text-white flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6 text-center md:text-left">
              <h2 className="font-brand text-4xl md:text-5xl leading-tight">Butuh bantuan memilih <br /> pakaian yang cocok?</h2>
              <p className="text-lg opacity-90">Stylist AI kami "Lulu" siap membantu! Beritahu Lulu acaranya, dan dia akan memilihkan kombinasi paling lucu dari toko kami.</p>
              <div className="flex items-center justify-center md:justify-start space-x-4">
                <div className="flex -space-x-4">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${i+50}/100`} className="w-12 h-12 rounded-full border-2 border-white object-cover" />
                  ))}
                </div>
                <span className="font-medium text-sm">Bergabunglah dengan 200+ orang tua yang puas hari ini</span>
              </div>
            </div>
            <div className="w-full md:w-1/3">
              <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[40px] border border-white/20 text-center">
                <div className="w-20 h-20 bg-white rounded-full mx-auto mb-6 flex items-center justify-center text-[#ff9a9e] text-4xl shadow-inner">
                  <i className="fas fa-sparkles"></i>
                </div>
                <p className="text-xl font-brand mb-4 italic">"Lulu bisa bantu pilih baju ulang tahun atau main ke taman!"</p>
                <button 
                  onClick={() => {
                    const el = document.querySelector('.fa-wand-magic-sparkles')?.parentElement;
                    (el as HTMLElement)?.click();
                  }}
                  className="bg-white text-[#ff4757] font-bold py-4 px-8 rounded-2xl hover:bg-pink-50 transition-colors w-full shadow-lg"
                >
                  Tanya Stylist Lulu
                </button>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4"></div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-6">
              <h3 className="font-brand text-2xl text-[#ff9a9e]">Deana Store</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Mewujudkan setiap mimpi putri kecil dengan fashion berkualitas tinggi yang unik dan seindah kepribadiannya.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#ff9a9e] transition-colors"><i className="fab fa-instagram"></i></a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#ff9a9e] transition-colors"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#ff9a9e] transition-colors"><i className="fab fa-pinterest-p"></i></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Tautan Cepat</h4>
              <ul className="space-y-4 text-gray-400 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Lacak Pesanan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Panduan Ukuran</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Info Pengiriman</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kebijakan Pengembalian</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Kategori</h4>
              <ul className="space-y-4 text-gray-400 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Gaun Impian</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Harian Santai</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gaun Pesta</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Baju Tidur Nyaman</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-gray-400 font-light mb-6">Dapatkan diskon 10% untuk pesanan pertama Anda!</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email Anda" 
                  className="bg-gray-800 border-none rounded-l-xl px-4 py-3 flex-1 text-sm outline-none focus:ring-1 focus:ring-[#ff9a9e]" 
                />
                <button className="bg-[#ff9a9e] px-4 rounded-r-xl hover:bg-[#ff4757] transition-colors">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-sm">
            &copy; 2024 Deana Store. Dibuat dengan <i className="fas fa-heart text-red-500"></i> untuk kebahagiaan si kecil.
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
      />
      <AIStylist products={PRODUCTS} />
    </div>
  );
};

export default App;
