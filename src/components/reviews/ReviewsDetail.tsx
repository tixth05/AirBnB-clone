'use client';

import React from 'react';
import { Star, SprayCan, CheckCircle2, Key, MessageSquare, Map, Tag } from 'lucide-react';
import { ListingDetails } from '@/types/listing';

interface ReviewsDetailProps {
  listing: ListingDetails;
  onShowAllReviews: () => void;
}

const TOPIC_PILLS = [
  { icon: '🛋️', label: 'Comfort', count: 6 },
  { icon: '✅', label: 'Accuracy', count: 5 },
  { icon: '🪵', label: 'Hot tub', count: 5 },
  { icon: '🍧', label: 'Condition', count: 4 },
  { icon: '🎁', label: 'Hospitality', count: 8 },
  { icon: '🧼', label: 'Cleanliness', count: 4 },
  { icon: '🎂', label: 'Amenities', count: 2 },
];

export const ReviewsDetail: React.FC<ReviewsDetailProps> = ({ listing, onShowAllReviews }) => {
  return (
    <div id="reviews-section" className="py-10 border-b border-[#EBEBEB] scroll-mt-24">
      {/* Hero 4.95 Moment with Laurel Branches */}
      <div className="flex flex-col items-center text-center my-8">
        <div className="flex items-center justify-center gap-7">
          <img
            src="/images/laurel_left_3d.png"
            alt="Left laurel"
            className="w-[58px] h-[94px] object-contain select-none"
          />
          <span className="text-[88px] font-extrabold text-[#222222] tracking-tighter leading-none">
            4.95
          </span>
          <img
            src="/images/laurel_right_3d.png"
            alt="Right laurel"
            className="w-[58px] h-[94px] object-contain select-none"
          />
        </div>
        <h3 className="text-[22px] font-bold text-[#222222] mt-3">Guest favourite</h3>
        <p className="text-base text-[#717171] mt-1 max-w-md">
          This home is a guest favourite based on ratings, reviews and reliability
        </p>
        <a href="#" className="underline font-semibold text-sm text-[#222222] mt-2 hover:text-black">
          How reviews work
        </a>
      </div>

      {/* 6-Column Category Breakdown */}
      <div className="grid grid-cols-7 gap-4 my-10 py-6 border-b border-[#EBEBEB]">
        {/* Overall Rating Bars */}
        <div className="border-r border-[#EBEBEB] pr-4">
          <div className="text-sm font-semibold text-[#222222] mb-2">Overall rating</div>
          <div className="space-y-1 text-xs text-[#222222]">
            <div className="flex items-center gap-2">
              <span className="w-2">5</span>
              <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-[95%] h-full bg-[#222222]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2">4</span>
              <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-[5%] h-full bg-[#222222]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2">3</span>
              <div className="flex-1 h-1 bg-gray-200 rounded-full" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2">2</span>
              <div className="flex-1 h-1 bg-gray-200 rounded-full" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2">1</span>
              <div className="flex-1 h-1 bg-gray-200 rounded-full" />
            </div>
          </div>
        </div>

        {/* Cleanliness */}
        <div className="border-r border-[#EBEBEB] pr-4">
          <div className="text-sm font-semibold text-[#222222]">Cleanliness</div>
          <div className="text-xl font-bold text-[#222222] mt-1 mb-3">5.0</div>
          <SprayCan className="w-7 h-7 text-[#222222]" />
        </div>

        {/* Accuracy */}
        <div className="border-r border-[#EBEBEB] pr-4">
          <div className="text-sm font-semibold text-[#222222]">Accuracy</div>
          <div className="text-xl font-bold text-[#222222] mt-1 mb-3">5.0</div>
          <CheckCircle2 className="w-7 h-7 text-[#222222]" />
        </div>

        {/* Check-in */}
        <div className="border-r border-[#EBEBEB] pr-4">
          <div className="text-sm font-semibold text-[#222222]">Check-in</div>
          <div className="text-xl font-bold text-[#222222] mt-1 mb-3">5.0</div>
          <Key className="w-7 h-7 text-[#222222]" />
        </div>

        {/* Communication */}
        <div className="border-r border-[#EBEBEB] pr-4">
          <div className="text-sm font-semibold text-[#222222]">Communication</div>
          <div className="text-xl font-bold text-[#222222] mt-1 mb-3">5.0</div>
          <MessageSquare className="w-7 h-7 text-[#222222]" />
        </div>

        {/* Location */}
        <div className="border-r border-[#EBEBEB] pr-4">
          <div className="text-sm font-semibold text-[#222222]">Location</div>
          <div className="text-xl font-bold text-[#222222] mt-1 mb-3">4.8</div>
          <Map className="w-7 h-7 text-[#222222]" />
        </div>

        {/* Value */}
        <div>
          <div className="text-sm font-semibold text-[#222222]">Value</div>
          <div className="text-xl font-bold text-[#222222] mt-1 mb-3">4.8</div>
          <Tag className="w-7 h-7 text-[#222222]" />
        </div>
      </div>

      {/* Topic Filter Pills Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
        {TOPIC_PILLS.map((pill, idx) => (
          <button
            key={idx}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 bg-white text-sm font-semibold text-[#222222] hover:bg-gray-50 transition cursor-pointer"
          >
            <span>{pill.icon}</span>
            <span>{pill.label}</span>
            <span className="text-[#717171] font-normal">{pill.count}</span>
          </button>
        ))}
      </div>

      {/* 2-Column Review Grid */}
      <div className="grid grid-cols-2 gap-x-16 gap-y-10">
        {listing.reviews.map((rev) => (
          <div key={rev.id} className="space-y-3">
            <div className="flex items-center gap-3">
              {rev.authorAvatar ? (
                <img
                  src={rev.authorAvatar}
                  alt={rev.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
              ) : (
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    rev.author === 'Amit'
                      ? 'bg-[#F0E6D8] text-[#69543D]'
                      : 'bg-[#EDE7F6] text-[#5E35B1]'
                  }`}
                >
                  {rev.author[0]}
                </div>
              )}
              <div>
                <h4 className="font-semibold text-base text-[#222222]">{rev.author}</h4>
                <p className="text-sm text-[#717171]">{rev.authorTenure}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#717171]">
              <div className="flex items-center gap-0.5 text-[#222222]">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current text-[#222222]" />
                ))}
              </div>
              <span>·</span>
              <span>{rev.date}</span>
            </div>

            <p className="text-base text-[#222222] leading-relaxed">
              {rev.comment}
              {(rev.author === 'Aheesh' || rev.author === 'Vedant') && (
                <span className="font-semibold underline ml-1 cursor-pointer">Show more</span>
              )}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={onShowAllReviews}
        className="mt-8 border border-black rounded-lg px-6 py-3 font-semibold text-base hover:bg-gray-100 transition cursor-pointer"
      >
        Show all 19 reviews
      </button>
    </div>
  );
};
