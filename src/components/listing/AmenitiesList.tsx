'use client';

import React from 'react';
import { Utensils, Wifi, Laptop, Car, Waves, Sparkles, PawPrint, ShieldCheck, AlertCircle, BellOff } from 'lucide-react';
import { Amenity } from '@/types/listing';

interface AmenitiesListProps {
  amenities: Amenity[];
  onShowAll: () => void;
}

const getAmenityIcon = (iconName: string) => {
  switch (iconName) {
    case 'Utensils': return <Utensils className="w-6 h-6" />;
    case 'Wifi': return <Wifi className="w-6 h-6" />;
    case 'Laptop': return <Laptop className="w-6 h-6" />;
    case 'Car': return <Car className="w-6 h-6" />;
    case 'Waves': return <Waves className="w-6 h-6" />;
    case 'Sparkles': return <Sparkles className="w-6 h-6" />;
    case 'PawPrint': return <PawPrint className="w-6 h-6" />;
    case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
    case 'AlertCircle': return <AlertCircle className="w-6 h-6" />;
    case 'BellOff': return <BellOff className="w-6 h-6" />;
    default: return <Sparkles className="w-6 h-6" />;
  }
};

export const AmenitiesList: React.FC<AmenitiesListProps> = ({ amenities, onShowAll }) => {
  return (
    <div id="amenities-section" className="py-8 border-b border-airbnb-border-light scroll-mt-24">
      <h3 className="text-[22px] font-semibold text-airbnb-dark mb-6">What this place offers</h3>
      <div className="grid grid-cols-2 gap-y-4 gap-x-8">
        {amenities.map((item) => (
          <div key={item.id} className="flex items-center gap-4 text-airbnb-dark">
            <div className="text-airbnb-dark">{getAmenityIcon(item.icon)}</div>
            <span className={`text-base ${!item.isAvailable ? 'line-through text-airbnb-gray' : 'text-airbnb-dark'}`}>
              {item.name}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={onShowAll}
        className="mt-8 border border-black rounded-lg px-6 py-3 font-semibold text-base hover:bg-gray-50 transition"
      >
        Show all 50 amenities
      </button>
    </div>
  );
};
