"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { v13Content } from "@/lib/v13Content";
import { BellRing, ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";

export function WarningSystemSection() {
  const { language } = useLanguage();
  const content = v13Content[language].warningSystem;

  return (
    <section id="warnings" className="py-24 bg-white border-y border-[#E2D9CC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B3028]/10 text-[#8B3028] text-xs font-semibold mb-3">
            <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{content.tag}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#8B3028] tracking-tight mb-4">
            {content.title}
          </h2>
          <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
            {content.subtitle}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#17655B]/10 border border-[#17655B]/25 text-[#17655B] text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{content.verifiedBadge}</span>
          </div>
        </div>

        {/* Visual Workflow Representation */}
        <div className="bg-[#FAF6EF] rounded-3xl p-6 sm:p-8 border border-[#E2D9CC] mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#8B3028] text-center mb-6">
            {content.workflowTitle}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-2">
            {content.workflowSteps.map((step, idx) => (
              <React.Fragment key={step}>
                <div className="w-full md:w-auto px-4 py-3 rounded-xl bg-white border border-[#E2D9CC] shadow-2xs text-center">
                  <span className="text-[10px] font-mono font-bold text-[#17655B] block">
                    0{idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#1E2522]">
                    {step}
                  </span>
                </div>
                {idx < content.workflowSteps.length - 1 && (
                  <ArrowRight
                    className="w-4 h-4 text-[#8B3028] shrink-0 rotate-90 md:rotate-0"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {content.points.map((pt, idx) => (
            <div
              key={idx}
              className="bg-[#FAF6EF] rounded-2xl p-5 border border-[#E2D9CC] space-y-2"
            >
              <h3 className="text-sm font-bold text-[#1E2522] font-serif">
                {pt.title}
              </h3>
              <p className="text-xs text-[#4A5568] leading-relaxed">{pt.desc}</p>
            </div>
          ))}
        </div>

        {/* Caveat Notice */}
        <div className="bg-[#8B3028]/5 border border-[#8B3028]/25 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-xs text-[#8B3028]">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed font-medium">{content.caveatNotice}</p>
        </div>
      </div>
    </section>
  );
}
