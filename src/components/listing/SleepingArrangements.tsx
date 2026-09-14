'use client';

import React from 'react';

interface SleepingArrangementsProps {
  arrangements: {
    roomName: string;
    bedType: string;
    icon: string;
    tourRoomId?: string;
    tourPhotoId?: string;
  }[];
  onOpenTour?: (targetPhotoOrRoomId?: string) => void;
}

export const SleepingArrangements: React.FC<SleepingArrangementsProps> = ({ arrangements, onOpenTour }) => {
  return (
    <div className="py-8 border-b border-[#EBEBEB]">
      <h3 className="text-[22px] font-semibold text-[#222222] mb-6">Where you'll sleep</h3>
      <div className="grid grid-cols-2 gap-4">
        {/* Bedroom Card */}
        <div
          onClick={() => onOpenTour?.('br-1')}
          className="flex flex-col cursor-pointer group hover:opacity-95 transition"
        >
          <div className="rounded-xl overflow-hidden aspect-[16/10] bg-gray-100">
            <img
              src="/images/sleep_bedroom.png"
              alt="Bedroom with double bed"
              className="w-full h-full object-cover group-hover:scale-101 transition duration-300"
            />
          </div>
          <div className="mt-3">
            <div className="font-semibold text-base text-[#222222] group-hover:underline">Bedroom</div>
            <div className="text-sm text-[#717171] mt-0.5">1 double bed</div>
          </div>
        </div>

        {/* Living Room Card */}
        <div
          onClick={() => onOpenTour?.('lr1-1')}
          className="flex flex-col cursor-pointer group hover:opacity-95 transition"
        >
          <div className="rounded-xl overflow-hidden aspect-[16/10] bg-gray-100">
            <img
              src="/images/sleep_living.png"
              alt="Living room with sofa"
              className="w-full h-full object-cover group-hover:scale-101 transition duration-300"
            />
          </div>
          <div className="mt-3">
            <div className="font-semibold text-base text-[#222222] group-hover:underline">Living room</div>
            <div className="text-sm text-[#717171] mt-0.5">1 sofa</div>
          </div>
        </div>
      </div>
    </div>
  );
};
