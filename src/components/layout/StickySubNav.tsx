'use client';

import React, { useEffect, useState } from 'react';
import { Star } from 'lucide-react';

interface StickySubNavProps {
  onReserveClick: () => void;
}

export const StickySubNav: React.FC<StickySubNavProps> = ({ onReserveClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<'photos' | 'amenities' | 'reviews' | 'location'>('photos');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver for robust section detection
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.id === 'photos-section') setActiveSection('photos');
          else if (entry.target.id === 'amenities-section') setActiveSection('amenities');
          else if (entry.target.id === 'reviews-section') setActiveSection('reviews');
          else if (entry.target.id === 'location-section') setActiveSection('location');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '-100px 0px -60% 0px',
      threshold: 0,
    });

    const sections = ['photos-section', 'amenities-section', 'reviews-section', 'location-section'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <nav
      aria-label="Secondary in-page navigation"
      className="fixed top-0 left-0 right-0 z-30 bg-white border-b border-[#EBEBEB] shadow-xs transition-all duration-200 select-none"
    >
      <div className="max-w-[1280px] mx-auto h-20 flex items-center justify-between px-6">
        {/* Left: Scroll-spy Links */}
        <div className="flex items-center gap-8 h-full">
          <button
            onClick={() => scrollTo('photos-section')}
            className={`h-full flex items-center text-sm font-semibold border-b-2 transition ${
              activeSection === 'photos'
                ? 'border-[#222222] text-[#222222]'
                : 'border-transparent text-[#222222] hover:text-black'
            }`}
          >
            Photos
          </button>
          <button
            onClick={() => scrollTo('amenities-section')}
            className={`h-full flex items-center text-sm font-semibold border-b-2 transition ${
              activeSection === 'amenities'
                ? 'border-[#222222] text-[#222222]'
                : 'border-transparent text-[#222222] hover:text-black'
            }`}
          >
            Amenities
          </button>
          <button
            onClick={() => scrollTo('reviews-section')}
            className={`h-full flex items-center text-sm font-semibold border-b-2 transition ${
              activeSection === 'reviews'
                ? 'border-[#222222] text-[#222222]'
                : 'border-transparent text-[#222222] hover:text-black'
            }`}
          >
            Reviews
          </button>
          <button
            onClick={() => scrollTo('location-section')}
            className={`h-full flex items-center text-sm font-semibold border-b-2 transition ${
              activeSection === 'location'
                ? 'border-[#222222] text-[#222222]'
                : 'border-transparent text-[#222222] hover:text-black'
            }`}
          >
            Location
          </button>
        </div>

        {/* Right: Pricing & Reserve CTA */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-base font-bold text-[#222222]">
              ₹28,499 <span className="font-normal text-sm text-[#717171]">for 5 nights</span>
            </div>
            <div className="flex items-center justify-end gap-1 text-xs font-semibold text-[#222222]">
              <Star className="w-3 h-3 fill-current text-[#222222]" />
              <span>4.95</span>
              <span className="text-[#717171]">·</span>
              <span className="underline text-[#717171]">19 reviews</span>
            </div>
          </div>

          <button
            onClick={onReserveClick}
            className="px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#E00B41] via-[#D70466] to-[#BD1E59] hover:brightness-105 active:scale-95 transition text-sm shadow-sm cursor-pointer"
          >
            Reserve
          </button>
        </div>
      </div>
    </nav>
  );
};
