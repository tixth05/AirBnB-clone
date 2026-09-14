'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';

interface StickyReservationCardProps {
  onReserve: () => void;
}

export const StickyReservationCard: React.FC<StickyReservationCardProps> = ({ onReserve }) => {
  return (
    <div className="select-none">
      <div className="border border-[#DDDDDD] rounded-2xl p-6 shadow-[0_6px_16px_rgba(0,0,0,0.12)] bg-white">
        {/* Price Header (Reference has bold underlined price, duration, no right rating badge) */}
        <div className="mb-6">
          <div className="text-[22px] font-bold text-[#222222]">
            <span className="underline">₹28,499</span> <span className="text-base font-normal text-[#222222]">for 5 nights</span>
          </div>
        </div>

      {/* Date & Guest Selectors */}
      <div className="border border-[#B0B0B0] rounded-xl overflow-hidden mb-4">
        <div className="grid grid-cols-2 border-b border-[#B0B0B0]">
          <div className="p-3 cursor-pointer hover:bg-gray-50 border-r border-[#B0B0B0]">
            <div className="text-[10px] font-bold tracking-wider uppercase text-[#222222]">CHECK-IN</div>
            <div className="text-sm font-medium text-[#222222]">10/18/2026</div>
          </div>
          <div className="p-3 cursor-pointer hover:bg-gray-50">
            <div className="text-[10px] font-bold tracking-wider uppercase text-[#222222]">CHECKOUT</div>
            <div className="text-sm font-medium text-[#222222]">10/23/2026</div>
          </div>
        </div>
        <div className="p-3 cursor-pointer hover:bg-gray-50 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-wider uppercase text-[#222222]">GUESTS</div>
            <div className="text-sm font-medium text-[#222222]">2 guests</div>
          </div>
          <ChevronDown className="w-5 h-5 text-[#222222]" />
        </div>
      </div>

      {/* Free Cancellation Banner (Above button in reference) */}
      <div className="bg-[#F7F7F7] rounded-lg p-3 text-center mb-4">
        <p className="text-sm text-[#222222]">
          Free cancellation before <span className="font-semibold">17 October</span>
        </p>
      </div>

      {/* Reserve CTA */}
      <button
        onClick={onReserve}
        className="w-full py-3.5 rounded-lg font-semibold text-white bg-gradient-to-r from-[#E00B41] via-[#D70466] to-[#BD1E59] hover:brightness-105 active:scale-[0.99] transition text-base shadow-sm cursor-pointer"
      >
        Reserve
      </button>

      <p className="text-center text-sm text-[#717171] mt-3">
        You won't be charged yet
      </p>
    </div>

    {/* Report this listing outside card */}
    <div className="mt-4 text-center">
      <button className="inline-flex items-center justify-center gap-2 text-xs font-medium text-[#717171] hover:text-[#222222] underline cursor-pointer">
        <svg className="w-3.5 h-3.5 text-[#717171] fill-current shrink-0" viewBox="0 0 24 24">
          <path d="M4 2v20h2V14h14l-2-5 2-5H6V2H4z" />
        </svg>
        <span>Report this listing</span>
      </button>
    </div>
  </div>
  );
};
