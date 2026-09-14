'use client';

import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { NearbyStay } from '@/types/listing';

interface MoreStaysNearbyProps {
  stays: NearbyStay[];
}

export const MoreStaysNearby: React.FC<MoreStaysNearbyProps> = ({ stays }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 2;

  const page1Stays = stays.slice(0, 5);
  const page2Stays = stays.slice(5, 10);

  const renderStayCard = (stay: NearbyStay) => (
    <div key={stay.id} className="group cursor-pointer">
      <div className="relative rounded-[16px] overflow-hidden aspect-square mb-2.5 bg-gray-100">
        <img
          src={stay.image}
          alt={stay.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>
      <h4 className="text-[14px] font-medium text-[#222222] line-clamp-2 leading-[18px] mb-1 min-h-[36px]">
        {stay.title}
      </h4>
      <div className="flex items-center gap-1 text-[14px] text-[#222222]">
        <span className="font-semibold">₹{stay.price.toLocaleString()}</span>
        <span className="inline-flex items-center gap-1 text-[13px] text-[#222222] ml-1">
          <Star className="w-3 h-3 fill-[#222222] text-[#222222]" />
          {stay.rating.toFixed(2)}
        </span>
      </div>
    </div>
  );

  return (
    <div id="morestays-section" className="py-10 scroll-mt-24 select-none">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[22px] font-semibold text-[#222222]">More stays nearby</h3>
        <div className="flex items-center gap-3 select-none">
          <span className="text-sm font-medium text-[#222222]">
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition ${
              currentPage === 1
                ? 'border-[#e0e0e0] text-[#c0c0c0] cursor-not-allowed'
                : 'border-[#717171] text-[#222222] hover:border-black cursor-pointer'
            }`}
            aria-label="Previous stays"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2]" />
          </button>
          <button
            onClick={() => setCurrentPage(2)}
            disabled={currentPage === 2}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition ${
              currentPage === 2
                ? 'border-[#e0e0e0] text-[#c0c0c0] cursor-not-allowed'
                : 'border-[#717171] text-[#222222] hover:border-black cursor-pointer'
            }`}
            aria-label="Next stays"
          >
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </div>

      {/* 2-page sliding track */}
      <div className="overflow-hidden w-full">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${(currentPage - 1) * 100}%)` }}
        >
          {/* Page 1 (5 cards) */}
          <div className="w-full shrink-0 grid grid-cols-5 gap-4">
            {page1Stays.map(renderStayCard)}
          </div>

          {/* Page 2 (5 cards) */}
          <div className="w-full shrink-0 grid grid-cols-5 gap-4">
            {page2Stays.map(renderStayCard)}
          </div>
        </div>
      </div>
    </div>
  );
};
