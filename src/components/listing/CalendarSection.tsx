'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, Keyboard } from 'lucide-react';

export const CalendarSection: React.FC = () => {
  // Deterministic calendar generation for October and November 2026
  const octDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const novDays = Array.from({ length: 30 }, (_, i) => i + 1);

  // Oct 1, 2026 is Thursday (4 empty cells in Sun-Sat week)
  const octLeadingEmpty = Array.from({ length: 4 });
  // Nov 1, 2026 is Sunday (0 empty cells)
  const novLeadingEmpty = Array.from({ length: 0 });

  const novDisabledDays = [18, 19, 20, 21, 22, 23, 29, 30];

  return (
    <div id="calendar-section" className="py-8 border-b border-[#EBEBEB] scroll-mt-24">
      <h3 className="text-[22px] font-semibold text-[#222222]">5 nights in Candolim</h3>
      <p className="text-sm text-[#717171] mt-1 mb-6">18 Oct 2026 - 23 Oct 2026</p>

      {/* Month Navigation & Side-by-side 2 Months */}
      <div className="relative max-w-2xl">
        {/* Navigation Arrows */}
        <button
          className="absolute -top-1 left-0 p-2 hover:bg-gray-100 rounded-full transition text-[#222222]"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          className="absolute -top-1 right-0 p-2 hover:bg-gray-100 rounded-full transition text-[#222222]"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-2 gap-10">
          {/* October 2026 */}
          <div>
            <h4 className="font-semibold text-center text-base mb-4 text-[#222222]">October 2026</h4>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#717171] mb-2">
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 text-center text-sm">
              {octLeadingEmpty.map((_, i) => <div key={`oct-empty-${i}`} className="h-9 w-9" />)}
              {octDays.map((day) => {
                const isStart = day === 18;
                const isEnd = day === 23;
                const inRange = day > 18 && day < 23;

                if (isStart) {
                  return (
                    <div key={day} className="relative h-9 w-full flex items-center justify-center">
                      <div className="absolute right-0 w-1/2 h-full bg-[#F7F7F7]" />
                      <div className="relative z-10 bg-[#222222] text-white rounded-full h-9 w-9 flex items-center justify-center font-semibold mx-auto">
                        {day}
                      </div>
                    </div>
                  );
                }
                if (isEnd) {
                  return (
                    <div key={day} className="relative h-9 w-full flex items-center justify-center">
                      <div className="absolute left-0 w-1/2 h-full bg-[#F7F7F7]" />
                      <div className="relative z-10 bg-[#222222] text-white rounded-full h-9 w-9 flex items-center justify-center font-semibold mx-auto">
                        {day}
                      </div>
                    </div>
                  );
                }
                if (inRange) {
                  return (
                    <div key={day} className="bg-[#F7F7F7] text-[#222222] h-9 w-full flex items-center justify-center font-semibold">
                      {day}
                    </div>
                  );
                }
                return (
                  <div key={day} className="text-[#222222] h-9 w-9 flex items-center justify-center hover:border hover:border-black rounded-full mx-auto cursor-pointer">
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          {/* November 2026 */}
          <div>
            <h4 className="font-semibold text-center text-base mb-4 text-[#222222]">November 2026</h4>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#717171] mb-2">
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 text-center text-sm">
              {novLeadingEmpty.map((_, i) => <div key={`nov-empty-${i}`} className="h-9 w-9" />)}
              {novDays.map((day) => {
                const isDisabled = novDisabledDays.includes(day);
                if (isDisabled) {
                  return (
                    <div key={day} className="text-gray-300 line-through h-9 w-9 flex items-center justify-center mx-auto select-none">
                      {day}
                    </div>
                  );
                }
                return (
                  <div key={day} className="text-[#222222] h-9 w-9 flex items-center justify-center hover:border hover:border-black rounded-full mx-auto cursor-pointer">
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls: Keyboard icon on left, Clear dates on right */}
      <div className="mt-6 flex items-center justify-between max-w-2xl">
        <button
          className="p-2 hover:bg-gray-100 rounded-lg transition text-[#222222]"
          aria-label="Keyboard shortcuts"
        >
          <Keyboard className="w-5 h-5 text-[#222222]" />
        </button>
        <button className="text-sm font-semibold underline text-[#222222] hover:text-black">
          Clear dates
        </button>
      </div>
    </div>
  );
};
