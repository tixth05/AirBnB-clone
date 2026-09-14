'use client';

import React, { useState } from 'react';
import { Plus, Minus, Search, ChevronRight } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <div id="location-section" className="py-10 border-b border-[#EBEBEB] scroll-mt-24">
      <h3 className="text-[22px] font-semibold text-[#222222]">Where you'll be</h3>
      <p className="text-base text-[#222222] mt-1 mb-6">Candolim, Goa, India</p>

      {/* Styled Map Container matching reference coastline & grid */}
      <div className="relative w-full h-[480px] rounded-2xl overflow-hidden border border-[#DDDDDD]">
        <img
          src="/images/map_full.png"
          alt="Map showing Candolim, Goa, India"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Subtext below map matching reference */}
      <div className="mt-6 text-base text-[#222222]">
        <p className="text-base text-[#222222]">Exact location will be provided after booking.</p>
        <div className="mt-8">
          <h4 className="text-base font-semibold text-[#222222]">Neighbourhood highlights</h4>
          <p className="text-base text-[#222222] mt-1 leading-relaxed">
            Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions.
          </p>
          <button className="mt-2 inline-flex items-center gap-1 font-semibold underline text-[#222222] hover:text-black cursor-pointer">
            <span>Show more</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
