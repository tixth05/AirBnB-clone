'use client';

import React, { useState } from 'react';
import { Languages } from 'lucide-react';

export const TranslationBanner: React.FC = () => {
  const [isOriginal, setIsOriginal] = useState(false);

  return (
    <div className="py-4 flex items-center gap-2 text-sm text-airbnb-dark bg-[#F7F7F7] px-4 rounded-xl my-4">
      <Languages className="w-4 h-4 text-airbnb-gray" />
      <span>Some info has been automatically translated. </span>
      <button
        onClick={() => setIsOriginal(!isOriginal)}
        className="font-semibold underline text-airbnb-dark hover:text-black"
      >
        {isOriginal ? 'Show translated' : 'Show original'}
      </button>
    </div>
  );
};
