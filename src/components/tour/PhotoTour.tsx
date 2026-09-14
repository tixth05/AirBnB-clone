'use client';

import React, { useEffect } from 'react';
import { ChevronLeft, Share, Heart } from 'lucide-react';
import { TourRoom, TourPhoto } from '@/types/listing';

interface PhotoTourProps {
  rooms: TourRoom[];
  allPhotos: TourPhoto[];
  isOpen: boolean;
  initialTarget?: string;
  isSaved: boolean;
  onClose: () => void;
  onSelectPhoto: (globalIndex: number) => void;
  onToggleSave: () => void;
  onShare: () => void;
}

export const PhotoTour: React.FC<PhotoTourProps> = ({
  rooms,
  allPhotos,
  isOpen,
  initialTarget,
  isSaved,
  onClose,
  onSelectPhoto,
  onToggleSave,
  onShare,
}) => {
  useEffect(() => {
    if (isOpen && initialTarget) {
      const timer = setTimeout(() => {
        const photoEl = document.getElementById(`tour-photo-${initialTarget}`);
        const roomEl = document.getElementById(`room-${initialTarget}`);
        const target = photoEl || roomEl;
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialTarget]);

  if (!isOpen) return null;

  const scrollToRoom = (roomId: string) => {
    const el = document.getElementById(`room-${roomId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getGlobalIndex = (photoId: string) => {
    const idx = allPhotos.findIndex((p) => p.id === photoId);
    return idx >= 0 ? idx : 0;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
      className="fixed inset-0 z-50 bg-white overflow-y-auto"
    >
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sm:px-12 select-none">
        <button
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition text-[#222222]"
          aria-label="Back to listing"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        <h1 className="font-semibold text-base text-[#222222]">Photo tour</h1>

        <div className="flex items-center gap-2">
          <button
            onClick={onShare}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition text-[#222222]"
            aria-label="Share"
          >
            <Share className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleSave}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition text-[#222222]"
            aria-label="Save"
          >
            <Heart
              className={`w-4 h-4 ${
                isSaved ? 'fill-[#FF385C] text-[#FF385C]' : 'text-[#222222]'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-[1280px] mx-auto px-6 pt-8 pb-24">
        {/* Quick Navigation Thumbnail Cards Grid */}
        <section aria-label="Room categories" className="mb-14 select-none">
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4 sm:gap-6">
            {rooms.slice(0, 8).map((room) => (
              <button
                key={room.id}
                onClick={() => scrollToRoom(room.id)}
                className="flex flex-col text-left group cursor-pointer focus:outline-none"
              >
                <div className="w-full aspect-[223/210] rounded-xl overflow-hidden bg-gray-100 border border-gray-100 group-hover:opacity-90 transition shadow-sm">
                  <img
                    src={room.thumbnailUrl}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    loading="lazy"
                  />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#222222] mt-2 group-hover:underline leading-snug">
                  {room.title}
                </span>
              </button>
            ))}
          </div>

          {/* Row 2: Additional photos */}
          {rooms.length > 8 && (
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4 sm:gap-6 mt-6">
              {rooms.slice(8).map((room) => (
                <button
                  key={room.id}
                  onClick={() => scrollToRoom(room.id)}
                  className="flex flex-col text-left group cursor-pointer focus:outline-none"
                >
                  <div className="w-full aspect-[223/210] rounded-xl overflow-hidden bg-gray-100 border border-gray-100 group-hover:opacity-90 transition shadow-sm">
                    <img
                      src={room.thumbnailUrl}
                      alt={room.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#222222] mt-2 group-hover:underline leading-snug">
                    {room.title}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Room Sections */}
        <div className="space-y-20">
          {rooms.map((room) => (
            <section
              key={room.id}
              id={`room-${room.id}`}
              className="scroll-mt-24 md:grid md:grid-cols-12 md:gap-12 pt-4"
            >
              {/* Left Column: Room title and description */}
              <div className="md:col-span-4 mb-6 md:mb-0">
                <div className="md:sticky md:top-24">
                  <h2 className="text-[26px] font-semibold text-[#222222] tracking-tight leading-8">
                    {room.title}
                  </h2>
                  {room.subtitle && (
                    <p className="text-sm text-[#717171] mt-2 font-normal leading-relaxed">
                      {room.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: Room photos */}
              <div className="md:col-span-8 flex flex-col gap-3">
                {renderRoomPhotos(room.photos, getGlobalIndex, onSelectPhoto)}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};

function renderRoomPhotos(
  photos: TourPhoto[],
  getGlobalIndex: (photoId: string) => number,
  onSelectPhoto: (idx: number) => void
) {
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < photos.length) {
    const current = photos[i];

    if (current.span === 'full') {
      const globalIdx = getGlobalIndex(current.id);
      elements.push(
        <div
          key={current.id}
          id={`tour-photo-${current.id}`}
          onClick={() => onSelectPhoto(globalIdx)}
          className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 cursor-pointer group hover:brightness-[0.97] transition select-none scroll-mt-24"
        >
          <img
            src={current.url}
            alt={current.alt}
            className="w-full h-full object-cover group-hover:scale-101 transition duration-300"
            loading="lazy"
          />
        </div>
      );
      i += 1;
    } else {
      // Check if next is also half
      const next = photos[i + 1];
      if (next && next.span === 'half') {
        const idx1 = getGlobalIndex(current.id);
        const idx2 = getGlobalIndex(next.id);
        elements.push(
          <div key={`pair-${current.id}-${next.id}`} className="grid grid-cols-2 gap-3">
            <div
              id={`tour-photo-${current.id}`}
              onClick={() => onSelectPhoto(idx1)}
              className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 cursor-pointer group hover:brightness-[0.97] transition select-none scroll-mt-24"
            >
              <img
                src={current.url}
                alt={current.alt}
                className="w-full h-full object-cover group-hover:scale-101 transition duration-300"
                loading="lazy"
              />
            </div>
            <div
              id={`tour-photo-${next.id}`}
              onClick={() => onSelectPhoto(idx2)}
              className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 cursor-pointer group hover:brightness-[0.97] transition select-none scroll-mt-24"
            >
              <img
                src={next.url}
                alt={next.alt}
                className="w-full h-full object-cover group-hover:scale-101 transition duration-300"
                loading="lazy"
              />
            </div>
          </div>
        );
        i += 2;
      } else {
        const idx1 = getGlobalIndex(current.id);
        elements.push(
          <div
            key={current.id}
            id={`tour-photo-${current.id}`}
            onClick={() => onSelectPhoto(idx1)}
            className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 cursor-pointer group hover:brightness-[0.97] transition select-none scroll-mt-24"
          >
            <img
              src={current.url}
              alt={current.alt}
              className="w-full h-full object-cover group-hover:scale-101 transition duration-300"
              loading="lazy"
            />
          </div>
        );
        i += 1;
      }
    }
  }

  return elements;
}

