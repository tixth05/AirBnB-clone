'use client';

import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { TourPhoto } from '@/types/listing';

interface LightboxProps {
  photos: TourPhoto[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onOpenTour?: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  currentIndex,
  isOpen,
  onClose,
  onOpenTour,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !photos[currentIndex]) return null;

  const currentPhoto = photos[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === photos.length - 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      className="fixed inset-0 z-50 bg-white flex flex-col justify-between select-none"
    >
      {/* Top Controls Bar */}
      <header className="h-16 flex items-center justify-between px-6 sm:px-10 text-[#222222] z-10">
        {/* Left: 9-dots icon to return to Photo Tour */}
        <div className="flex items-center">
          {onOpenTour ? (
            <button
              onClick={onOpenTour}
              className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center transition text-[#222222]"
              aria-label="View photo tour"
            >
              <LayoutGrid className="w-5 h-5 stroke-[2]" />
            </button>
          ) : (
            <div className="w-9 h-9" />
          )}
        </div>

        {/* Center: Room Title */}
        <div className="font-semibold text-base text-[#222222]">
          {currentPhoto.roomTitle || 'Photos'}
        </div>

        {/* Right: Counter and Close */}
        <div className="flex items-center gap-4 text-sm font-medium text-[#222222]">
          <span>
            {currentIndex + 1} of {photos.length}
          </span>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center transition text-[#222222]"
            aria-label="Close photo viewer"
          >
            <X className="w-5 h-5 stroke-[2]" />
          </button>
        </div>
      </header>

      {/* Main Image Viewport with Prev / Next Navigation */}
      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-16 overflow-hidden">
        {/* Prev Button */}
        <button
          onClick={onPrev}
          disabled={isFirst}
          className={`absolute left-4 sm:left-8 w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center text-[#222222] shadow-md transition z-20 ${
            isFirst
              ? 'opacity-25 cursor-not-allowed'
              : 'hover:scale-105 active:scale-95 cursor-pointer hover:border-gray-400'
          }`}
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Centered Large Photo */}
        <div className="max-h-[82vh] max-w-[85vw] flex items-center justify-center">
          <img
            src={currentPhoto.url}
            alt={currentPhoto.alt}
            className="max-h-[82vh] max-w-[85vw] object-contain rounded-2xl shadow-sm transition duration-200"
          />
        </div>

        {/* Next Button */}
        <button
          onClick={onNext}
          disabled={isLast}
          className={`absolute right-4 sm:right-8 w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center text-[#222222] shadow-md transition z-20 ${
            isLast
              ? 'opacity-25 cursor-not-allowed'
              : 'hover:scale-105 active:scale-95 cursor-pointer hover:border-gray-400'
          }`}
          aria-label="Next photo"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>

      {/* Bottom spacer / caption if present */}
      <div className="h-6 flex items-center justify-center text-xs text-[#717171] px-6">
        {currentPhoto.caption || ''}
      </div>
    </div>
  );
};

