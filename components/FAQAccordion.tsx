"use client";

import { useState } from "react";
import { FAQ } from "@/data/tools";

interface FAQAccordionProps {
  faqs: FAQ[];
}

/**
 * Accordion component for FAQ sections on tool detail pages.
 * Each item expands/collapses independently.
 */
export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            className={`rounded-lg border transition-colors duration-150 ${
              isOpen ? "border-violet-500/50 bg-[#161b22]" : "border-[#30363d] bg-[#161b22]"
            }`}
          >
            <button
              className="flex w-full items-center justify-between px-4 py-3 text-left"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium text-white">{faq.question}</span>
              <svg
                className={`h-4 w-4 flex-shrink-0 text-violet-400 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isOpen && (
              <div className="px-4 pb-4">
                <p className="text-sm text-gray-400 leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
