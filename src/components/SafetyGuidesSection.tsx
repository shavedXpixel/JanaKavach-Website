"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { v13Content } from "@/lib/v13Content";
import {
  Wind,
  Waves,
  Zap,
  Sun,
  Activity,
  Flame,
  AlertTriangle,
  Backpack,
  LifeBuoy,
  HeartPulse,
  Users,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

const GUIDE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  cyclone: Wind,
  flood: Waves,
  lightning: Zap,
  heatwave: Sun,
  earthquake: Activity,
  fire: Flame,
  tsunami: AlertTriangle,
  preparedness: Backpack,
  drowning: LifeBuoy,
  snakebite: HeartPulse,
  family: Users,
};

export function SafetyGuidesSection() {
  const { language } = useLanguage();
  const content = v13Content[language].safetyGuides;

  return (
    <section id="safety-guides" className="py-24 bg-[#F7F1E5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#17655B]/10 text-[#17655B] text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{content.tag}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#8B3028] tracking-tight mb-4">
            {content.title}
          </h2>
          <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        {/* 11 Categories Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
          {content.categories.map((cat) => {
            const Icon = GUIDE_ICONS[cat.id] || BookOpen;
            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl p-5 border border-[#E2D9CC] shadow-2xs flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#8B3028]/10 text-[#8B3028] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-[#1E2522] font-serif">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Key Offline & Bilingual Guarantees */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E2D9CC] mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {content.highlights.map((hl, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[#1E2522]">
                <CheckCircle2 className="w-4 h-4 text-[#17655B] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed font-medium">{hl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Disclaimer */}
        <div className="bg-[#FAF6EF] border border-[#E2D9CC] rounded-xl p-4 text-xs text-[#4A5568] leading-relaxed text-center">
          {content.reviewDisclaimer}
        </div>
      </div>
    </section>
  );
}
