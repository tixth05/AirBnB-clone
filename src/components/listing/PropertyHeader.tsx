'use client';

import React from 'react';
import { Upload, Heart } from 'lucide-react';

interface PropertyHeaderProps {
  title: string;
  isSaved: boolean;
  onToggleSave: () => void;
  onShare: () => void;
}

export const PropertyHeader: React.FC<PropertyHeaderProps> = ({
  title,
  isSaved,
  onToggleSave,
  onShare,
}) => {
  return (
    <div className="pt-6 pb-4 flex items-start justify-between">
      <h1 className="text-[26px] font-semibold text-airbnb-dark leading-tight tracking-tight">
        {title}
      </h1>

      <div className="flex items-center gap-4">
        <button
          onClick={onShare}
          className="flex items-center gap-2 text-sm font-semibold text-airbnb-dark underline hover:bg-airbnb-light px-2.5 py-1.5 rounded-lg transition"
        >
          <Upload className="w-4 h-4 stroke-[2]" />
          <span>Share</span>
        </button>

        <button
          onClick={onToggleSave}
          className="flex items-center gap-2 text-sm font-semibold text-airbnb-dark underline hover:bg-airbnb-light px-2.5 py-1.5 rounded-lg transition"
        >
          <Heart
            className={`w-4 h-4 ${isSaved ? 'fill-airbnb-brand text-airbnb-brand' : 'text-airbnb-dark'}`}
          />
          <span>{isSaved ? 'Saved' : 'Save'}</span>
        </button>
      </div>
    </div>
  );
};
