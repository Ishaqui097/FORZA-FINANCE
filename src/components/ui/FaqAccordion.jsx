'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!items.length) return null;

  return (
    <div className="divide-y divide-ivory-200 border-y border-ivory-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-serif text-xl font-medium text-forest-950">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal-600 pr-8">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
