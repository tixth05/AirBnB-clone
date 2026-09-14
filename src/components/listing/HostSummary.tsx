'use client';

import React from 'react';
import { HostInfo } from '@/types/listing';

interface HostSummaryProps {
  host: HostInfo;
}

export const HostSummary: React.FC<HostSummaryProps> = ({ host }) => {
  return (
    <div className="py-6 flex items-center gap-4 border-b border-[#EBEBEB]">
      <div className="relative shrink-0">
        <img
          src="/images/host_mirashya_logo.png"
          alt={host.name}
          className="w-14 h-14 object-contain select-none"
        />
      </div>
      <div>
        <h3 className="font-semibold text-base text-[#222222] leading-tight">
          Hosted by {host.name}
        </h3>
        <p className="text-sm text-[#717171] mt-0.5">
          {host.yearsHosting} years hosting
        </p>
      </div>
    </div>
  );
};
