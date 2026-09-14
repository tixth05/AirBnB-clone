'use client';

import React from 'react';
import { Star } from 'lucide-react';

export const GuestFavouriteCard: React.FC = () => {
  return (
    <div className="my-6 border border-[#DDDDDD] rounded-2xl p-6 flex items-center justify-between bg-white shadow-xs">
      {/* Laurel Graphic + Title */}
      <div className="flex items-center">
        <img
          src="/images/guest_favourite_badge.png"
          alt="Guest favourite"
          className="h-[52px] w-auto select-none"
        />
      </div>

      {/* Middle Explanatory Text */}
      <div className="text-[15px] text-[#222222] font-semibold max-w-[270px] leading-snug px-4">
        One of the most loved homes on Airbnb, according to guests
      </div>

      {/* Ratings & Reviews Stats with vertical divider */}
      <div className="flex items-center text-center">
        <div className="px-4">
          <div className="text-xl font-bold text-[#222222]">4.95</div>
          <div className="flex items-center justify-center gap-0.5 mt-0.5 text-[#222222]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 fill-current text-[#222222]" />
            ))}
          </div>
        </div>

        <div className="h-9 w-px bg-[#DDDDDD]" />

        <div className="px-4">
          <div className="text-xl font-bold text-[#222222]">19</div>
          <div className="text-xs font-semibold text-[#222222] underline mt-0.5 cursor-pointer">Reviews</div>
        </div>
      </div>
    </div>
  );
};
