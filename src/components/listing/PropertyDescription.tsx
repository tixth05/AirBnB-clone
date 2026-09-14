'use client';

import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface PropertyDescriptionProps {
  description: string;
}

export const PropertyDescription: React.FC<PropertyDescriptionProps> = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="py-6 border-b border-airbnb-border-light text-airbnb-dark">
      <div className={`text-base leading-relaxed whitespace-pre-line text-airbnb-dark ${!isExpanded ? 'line-clamp-4' : ''}`}>
        {description}
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-4 inline-flex items-center gap-1 font-semibold text-base underline text-airbnb-dark hover:text-black"
      >
        <span>{isExpanded ? 'Show less' : 'Show more'}</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
