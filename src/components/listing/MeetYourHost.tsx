'use client';

import React from 'react';
import { Star, Shield, GraduationCap } from 'lucide-react';
import { HostInfo } from '@/types/listing';

interface MeetYourHostProps {
  host: HostInfo;
}

const CO_HOST_DATA = [
  // Column 1
  [
    { name: 'Sharath', avatar: '/images/cohost_sharath.png' },
    { name: 'Simran', avatar: '/images/cohost_simran.png' },
    { name: 'Shruti', initial: 'S', bg: 'bg-[#FCE4EC]', text: 'text-[#C2185B]' },
  ],
  // Column 2
  [
    { name: 'Aman Dev Pahwa', avatar: '/images/cohost_aman.png' },
    { name: 'Pallavi', avatar: '/images/cohost_pallavi.png' },
    { name: 'Amisha', initial: 'A', bg: 'bg-[#E3F2FD]', text: 'text-[#1976D2]' },
  ],
  // Column 3
  [
    { name: 'Maria Karen Priyanka', avatar: '/images/cohost_maria.png' },
    { name: 'Sanyukta', avatar: '/images/cohost_sanyukta.png' },
  ]
];

export const MeetYourHost: React.FC<MeetYourHostProps> = ({ host }) => {
  return (
    <div id="host-section" className="py-10 border-b border-[#EBEBEB] scroll-mt-24">
      <h3 className="text-[22px] font-semibold text-[#222222] mb-6">Meet your host</h3>

      <div className="grid grid-cols-12 gap-16">
        {/* Left Column: Host Profile Card & Info */}
        <div className="col-span-5">
          <div className="bg-white border border-[#EBEBEB] rounded-3xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.08)] flex items-center justify-between">
            <div className="text-center w-1/2 pr-2">
              <img
                src="/images/host_mirashya_logo.png"
                alt="Mirashya Homes"
                className="w-24 h-24 object-contain mx-auto select-none"
              />
              <h4 className="font-bold text-[22px] text-[#222222] mt-3 leading-tight">
                Mirashya<br />Homes
              </h4>
              <p className="text-sm font-medium text-[#717171] mt-1">Host</p>
            </div>

            <div className="w-1/2 space-y-4 text-left border-l border-[#EBEBEB] pl-6">
              <div>
                <div className="text-2xl font-bold text-[#222222]">1,463</div>
                <div className="text-xs font-semibold text-[#222222] mt-0.5">Reviews</div>
              </div>
              <div className="border-t border-[#EBEBEB] pt-3">
                <div className="text-2xl font-bold text-[#222222] flex items-center gap-1">
                  4.68<Star className="w-4 h-4 fill-current text-[#222222] inline" />
                </div>
                <div className="text-xs font-semibold text-[#222222] mt-0.5">Rating</div>
              </div>
              <div className="border-t border-[#EBEBEB] pt-3">
                <div className="text-2xl font-bold text-[#222222]">2</div>
                <div className="text-xs font-semibold text-[#222222] mt-0.5">Years hosting</div>
              </div>
            </div>
          </div>

          {/* Underneath Card Info matching reference */}
          <div className="mt-8 space-y-4 text-base text-[#222222]">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 32 32" className="w-6 h-6 stroke-current stroke-[2] fill-none text-[#222222] shrink-0">
                <ellipse cx="16" cy="11" rx="7.5" ry="8.5" />
                <path d="M14 19.5l-1 2h6l-1-2" />
                <path d="M16 21.5c0 2-2 3-2 5s2 3 2 4" />
              </svg>
              <span>Born in the 80s</span>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-[#222222] stroke-[1.8] shrink-0" />
              <span>Where I went to school: NICMAR GOA</span>
            </div>
          </div>
        </div>

        {/* Right Column: Co-hosts & Host details */}
        <div className="col-span-7">
          <h4 className="font-semibold text-lg text-[#222222] mb-6">Co-Hosts</h4>
          <div className="grid grid-cols-3 gap-6">
            {CO_HOST_DATA.map((col, colIdx) => (
              <div key={colIdx} className="space-y-4">
                {col.map((ch, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    {ch.avatar ? (
                      <img
                        src={ch.avatar}
                        alt={ch.name}
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${ch.bg} ${ch.text}`}
                      >
                        {ch.initial}
                      </div>
                    )}
                    <span className="text-sm font-medium text-[#222222] truncate">{ch.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Host Details */}
          <div className="mt-8">
            <h4 className="font-semibold text-lg text-[#222222] mb-3">Host details</h4>
            <div className="space-y-1 text-base text-[#222222]">
              <p>Response rate: 100%</p>
              <p>Responds within an hour</p>
            </div>
          </div>

          <button className="mt-6 bg-[#F7F7F7] hover:bg-[#EBEBEB] text-[#222222] font-semibold text-base px-6 py-3 rounded-lg border border-transparent transition cursor-pointer">
            Message Host
          </button>

          <div className="mt-8 flex items-start gap-3 text-xs text-[#717171] leading-relaxed">
            <Shield className="w-5 h-5 text-[#717171] shrink-0 mt-0.5" />
            <span>To help protect your payment, always use Airbnb to send money and communicate with hosts.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
