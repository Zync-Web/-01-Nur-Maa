// FeaturedProducts.tsx
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { Product } from '@/lib/types';
import { motion, useInView } from 'framer-motion';
import { FaFire } from 'react-icons/fa';
import product3 from '@/assets/images/product3.png';
import product2 from '@/assets/images/product2.png';
import bottle1 from '@/assets/images/—Pngtree—blue perfume glass bottle elegant_20856067.png';
import bg1 from '@/assets/images/fg3.png';
import bg2 from '@/assets/images/bg2.png';
import bg3 from '@/assets/images/bg3.png';
 // Import your light background image

const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'Granola',
    category: 'food',
    description: "Fuel your day with our handcrafted Granola, a delicious and nutritious mix of roasted nuts, seeds, oats, and natural jaggery—lightly toasted in pure cold-pressed coconut oil. This wholesome blend is rich in fiber, protein, and healthy fats, making it an ideal breakfast, snack, or pre/post-workout meal. Unlike commercial granolas, ours is free from refined sugar, preservatives, and artificial flavors—offering a guilt-free crunch that’s as clean as it is delicious.",
    price: 195,
    image: 'https://cookieandkate.com/images/2015/10/healthy-granola-recipe-1-1.jpg',
    rating: 4.8,
    featured: true,
    bgImage: 'https://png.pngtree.com/png-vector/20240102/ourmid/pngtree-a-rustic-wooden-bowl-filled-with-barley-grains-graphed-on-a-png-image_11075547.png',
    fgImage: 'https://png.pngtree.com/png-vector/20240102/ourmid/pngtree-a-rustic-wooden-bowl-filled-with-barley-grains-graphed-on-a-png-image_11075547.png'
  },
  {
    id: '2',
    name: 'Sprouted Ragi Powder',
    category: 'food',
    description: "Sprouted Ragi Powder – Naturally Nutritious & Wholesome Carefully prepared from 100% whole ragi grains, our Sprouted Ragi Powder is a powerhouse of nutrition. The grains are traditionally sprouted to enhance bioavailability, gently dried, and finely milled to preserve their natural goodness. Rich in calcium, iron, and dietary fiber, sprouted ragi supports strong bones, aids digestion, and helps maintain healthy blood sugar levels. This gluten-free superfood is perfect for porridge, dosa, health drinks, or baking. Ideal for growing children, fitness enthusiasts, and anyone seeking a healthy alternative to refined flours.",
    price: 80,
    image: 'https://ucarecdn.com/b32a6e19-4629-463b-83f4-7ea72be864bd/-/format/auto/',
    rating: 5.0,
    featured: true,
    bgImage: 'https://png.pngtree.com/png-vector/20240102/ourmid/pngtree-a-rustic-wooden-bowl-filled-with-barley-grains-graphed-on-a-png-image_11075547.png',
    fgImage: 'https://png.pngtree.com/png-vector/20240102/ourmid/pngtree-a-rustic-wooden-bowl-filled-with-barley-grains-graphed-on-a-png-image_11075547.png'
  },
  {
    id: '3',
    name: 'Kambu Puttu Mix',
    category: 'food',
    description: "Rekindle the flavors of your grandmother’s kitchen with our Kambu Puttu Mix, made from premium pearl millet (kambu) blended with a touch of cardamom and natural salt. This wholesome puttu mix is stone-ground and prepared in small batches to retain its natural aroma, fiber, and nutritional richness. Just steam the mix and enjoy it hot with jaggery, grated coconut, or a drizzle of ghee for a delicious and satisfying meal. It’s a perfect, quick-fix breakfast or evening tiffin that’s both filling and gut-friendly.",
    price: 110,
    image: 'https://c7.staticflickr.com/9/8637/29774838446_3e7f7ccc79_o.jpg',
    rating: 4.6,
    featured: true,
    bgImage: 'https://png.pngtree.com/png-vector/20240102/ourmid/pngtree-a-rustic-wooden-bowl-filled-with-barley-grains-graphed-on-a-png-image_11075547.png',
    fgImage: 'https://png.pngtree.com/png-vector/20240102/ourmid/pngtree-a-rustic-wooden-bowl-filled-with-barley-grains-graphed-on-a-png-image_11075547.png'
  }
];

const FeaturedProducts: React.FC<{ onQuickPurchase?: (product: Product) => void }> = ({ onQuickPurchase }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const [mobileIndex, setMobileIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Mobile swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX !== null) {
      const diffX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) setMobileIndex((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
        else setMobileIndex((prev) => (prev + 1) % featuredProducts.length);
      }
    }
    setTouchStartX(null);
  };

  return (
    <motion.section 
      ref={ref}
      className="relative py-16 md:py-24"
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{
        backgroundImage: 'url(https://i.pinimg.com/736x/89/4b/e4/894be4cc36d0e777a2c5129d6c4dd17d.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Semi-transparent overlay to ensure text readability */}
      <div 
        className="absolute inset-0 opacity-50" 
        style={{ background: 'linear-gradient(to right, #1b024b, #4a0124)' }}
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#EBEBD3] mb-3 sm:mb-4">
            Featured Products
          </h2>
          <p className="text-base sm:text-lg text-[#ffffff] max-w-2xl mx-auto">
            Discover our premium selection of natural products
          </p>
        </div>
        {/* Desktop grid */}
        <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard 
              key={product.id}
              product={product} 
              onQuickPurchase={onQuickPurchase}
            />
          ))}
        </div>
        {/* Mobile slider */}
        <div className="sm:hidden w-full flex flex-col items-center">
          <div
            className="w-full flex justify-center items-center relative"
            style={{ minHeight: 320 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="w-full max-w-xs mx-auto">
              <ProductCard 
                product={featuredProducts[mobileIndex]} 
                onQuickPurchase={onQuickPurchase}
              />
            </div>
            {/* Slide dots */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 mt-2">
              {featuredProducts.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${mobileIndex === idx ? 'bg-[#EBEBD3]' : 'bg-[#EBEBD3] opacity-50'}`}
                  onClick={() => setMobileIndex(idx)}
                  aria-label={`Go to slide ${idx+1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
     
    </motion.section>
  );
};

export default FeaturedProducts;