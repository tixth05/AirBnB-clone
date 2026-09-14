'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { ListingDetails } from '@/types/listing';

interface ReviewsSectionProps {
  listing: ListingDetails;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ listing }) => {
  const { breakdown } = listing.ratings;

  return (
    <div className="py-8 border-t border-airbnb-border-light text-airbnb-dark">
      <div className="flex items-center gap-2 text-2xl font-bold mb-6">
        <Star className="w-6 h-6 fill-current text-airbnb-dark" />
        <span>{listing.ratings.overallRating}</span>
        <span>·</span>
        <span>{listing.ratings.reviewCount} reviews</span>
      </div>

      {/* Rating Category Bars */}
      <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-8">
        {Object.entries(breakdown).map(([category, score]) => (
          <div key={category} className="flex items-center justify-between text-sm">
            <span className="capitalize">{category.replace(/([A-Z])/g, ' $1')}</span>
            <div className="flex items-center gap-3">
              <div className="w-32 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-airbnb-dark rounded-full"
                  style={{ width: `${(score / 5) * 100}%` }}
                />
              </div>
              <span className="font-semibold text-xs">{score.toFixed(1)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Review Cards */}
      <div className="grid grid-cols-2 gap-8">
        {listing.reviews.map((rev) => (
          <div key={rev.id} className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={rev.authorAvatar}
                alt={rev.author}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-base">{rev.author}</h4>
                <p className="text-sm text-airbnb-gray">{rev.date}</p>
              </div>
            </div>
            <p className="text-base text-airbnb-dark leading-relaxed">
              {rev.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
