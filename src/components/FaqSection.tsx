"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { v13Content } from "@/lib/v13Content";
import { HelpCircle, ChevronDown } from "lucide-react";

export function FaqSection() {
  const { language } = useLanguage();
  const content = v13Content[language].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#F7F1E5] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B3028]/10 text-[#8B3028] text-xs font-semibold mb-3">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{content.tag}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#8B3028] tracking-tight mb-4">
            {content.title}
          </h2>
          <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {content.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const scopeClass =
              item.scope === "Offline"
                ? "bg-[#17655B]/10 text-[#17655B]"
                : item.scope === "Cloud"
                  ? "bg-[#8B3028]/10 text-[#8B3028]"
                  : "bg-[#E3A84B]/20 text-[#8B3028]";
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E2D9CC] shadow-2xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF6EF]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3028]"
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-sm sm:text-base font-bold text-[#1E2522] font-serif">
                      {item.q}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${scopeClass}`}
                    >
                      {item.scope}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8B3028] shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#4A5568] leading-relaxed border-t border-[#E8DFC9]/60">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
