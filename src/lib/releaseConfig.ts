export const RELEASE_CONFIG = {
  appName: "JanaKavach",
  tagline: "AI for a Safer and Smarter Odisha",
  version: "1.0.13",
  build: "16",
  releaseDate: "November 29, 2026",
  releaseDateOdia: "୨୯ ନଭେମ୍ବର ୨୦୨୬",
  releaseChannel: "Research Beta",
  platform: "Android",
  minAndroid: "Android 7.0 (Nougat, API 24)",
  targetSdk: "Android 16 (API 36)",
  abis: "arm64-v8a, armeabi-v7a, x86_64",
  signing: "Verified RSA 4096-bit",
  testsPassed: 548,
  safetyGuidesCount: 11,
  apkFilename: "JanaKavach-v1.0.13.apk",
  apkSizeBytes: 70481919,
  apkSizeLabel: "67.2 MB",
  apkSizeLabelOdia: "୬୭.୨ MB",
  sha256: "412D8AC6E0F4D8F5D72E10F45ED7687FDD7E25A49B81F7C330549B10707B41A8",
  githubRepoUrl: "https://github.com/shavedXpixel/JanaKavach-Website",
  githubReleasesUrl: "https://github.com/shavedXpixel/JanaKavach-Releases/releases",
  githubReleaseTagUrl:
    "https://github.com/shavedXpixel/JanaKavach-Releases/releases/tag/v1.0.13",
  intendedApkDownloadUrl:
    "https://github.com/shavedXpixel/JanaKavach-Releases/releases/download/v1.0.13/JanaKavach-v1.0.13.apk",
  // Unrestricted public APK distribution remains gated until bundled shelter dataset
  // redistribution and safety guide expert/linguistic review are resolved.
  // Also ignores stale NEXT_PUBLIC_APK_DOWNLOAD_URL values (e.g. v1.0.4) unless
  // NEXT_PUBLIC_ENABLE_PUBLIC_APK_DOWNLOAD is explicitly set to "true" and the URL
  // matches the current release.
  publicDownloadEnabled:
    process.env.NEXT_PUBLIC_ENABLE_PUBLIC_APK_DOWNLOAD === "true" &&
    (process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL || "").includes("v1.0.13"),
  activeApkUrl:
    process.env.NEXT_PUBLIC_ENABLE_PUBLIC_APK_DOWNLOAD === "true" &&
    (process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL || "").includes("v1.0.13")
      ? process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL || ""
      : "",
  releaseNotesUrl: process.env.NEXT_PUBLIC_RELEASE_NOTES_URL || "/release-notes",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : ""),
} as const;
