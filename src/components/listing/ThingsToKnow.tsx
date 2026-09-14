'use client';

import React from 'react';
import { CalendarX, Key, Shield } from 'lucide-react';
import { ListingDetails } from '@/types/listing';

interface ThingsToKnowProps {
  listing: ListingDetails;
}

export const ThingsToKnow: React.FC<ThingsToKnowProps> = ({ listing }) => {
  return (
    <div id="things-section" className="py-10 border-b border-[#EBEBEB] scroll-mt-24">
      <h3 className="text-[22px] font-semibold text-[#222222] mb-6">Things to know</h3>

      <div className="grid grid-cols-3 gap-12 text-base text-[#222222]">
        {/* Column 1: Cancellation Policy */}
        <div className="space-y-3">
          <CalendarX className="w-6 h-6 text-[#222222]" />
          <h4 className="font-semibold text-base text-[#222222]">Cancellation policy</h4>
          <p className="text-base text-[#222222] leading-relaxed">
            Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.
          </p>
          <p className="text-base text-[#222222]">
            Review this host's full policy for details.
          </p>
          <a href="#" className="inline-block font-semibold underline text-[#222222] hover:text-black">
            Learn more
          </a>
        </div>

        {/* Column 2: House Rules */}
        <div className="space-y-3">
          <Key className="w-6 h-6 text-[#222222]" />
          <h4 className="font-semibold text-base text-[#222222]">House rules</h4>
          <p>Check-in after 2:00 pm</p>
          <p>Checkout before 11:00 am</p>
          <p>3 guests maximum</p>
          <a href="#" className="inline-block font-semibold underline text-[#222222] hover:text-black">
            Learn more
          </a>
        </div>

        {/* Column 3: Safety & Property */}
        <div className="space-y-3">
          <Shield className="w-6 h-6 text-[#222222]" />
          <h4 className="font-semibold text-base text-[#222222]">Safety & property</h4>
          <p>Carbon monoxide alarm not reported</p>
          <p>Smoke alarm not reported</p>
          <p>Exterior security cameras on property</p>
          <a href="#" className="inline-block font-semibold underline text-[#222222] hover:text-black">
            Learn more
          </a>
        </div>
      </div>
    </div>
  );
};
