'use client';

import React from 'react';
import { Waves, Wind, KeyRound } from 'lucide-react';

interface HighlightsListProps {
  highlights: {
    title: string;
    description: string;
    icon: string;
  }[];
}

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Waves':
      return <Waves className="w-6 h-6 text-airbnb-dark shrink-0" />;
    case 'Wind':
      return <Wind className="w-6 h-6 text-airbnb-dark shrink-0" />;
    case 'KeyRound':
    default:
      return <KeyRound className="w-6 h-6 text-airbnb-dark shrink-0" />;
  }
};

export const HighlightsList: React.FC<HighlightsListProps> = ({ highlights }) => {
  return (
    <div className="py-6 space-y-6 border-b border-airbnb-border-light">
      {highlights.map((h, i) => (
        <div key={i} className="flex items-start gap-4">
          <div className="mt-0.5">{getIcon(h.icon)}</div>
          <div>
            <h4 className="font-semibold text-base text-airbnb-dark">{h.title}</h4>
            <p className="text-sm text-airbnb-gray mt-0.5">{h.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
