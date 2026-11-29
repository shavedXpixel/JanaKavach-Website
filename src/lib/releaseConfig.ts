export const INTENDED_APK_DOWNLOAD_URL =
  "https://github.com/shavedXpixel/JanaKavach-Releases/releases/download/v1.0.13/JanaKavach-v1.0.13.apk";

const AUTHORIZED_APK_PATH =
  "/shavedXpixel/JanaKavach-Releases/releases/download/v1.0.13/JanaKavach-v1.0.13.apk";

/**
 * Validates `NEXT_PUBLIC_APK_DOWNLOAD_URL` as the single source of truth for
 * enabling the public APK download button.
 *
 * Returns the validated HTTPS URL only if it matches the authorized v1.0.13
 * release asset; returns "" for absent, empty, malformed, outdated, or
 * unexpected URLs so the UI stays in the disabled "Research Beta — Restricted Access" state.
 */
export function resolveAuthorizedApkDownloadUrl(rawUrl?: string): string {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return "";
    if (parsed.hostname.toLowerCase() !== "github.com") return "";
    if (parsed.pathname !== AUTHORIZED_APK_PATH) return "";
    return parsed.toString();
  } catch {
    return "";
  }
}

const resolvedApkUrl = resolveAuthorizedApkDownloadUrl(
  process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL
);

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
  intendedApkDownloadUrl: INTENDED_APK_DOWNLOAD_URL,
  publicDownloadEnabled: resolvedApkUrl.length > 0,
  activeApkUrl: resolvedApkUrl,
  releaseNotesUrl: process.env.NEXT_PUBLIC_RELEASE_NOTES_URL || "/release-notes",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : ""),
} as const;
