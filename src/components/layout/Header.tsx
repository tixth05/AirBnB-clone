'use client';

import React from 'react';
import { Search, Globe, Menu } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 w-full bg-white border-b border-[#EBEBEB] h-20">
      <div className="w-full h-full px-10 xl:px-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center cursor-pointer select-none">
          <img
            src="/images/airbnb_logo.png"
            alt="Airbnb"
            className="h-[32px] w-auto select-none"
          />
        </div>

        {/* Compact Search Bar Pill: House | Anywhere | Anytime | Add guests */}
        <div className="flex items-center border border-[#DDDDDD] rounded-full py-2 px-3 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.18)] transition cursor-pointer text-sm text-[#222222]">
          <img
            src="/images/header_house.png"
            alt="Stay"
            className="w-7 h-7 object-contain ml-1 mr-2"
          />
          <button className="px-2 font-semibold hover:text-black">Anywhere</button>
          <span className="h-4 w-px bg-[#DDDDDD]" />
          <button className="px-3 font-semibold hover:text-black">Anytime</button>
          <span className="h-4 w-px bg-[#DDDDDD]" />
          <button className="px-3 text-[#717171] font-normal hover:text-[#222222]">Add guests</button>
          <div className="w-8 h-8 rounded-full bg-[#E00B41] flex items-center justify-center text-white ml-1 shrink-0">
            <Search className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        </div>

        {/* Right Navigation: "Become a host", Globe, Menu */}
        <div className="flex items-center gap-1 select-none">
          <button className="text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] rounded-full px-3.5 py-2.5 transition">
            Become a host
          </button>
          <button className="p-3 hover:bg-[#F7F7F7] rounded-full transition text-[#222222]" aria-label="Language & Currency">
            <Globe className="w-4 h-4" />
          </button>
          <button className="p-2.5 hover:bg-[#F7F7F7] border border-[#DDDDDD] rounded-full transition text-[#222222] ml-1 flex items-center justify-center" aria-label="User Menu">
            <Menu className="w-4 h-4 text-[#222222] stroke-[2.5]" />
          </button>
        </div>
      </div>
    </header>
  );
};
