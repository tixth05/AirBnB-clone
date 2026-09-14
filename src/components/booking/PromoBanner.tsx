'use client';

import React from 'react';
import { Tag } from 'lucide-react';

export const PromoBanner: React.FC = () => {
  return (
    <div className="mb-6 border border-[#DDDDDD] bg-white rounded-2xl p-4 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-3">
        <img
          src="/images/promo_tag.png"
          alt="Discount"
          className="w-8 h-8 object-contain select-none"
        />
        <div className="text-sm">
          <div className="font-semibold text-[#222222]">Get 10% off your next stay.</div>
          <a href="#" className="underline text-xs text-[#222222] hover:text-black">Terms apply</a>
        </div>
      </div>

      <button className="px-4 py-2 rounded-lg bg-[#F7F7F7] border border-[#DDDDDD] hover:bg-gray-200 text-sm font-semibold text-[#222222] transition cursor-pointer">
        Claim
      </button>
    </div>
  );
};
