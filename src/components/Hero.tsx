import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  const handleNavigateToShop = () => {
    navigate('/shop');
  };

  return (
    <section 
      className="relative overflow-hidden bg-cover bg-center min-h-screen flex items-end"
      style={{ backgroundImage: "url('/images/hero-background.png')" }}
    >
      {/* The container is now vertically centered and has symmetrical padding */}
      <div className="container mx-auto px-4 pt-16 lg:pt-24 relative">
        <div className="flex flex-col lg:flex-row items-center lg:items-end gap-12">
          
          {/* Left side: Text content. Vertically centered on large screens. */}
          <div className="flex-1 text-center lg:text-left lg:self-center z-10 pb-12 lg:pb-24">
            <h1 className="text-5xl lg:text-8xl font-bold text-gray-900 mb-8 leading-tight font-header flex flex-wrap items-center gap-x-4 justify-center lg:justify-start">
              <span>Hi, I'm Sadie—and I love to</span>
              <img src="/images/crochet-text-2.png" alt="crochet!" className="h-40 lg:h-56" />
            </h1>
            
            <p className="text-2xl text-gray-900 mb-10 leading-relaxed font-body">
              Custom crocheted ducks and cuddly friends, made just for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={handleNavigateToShop}
                className="bg-pink-500 hover:bg-pink-600 text-gray-900 px-10 py-5 rounded-lg font-semibold text-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl font-body border-2 border-gray-900">
                Shop Ducks &amp; Animals
              </button>
              <button 
                onClick={handleNavigateToShop}
                className="bg-green-500 hover:bg-green-600 text-gray-900 px-10 py-5 rounded-lg font-semibold text-xl transition-all duration-200 flex items-center justify-center group font-body border-2 border-gray-900">
                Design Your Own
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>
          
          {/* Right side: Image content, remains aligned to the bottom */}
          <div className="flex-1">
            <img 
              src="/images/hero-sadie.png" 
              alt="Sadie, the crochet artist" 
              className="w-full max-w-3xl mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
