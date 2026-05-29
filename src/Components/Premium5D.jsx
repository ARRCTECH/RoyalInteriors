'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export default function Page() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [imagesReady, setImagesReady] = useState(false);
  const transitionTimerRef = useRef(null);
  const slideTimerRef = useRef(null);

  const slides = [
    {
      id: 0,
      title: 'Interior',
      subtitle: 'Design',
      description: 'Transform your space into a sanctuary of elegance and comfort. Our expertly curated designs showcase the perfect blend of functionality and aesthetic excellence.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop',
      bgColor: 'from-orange-600 to-orange-900',
      accentColor: '#ea580c'
    },
    {
      id: 1,
      title: 'Contemporary',
      subtitle: 'Living',
      description: 'Embrace simplicity and sophistication. Our contemporary designs focus on clean lines and premium materials for spaces that inspire and rejuvenate.',
      image: 'https://images.unsplash.com/photo-1617325247661-675ab4b64585?w=1200&h=800&fit=crop',
      bgColor: 'from-red-500 to-orange-700',
      accentColor: '#ef4444'
    },
    {
      id: 2,
      title: 'Luxury',
      subtitle: 'Design',
      description: 'Experience uncompromising luxury. Each project is a masterpiece of meticulous attention to detail, premium materials, and timeless elegance.',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop',
      bgColor: 'from-amber-800 to-yellow-900',
      accentColor: '#b45309'
    },
    {
      id: 3,
      title: 'Residential',
      subtitle: 'Spaces',
      description: 'Create your dream home with our residential design expertise. From concept to completion, we ensure every detail reflects your unique lifestyle and vision.',
      image: 'https://images.unsplash.com/photo-1538708149895-fbcd11e4a711?w=1200&h=800&fit=crop',
      bgColor: 'from-gray-800 to-gray-900',
      accentColor: '#ffffff'
    },
  ];

  // Preload ALL images BEFORE showing anything
  useEffect(() => {
    let loadedCount = 0;
    const totalImages = slides.length;
    
    slides.forEach((slide, idx) => {
      const img = new Image();
      img.src = slide.image;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setImagesReady(true); // All images ready, now show the carousel
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setImagesReady(true);
        }
      };
    });
  }, []);

  const changeSlide = useCallback((newIndex) => {
    setCurrentSlide(newIndex);
  }, []);

  // Auto-play only after images are ready
  useEffect(() => {
    if (!autoPlay || !imagesReady) return;
    
    slideTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    
    return () => {
      if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    };
  }, [autoPlay, imagesReady, slides.length]);

  const nextSlide = () => {
    if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoPlay(false);
  };

  const slide = slides[currentSlide];

  // Don't show anything until all images are preloaded
  if (!imagesReady) {
    return (
      <div className="w-full h-screen bg-black" />
    ); // Complete black screen, no loader, no flash
  }

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      <div className="relative w-full h-full pt-16 flex">
        
        {/* Left Content Section */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-16 z-20 relative" style={{background: `linear-gradient(135deg, ${slide.bgColor})`}}>
          <div className="max-w-xl space-y-6 animate-fadeIn">
            <h1 className="text-5xl md:text-6xl font-serif text-white leading-tight">
              {slide.title}
              <br />
              <span className="text-3xl md:text-4xl font-light italic">{slide.subtitle}</span>
            </h1>
            
            <p className="text-sm md:text-base text-white/90 leading-relaxed max-w-md">
              {slide.description}
            </p>

            <div className="flex items-center gap-4 pt-4">
              <button className="px-6 py-2 bg-white text-[#1a1a1a] font-semibold text-xs uppercase hover:bg-opacity-90 transition-all duration-300">
                Read More
              </button>
              <button onClick={nextSlide} className="group flex items-center gap-2 cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center group-hover:bg-white/10 transition-all duration-300">
                  <span className="text-xs text-white font-bold">Next</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Image Section - ALL images rendered from start, smooth transitions */}
        <div className="hidden md:flex w-1/2 relative items-center justify-center overflow-hidden">
          {slides.map((s, idx) => (
            <div
              key={s.id}
              className="absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out"
              style={{
                opacity: idx === currentSlide ? 1 : 0,
                transform: idx === currentSlide ? 'scale(1)' : 'scale(1.05)',
                transition: 'opacity 1000ms ease-in-out, transform 8000ms ease-in-out',
                zIndex: idx === currentSlide ? 10 : 0
              }}
            >
              <img
                src={s.image}
                alt={s.title}
                className="w-full h-full object-cover"
                style={{
                  objectFit: 'cover',
                  width: '100%',
                  height: '100%'
                }}
              />
            </div>
          ))}
        </div>

        {/* Navigation Overlay Cards */}
        <div className="absolute bottom-8 right-8 md:right-12 md:bottom-12 z-30 flex flex-col gap-4">
          <div className="w-28 h-32 md:w-32 md:h-40 rounded-lg border-4 overflow-hidden" style={{borderColor: slide.accentColor, boxShadow: `0 8px 32px rgba(0,0,0,0.3)`}}>
            <img 
              src={slide.image} 
              alt="Current"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-28 h-20 md:w-32 md:h-24 rounded-lg p-2 md:p-3 text-white font-light text-xs md:text-sm leading-tight" style={{backgroundColor: slide.accentColor, opacity: 0.95}}>
            <p className="font-bold text-[10px] md:text-xs uppercase tracking-wider mb-1">Featured</p>
            <p className="line-clamp-3 text-[9px] md:text-xs">{slide.description.substring(0, 40)}...</p>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="absolute bottom-8 left-8 md:left-12 z-30 flex gap-4">
          <button 
            onClick={prevSlide}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
          >
            <span className="text-lg md:text-xl">←</span>
          </button>
          <button 
            onClick={nextSlide}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
          >
            <span className="text-lg md:text-xl">→</span>
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (slideTimerRef.current) clearInterval(slideTimerRef.current);
                setCurrentSlide(idx);
                setAutoPlay(false);
              }}
              className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentSlide 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Restart Button */}
        <button 
          onClick={() => {
            if (slideTimerRef.current) clearInterval(slideTimerRef.current);
            setCurrentSlide(0);
            setAutoPlay(true);
          }}
          className="absolute top-20 right-8 z-30 text-white hover:opacity-70 transition-opacity text-xs font-light cursor-pointer"
        >
          Restart
        </button>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}