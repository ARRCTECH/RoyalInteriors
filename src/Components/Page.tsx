'use client';

import { useState, useEffect } from 'react';

export default function Page() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const slides = [
    {
      id: 0,
      number: '01',
      title: 'Metropolitan Living',
      subtitle: 'Contemporary Elegance',
      description: 'Sophisticated urban spaces designed for modern living. Clean lines, premium materials, and functional beauty create an environment that inspires.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&h=900&fit=crop',
      accentColor: '#c89b6e',
      backgroundColor: '#2a2420'
    },
    {
      id: 1,
      number: '02',
      title: 'Coastal Sanctuary',
      subtitle: 'Beachfront Paradise',
      description: 'Light-filled interiors celebrating natural beauty. Serene spaces where coastal charm meets refined luxury and relaxation.',
      image: 'https://images.unsplash.com/photo-1617325247661-675ab4b64585?w=1600&h=900&fit=crop',
      accentColor: '#a8876b',
      backgroundColor: '#3a3228'
    },
    {
      id: 2,
      number: '03',
      title: 'Minimalist Luxury',
      subtitle: 'Essential Design',
      description: 'Curated minimalism where every element serves purpose. Understated elegance and timeless sophistication in perfect harmony.',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1600&h=900&fit=crop',
      accentColor: '#9d8b7e',
      backgroundColor: '#252220'
    },
    {
      id: 3,
      number: '04',
      title: 'Heritage Estate',
      subtitle: 'Timeless Elegance',
      description: 'Classic design principles reimagined for contemporary living. Understated sophistication meets modern comfort in exquisite harmony.',
      image: 'https://images.unsplash.com/photo-1538708149895-fbcd11e4a711?w=1600&h=900&fit=crop',
      accentColor: '#8b7355',
      backgroundColor: '#1a1a1a'
    },
  ];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [autoPlay, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoPlay(false);
  };

  const slide = slides[currentSlide];

  return (
    <div className="w-full h-screen bg-black text-white overflow-hidden">
      {/* Premium Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="text-xs font-light tracking-[0.3em] uppercase">
            Royal Interiors & Décor
          </div>
          <nav className="hidden lg:flex gap-12 items-center">
            <a href="#" className="text-xs font-light tracking-wide hover:text-gray-400 transition-colors duration-300">About</a>
            <a href="#" className="text-xs font-light tracking-wide hover:text-gray-400 transition-colors duration-300">Work</a>
            <a href="#" className="text-xs font-light tracking-wide hover:text-gray-400 transition-colors duration-300">Services</a>
            <a href="#" className="text-xs font-light tracking-wide hover:text-gray-400 transition-colors duration-300">Contact</a>
          </nav>
          <button className="text-white hover:opacity-60 transition-opacity">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Carousel */}
      <div className="relative w-full h-full pt-20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 pt-20">
          {slides.map((s, idx) => (
            <div
              key={s.id}
              className="absolute inset-0 transition-opacity duration-1000"
              style={{ opacity: idx === currentSlide ? 1 : 0 }}
            >
              <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
            </div>
          ))}
        </div>

        {/* Left Content Panel */}
        <div className="absolute inset-0 pt-20 flex items-center">
          <div className="w-full lg:w-1/2 px-8 lg:px-16 py-12 z-10">
            <div className="max-w-2xl space-y-8 animate-fadeInUp">
              {/* Slide Number */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-light" style={{ color: slide.accentColor }}>
                  {slide.number}
                </span>
                <div className="flex-1 h-px bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${slide.accentColor}, transparent)` }} />
              </div>

              {/* Title */}
              <div className="space-y-2">
                <p className="text-xs font-light tracking-[0.2em] text-gray-400 uppercase">
                  {slide.subtitle}
                </p>
                <h1 className="text-6xl lg:text-7xl font-light leading-tight tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
                  {slide.title}
                </h1>
              </div>

              {/* Description */}
              <p className="text-base font-light text-gray-300 leading-relaxed max-w-xl">
                {slide.description}
              </p>

              {/* CTA Buttons */}
              <div className="flex items-center gap-8 pt-6">
                <button 
                  className="px-8 py-3 text-xs font-light tracking-widest uppercase border transition-all duration-300 hover:translate-x-2"
                  style={{
                    borderColor: slide.accentColor,
                    color: slide.accentColor
                  }}
                >
                  View Project →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Navigation Card */}
        <div className="absolute bottom-12 right-8 lg:right-16 z-20">
          <div className="hidden lg:block space-y-4">
            {/* Thumbnail with Border */}
            <div 
              className="w-48 h-56 rounded-xl overflow-hidden border-2 shadow-2xl hover:shadow-3xl transition-shadow duration-300"
              style={{ borderColor: slide.accentColor }}
            >
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            </div>

            {/* Info Card */}
            <div 
              className="w-48 p-6 rounded-xl backdrop-blur-md border border-white/10"
              style={{ backgroundColor: `${slide.accentColor}15` }}
            >
              <p className="text-xs font-light text-gray-400 mb-2 uppercase tracking-wide">Featured Project</p>
              <h3 className="text-sm font-light mb-4" style={{ color: slide.accentColor }}>
                {slide.title}
              </h3>
              <button 
                onClick={nextSlide}
                className="text-xs font-light tracking-widest uppercase hover:opacity-60 transition-opacity"
                style={{ color: slide.accentColor }}
              >
                NEXT →
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-12 left-8 lg:left-16 z-20 flex items-center gap-8">
          {/* Arrow Buttons */}
          <div className="flex gap-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              <span className="text-lg font-light">←</span>
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              <span className="text-lg font-light">→</span>
            </button>
          </div>
        </div>

        {/* Slide Indicators - Bottom Center */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentSlide(idx);
                setAutoPlay(false);
              }}
              className="transition-all duration-400"
              style={{
                width: idx === currentSlide ? '32px' : '8px',
                height: '2px',
                backgroundColor: idx === currentSlide ? slide.accentColor : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>

      <style >{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out;
        }

        @font-face {
          font-family: 'Georgia';
          src: local('Georgia'), local('Georgia'), serif;
        }
      `}</style>
    </div>
  );
}
