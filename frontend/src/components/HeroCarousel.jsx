import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: 'Sonic 700 Wireless',
    subtitle: 'The new standard in professional audio. 40-hour battery, ANC, and high-fidelity sound.',
    image: '/images/products/sonic700_front.png',
    buttonText: 'Buy Now',
    link: '/?keyword=Sonic%20700',
    highlight: 'NEW ARRIVAL',
    theme: 'blue'
  },
  {
    id: 2,
    title: 'Modern Living',
    subtitle: 'Elevate your morning routine with state-of-the-art smart home appliances.',
    image: '/images/carousel_coffee_maker.png',
    buttonText: 'Explore Home',
    link: '/?category=Kitchen',
    highlight: 'ESSENTIALS',
    theme: 'orange'
  },
  {
    id: 3,
    title: 'Tech Upgrade',
    subtitle: 'Powerful performance meet stunning design. Explore our latest electronics collection.',
    image: '/images/carousel_headphones.png',
    buttonText: 'Shop Electronics',
    link: '/?category=Electronics',
    highlight: 'TOP RATED',
    theme: 'purple'
  },
  {
    id: 4,
    title: 'Winter Style',
    subtitle: 'Discover the latest trends in luxury apparel and outerwear for the cold season.',
    image: '/images/carousel_fashion.png',
    buttonText: 'View Clothing',
    link: '/?category=Clothing',
    highlight: 'COLLECTION',
    theme: 'pink'
  }
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div 
      className="relative w-full h-[550px] md:h-[650px] lg:h-[750px] overflow-hidden bg-gray-950 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slides Container */}
      <div 
        className="flex transition-transform duration-1000 cubic-bezier(0.4, 0, 0.2, 1) h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full h-full relative flex-shrink-0">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="w-full h-full object-cover transform transition-transform duration-[10s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/70 to-transparent"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)]"></div>
            </div>

            {/* Slide Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-6 md:px-12 lg:px-20">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 mb-6 animate-in slide-in-from-left-4 duration-700">
                    <span className={`px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black rounded-full tracking-[0.2em] uppercase`}>
                      {slide.highlight}
                    </span>
                    <div className="h-px w-12 bg-gray-600"></div>
                  </div>
                  
                  <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[0.95] tracking-tighter drop-shadow-2xl animate-in slide-in-from-left-8 duration-700 delay-100">
                    {slide.title.split(' ').map((word, i) => (
                      <span key={i} className={i === 1 ? 'text-blue-500' : ''}>{word} </span>
                    ))}
                  </h2>
                  
                  <p className="text-lg md:text-2xl text-gray-400 mb-10 max-w-xl font-medium leading-relaxed animate-in slide-in-from-left-12 duration-700 delay-200">
                    {slide.subtitle}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 animate-in slide-in-from-left-16 duration-700 delay-300">
                    <Link to={slide.link} className="group relative px-10 py-5 bg-white text-gray-950 rounded-2xl font-black text-lg hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-2xl flex items-center gap-3">
                      {slide.buttonText}
                      <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
                    </Link>
                    <button className="px-10 py-5 bg-gray-900/50 backdrop-blur-md text-white border border-gray-700 rounded-2xl font-bold text-lg hover:bg-gray-800 transition-all flex items-center gap-3">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 right-12 flex gap-4 z-10">
        <button 
          onClick={prevSlide}
          className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white backdrop-blur-xl border border-white/10 transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white backdrop-blur-xl border border-white/10 transition-all duration-300 hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-12 left-12 flex items-center gap-4 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className="group py-2"
          >
            <div className={`h-1 transition-all duration-500 rounded-full ${
              currentSlide === index ? 'w-16 bg-blue-500' : 'w-4 bg-gray-700 group-hover:bg-gray-500'
            }`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
