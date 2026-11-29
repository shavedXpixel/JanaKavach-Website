"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { RELEASE_CONFIG } from "@/lib/releaseConfig";
import {
  FileText,
  CheckCircle2,
  Copy,
  Check,
  ArrowLeft,
  Download,
  ExternalLink,
  Sparkles,
  Wrench,
  ShieldCheck,
} from "lucide-react";

export default function ReleaseNotesPage() {
  const { language } = useLanguage();
  const isOdia = language === "or";
  const [copied, setCopied] = useState(false);

  const sha256Checksum = RELEASE_CONFIG.sha256;

  const handleCopy = () => {
    navigator.clipboard.writeText(sha256Checksum).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  };

  const newFeatures = [
    isOdia
      ? "୧୧ଟି ସମ୍ପୂର୍ଣ୍ଣ ଅଫଲାଇନ୍ ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ (ବାତ୍ୟା, ବନ୍ୟା, ବଜ୍ରପାତ, ଅଂଶୁଘାତ, ଭୂମିକମ୍ପ, ଅଗ୍ନି, ସୁନାମି, ଜରୁରୀ ପ୍ରସ୍ତୁତି, ଜଳ ସୁରକ୍ଷା, ସାପ କାମୁଡ଼ା, ପାରିବାରିକ ପ୍ରସ୍ତୁତି)"
      : "Eleven complete native offline safety guides bundled directly in the APK",
    isOdia
      ? "ସମ୍ପୂର୍ଣ୍ଣ ଓଡ଼ିଆ ଏବଂ ଇଂରାଜୀ ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ"
      : "Complete English and Odia safety instruction coverage",
    isOdia
      ? "ଅଫିସର୍ ଡ୍ୟାସବୋର୍ଡରୁ ମାନୁଆଲ୍ ଜିଲ୍ଲା-ଭିତ୍ତିକ ବିପର୍ଯ୍ୟୟ ଚେତାବନୀ"
      : "Manual district-based disaster warning broadcasting (1, multiple, or all 30 Odisha districts)",
    isOdia
      ? "ସମର୍ଥିତ ଆଣ୍ଡ୍ରଏଡ୍ ଡିଭାଇସରେ ଶ୍ରାବ୍ୟ ଚେତାବନୀ ନୋଟିଫିକେସନ୍"
      : "Custom audible warning notifications with background reception",
    isOdia
      ? "ଏକାଧିକ ଆଣ୍ଡ୍ରଏଡ୍ ଫୋନରେ ନୋଟିଫିକେସନ୍ ବିତରଣ ଯାଞ୍ଚ"
      : "Multi-device Firebase Cloud Messaging notification delivery",
    isOdia
      ? "ଉନ୍ନତ ନାଗରିକ ନୋଟିଫିକେସନ୍ ପସନ୍ଦ ଓ ସ୍ପଷ୍ଟ ସମ୍ମତି"
      : "Improved citizen notification preferences and explicit district subscription consent",
  ];

  const improvements = [
    isOdia ? "ଉନ୍ନତ ସର୍ଭର ସିଙ୍କ୍ରୋନାଇଜେସନ୍" : "Improved server synchronization",
    isOdia ? "ଉନ୍ନତ ବ୍ୟାକଏଣ୍ଡ୍ ଟ୍ରାଞ୍ଜାକ୍ସନ୍ ପରିଚାଳନା" : "Improved backend transaction management",
    isOdia ? "ଫାୟାରବେସ୍ (FCM) ଡେଲିଭରି ଡାଇଗ୍ନୋଷ୍ଟିକ୍ସ" : "Firebase delivery diagnostics",
    isOdia ? "ଡିଫଲ୍ଟ ନୋଟିଫିକେସନ୍ ସାଉଣ୍ଡ୍ ଫଲବ୍ୟାକ୍" : "Default notification sound fallback",
    isOdia ? "ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ ପଠନୀୟତାରେ ଉନ୍ନତି" : "Improved accessibility of safety guide content",
  ];

  const bugFixes = [
    isOdia
      ? "ମାନୁଆଲ୍ ଚେତାବନୀ ପ୍ରେରଣରେ PostgreSQL advisory lock ସମସ୍ୟା ସମାଧାନ"
      : "Fixed PostgreSQL advisory lock contention in manual warning dispatch",
    isOdia
      ? "ରିଲିଜ୍ ବିଲ୍ଡରେ ଅନୁପସ୍ଥିତ ଆଣ୍ଡ୍ରଏଡ୍ ଚେତାବନୀ ଶବ୍ଦ ସମସ୍ୟା ସମାଧାନ"
      : "Fixed missing Android warning sound in release builds",
    isOdia
      ? "କେବଳ ବାହ୍ୟ ଲିଙ୍କ୍ ଦେଖାଉଥିବା ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ ପୃଷ୍ଠା ସମସ୍ୟା ସମାଧାନ"
      : "Fixed safety guide pages displaying only external source links",
    isOdia
      ? "APK ଅପଗ୍ରେଡ୍ ସମୟରେ ପୂର୍ବ ନୋଟିଫିକେସନ୍ ପଞ୍ଜୀକରଣ ସୁରକ୍ଷିତ ରଖାଯାଇଛି"
      : "Preserved existing notification registration during APK upgrades",
  ];

  const qaChecks = [
    isOdia ? "୫୪୮/୫୪୮ ଫ୍ଲଟର୍ ସ୍ୱୟଂଚାଳିତ ପରୀକ୍ଷା ଉତ୍ତୀର୍ଣ୍ଣ" : "548/548 Flutter automated tests passed",
    isOdia ? "ଶୂନ ଫ୍ଲଟର୍ ଆନାଲାଇଜର୍ ତ୍ରୁଟି" : "Zero Flutter analyzer issues",
    isOdia ? "୧୧/୧୧ ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ ବର୍ଗ କାର୍ଯ୍ୟକ୍ଷମ" : "11/11 safety guide categories implemented",
    isOdia ? "ସମ୍ପୂର୍ଣ୍ଣ ଓଡ଼ିଆ/ଇଂରାଜୀ ବିଷୟବସ୍ତୁ ସମାନତା" : "Complete English/Odia content parity",
    isOdia ? "ଏକାଧିକ ଫୋନରେ ଚେତାବନୀ ଡେଲିଭରି ଭୌତିକ ଯାଞ୍ଚ" : "Multi-device warning delivery physically verified",
    isOdia ? "ଯାଞ୍ଚ ହୋଇଥିବା RSA 4096-bit ସ୍ୱାକ୍ଷରିତ Android APK" : "Signed Android APK (Verified RSA 4096-bit)",
  ];

  const previousReleases = [
    {
      version: "v1.0.10 (Build 13 — Research Beta)",
      summary: isOdia
        ? "Hazard Watch ସିଙ୍କ୍ରୋନାଇଜେସନ୍ ଓ ସମ୍ମତି ସମାଧାନ, HTTP 403 ତ୍ରୁଟି ବର୍ଗୀକରଣ ସୁଧାର, ଏବଂ ପୃଥକ୍ Incident ଓ Hazard Watch ଡ୍ୟାସବୋର୍ଡ ଇଣ୍ଟରଫେସ୍।"
        : "Fixed Hazard Watch synchronization & explicit research exercise consent, corrected misleading connectivity errors, separated Incident Management and Hazard Watch dashboard interfaces, added dedicated Hazard Report Details route, Research Exercises filters, and PILOT_VIEWER role-aware controls.",
    },
    {
      version: "v1.0.9 (Build 12 — Research Beta)",
      summary: isOdia
        ? "ଉନ୍ନତ ପ୍ରଡକ୍ସନ୍ ଡିଭାଇସ୍ ପଞ୍ଜୀକରଣ, ବ୍ୟକ୍ତିଗତ Google Maps ଆଶ୍ରୟସ୍ଥଳୀ ସନ୍ଧାନ, API ସୁରକ୍ଷା ଓ ରେଟ୍ ଲିମିଟିଂ, ଏବଂ ସର୍ଭର-ସାଇଡ୍ ଓ ସ୍ଥାନୀୟ ଡାଟା ବିଲୋପ ନିୟନ୍ତ୍ରଣ।"
        : "Improved production device registration, individual Google Maps shelter search, enhanced API security and rate limiting, explicit research exercise consent for Incident Reporting and Quiet Help SOS, and citizen server-side and local data deletion controls.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F1E5]">
      <Navbar />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#8B3028] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isOdia ? "ମୂଳପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ" : "Return to Homepage"}</span>
          </Link>
        </div>

        {/* Release Header */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2D9CC] shadow-sm mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17655B]/10 text-[#17655B] text-xs font-semibold mb-4">
            <FileText className="w-3.5 h-3.5" />
            <span>Production Release Dossier</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-4">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#8B3028] tracking-tight">
              JanaKavach v{RELEASE_CONFIG.version}
            </h1>
            <span className="font-mono text-xs bg-[#E3A84B]/20 text-[#8B3028] font-bold px-3 py-1 rounded-full w-fit">
              Build {RELEASE_CONFIG.build} ({RELEASE_CONFIG.releaseChannel})
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
            {isOdia
              ? "ଓଡ଼ିଶା ପାଇଁ ସ୍ୱତନ୍ତ୍ର ଛାତ୍ର ଗବେଷଣା ପ୍ରକଳ୍ପ (Research Beta) ରିଲିଜ୍। ୧୧ଟି ଅଫଲାଇନ୍ ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ ଏବଂ ମାନୁଆଲ୍ ଜିଲ୍ଲା-ଭିତ୍ତିକ ଶ୍ରାବ୍ୟ ଚେତାବନୀ ସହ ୫୪୮/୫୪୮ ଫ୍ଲଟର୍ ପରୀକ୍ଷା ଉତ୍ତୀର୍ଣ୍ଣ।"
              : "Research Beta Android release featuring 11 native bilingual offline safety guides and manual district-based audible disaster warnings. Independent student research prototype — dial 112 for genuine emergencies."}
          </p>

          {/* Quick Specs */}
          <div className="mt-8 pt-8 border-t border-[#E8DFC9] grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
            <div>
              <span className="text-[#718096] uppercase font-bold text-[10px] block">Size</span>
              <span className="font-semibold text-[#1E2522]">{RELEASE_CONFIG.apkSizeLabel}</span>
            </div>
            <div>
              <span className="text-[#718096] uppercase font-bold text-[10px] block">Release Date</span>
              <span className="font-semibold text-[#1E2522]">{RELEASE_CONFIG.releaseDate}</span>
            </div>
            <div>
              <span className="text-[#718096] uppercase font-bold text-[10px] block">Signing Key</span>
              <span className="font-semibold text-[#17655B]">{RELEASE_CONFIG.signing}</span>
            </div>
            <div>
              <span className="text-[#718096] uppercase font-bold text-[10px] block">Android</span>
              <span className="font-semibold text-[#1E2522]">7.0+ (API 24–36)</span>
            </div>
            <div>
              <span className="text-[#718096] uppercase font-bold text-[10px] block">Tests</span>
              <span className="font-semibold text-[#17655B]">{RELEASE_CONFIG.testsPassed}/{RELEASE_CONFIG.testsPassed} Passed</span>
            </div>
          </div>
        </div>

        {/* SHA-256 Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E2D9CC] mb-10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8B3028]">
              SHA-256 Release Checksum ({RELEASE_CONFIG.apkFilename})
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17655B] bg-[#FAF6EF] border border-[#E2D9CC] px-2.5 py-1 rounded-md"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-600" />
                  <span className="text-green-600">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Checksum</span>
                </>
              )}
            </button>
          </div>
          <p className="font-mono text-xs break-all text-[#1E2522] bg-[#FAF6EF] p-3 rounded-lg border border-[#E2D9CC] select-all">
            {sha256Checksum}
          </p>
        </div>

        {/* Structured v1.0.13 Changelog */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 border border-[#E2D9CC] space-y-3">
            <h2 className="font-serif text-lg font-bold text-[#8B3028] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#17655B]" />
              <span>{isOdia ? "ନୂତନ ବୈଶିଷ୍ଟ୍ୟ" : "New Features"}</span>
            </h2>
            <ul className="space-y-2 text-xs text-[#4A5568]">
              {newFeatures.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#17655B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E2D9CC] space-y-3">
            <h2 className="font-serif text-lg font-bold text-[#8B3028] flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#17655B]" />
              <span>{isOdia ? "ଉନ୍ନତି ଓ ତ୍ରୁଟି ସମାଧାନ" : "Improvements & Bug Fixes"}</span>
            </h2>
            <ul className="space-y-2 text-xs text-[#4A5568]">
              {[...improvements, ...bugFixes].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#17655B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 bg-white rounded-2xl p-6 border border-[#E2D9CC] space-y-3">
            <h2 className="font-serif text-lg font-bold text-[#17655B] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#17655B]" />
              <span>{isOdia ? "ଗୁଣବତ୍ତା ଯାଞ୍ଚ (Quality Assurance)" : "Quality Assurance"}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs text-[#1E2522]">
              {qaChecks.map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-[#FAF6EF] p-2.5 rounded-lg border border-[#E8DFC9]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#17655B] shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Previous Releases Preserved */}
        <div className="space-y-4 mb-12">
          <h2 className="font-serif text-xl font-bold text-[#8B3028]">
            {isOdia ? "ପୂର୍ବବର୍ତ୍ତୀ ରିଲିଜ୍" : "Previous Releases"}
          </h2>
          <div className="space-y-3">
            {previousReleases.map((rel) => (
              <div
                key={rel.version}
                className="bg-white rounded-2xl p-5 border border-[#E2D9CC] space-y-1.5"
              >
                <div className="text-sm font-bold text-[#1E2522] font-mono">
                  {rel.version}
                </div>
                <p className="text-xs text-[#4A5568] leading-relaxed">{rel.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/#download"
            className="inline-flex items-center gap-2 bg-[#8B3028] hover:bg-[#6E221B] text-[#F7F1E5] font-semibold text-xs px-6 py-3.5 rounded-xl shadow-xs transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Go to Download Section</span>
          </Link>
          <a
            href={RELEASE_CONFIG.githubReleaseTagUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF6EF] text-[#17655B] border border-[#E2D9CC] font-semibold text-xs px-6 py-3.5 rounded-xl shadow-xs transition-all"
          >
            <span>View on GitHub Releases</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
