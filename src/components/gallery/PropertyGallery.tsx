'use client';

import React from 'react';
import { LayoutGrid } from 'lucide-react';
import { ListingPhoto } from '@/types/listing';

interface PropertyGalleryProps {
  photos: ListingPhoto[];
  onOpenTour: (targetPhotoOrRoomId?: string) => void;
  onOpenPhoto?: (index: number) => void;
}

export const PropertyGallery: React.FC<PropertyGalleryProps> = ({
  photos,
  onOpenTour,
}) => {
  const displayPhotos = photos.slice(0, 5);

  return (
    <div className="relative rounded-2xl overflow-hidden h-[490px] grid grid-cols-4 grid-rows-2 gap-2 my-3 select-none">
      {/* Primary Hero Photo - Left 50% */}
      {displayPhotos[0] && (
        <div
          onClick={() => onOpenTour(displayPhotos[0].tourPhotoId || displayPhotos[0].tourRoomId)}
          className="col-span-2 row-span-2 relative cursor-pointer group overflow-hidden bg-gray-100"
        >
          <img
            src={displayPhotos[0].url}
            alt={displayPhotos[0].alt}
            className="w-full h-full object-cover group-hover:brightness-90 transition duration-300"
          />
        </div>
      )}

      {/* Photo 2 (Top Middle) */}
      {displayPhotos[1] && (
        <div
          onClick={() => onOpenTour(displayPhotos[1].tourPhotoId || displayPhotos[1].tourRoomId)}
          className="col-span-1 row-span-1 relative cursor-pointer group overflow-hidden bg-gray-100"
        >
          <img
            src={displayPhotos[1].url}
            alt={displayPhotos[1].alt}
            className="w-full h-full object-cover group-hover:brightness-90 transition duration-300"
          />
        </div>
      )}

      {/* Photo 3 (Top Right) */}
      {displayPhotos[2] && (
        <div
          onClick={() => onOpenTour(displayPhotos[2].tourPhotoId || displayPhotos[2].tourRoomId)}
          className="col-span-1 row-span-1 relative cursor-pointer group overflow-hidden bg-gray-100"
        >
          <img
            src={displayPhotos[2].url}
            alt={displayPhotos[2].alt}
            className="w-full h-full object-cover group-hover:brightness-90 transition duration-300"
          />
        </div>
      )}

      {/* Photo 4 (Bottom Middle) */}
      {displayPhotos[3] && (
        <div
          onClick={() => onOpenTour(displayPhotos[3].tourPhotoId || displayPhotos[3].tourRoomId)}
          className="col-span-1 row-span-1 relative cursor-pointer group overflow-hidden bg-gray-100"
        >
          <img
            src={displayPhotos[3].url}
            alt={displayPhotos[3].alt}
            className="w-full h-full object-cover group-hover:brightness-90 transition duration-300"
          />
        </div>
      )}

      {/* Photo 5 (Bottom Right) */}
      {displayPhotos[4] && (
        <div
          onClick={() => onOpenTour(displayPhotos[4].tourPhotoId || displayPhotos[4].tourRoomId)}
          className="col-span-1 row-span-1 relative cursor-pointer group overflow-hidden bg-gray-100"
        >
          <img
            src={displayPhotos[4].url}
            alt={displayPhotos[4].alt}
            className="w-full h-full object-cover group-hover:brightness-90 transition duration-300"
          />
        </div>
      )}

      {/* "Show all photos" button */}
      <button
        aria-label="Show all photos"
        onClick={(e) => {
          e.stopPropagation();
          onOpenTour();
        }}
        className="absolute bottom-4 right-4 z-10 bg-white text-[#222222] font-semibold text-sm px-3.5 py-1.5 rounded-lg border border-[#222222] shadow-[0_1px_2px_rgba(0,0,0,0.08)] flex items-center gap-2 hover:bg-gray-100 active:scale-95 transition cursor-pointer"
      >
        <svg viewBox="0 0 16 16" className="w-4 h-4 fill-current shrink-0">
          <circle cx="2" cy="2" r="1.5" />
          <circle cx="8" cy="2" r="1.5" />
          <circle cx="14" cy="2" r="1.5" />
          <circle cx="2" cy="8" r="1.5" />
          <circle cx="8" cy="8" r="1.5" />
          <circle cx="14" cy="8" r="1.5" />
          <circle cx="2" cy="14" r="1.5" />
          <circle cx="8" cy="14" r="1.5" />
          <circle cx="14" cy="14" r="1.5" />
        </svg>
        <span>Show all photos</span>
      </button>
    </div>
  );
};
