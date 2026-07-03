/**
 * Core domain types for Readify.
 *
 */

export type SupportedFormat = "pdf";

export type PodcastStatus =
  | "extracting" // pulling text out of the source file
  | "scripting" // Groq LLM turning raw text into a podcast script
  | "narrating" // Groq TTS turning the script into speech chunks
  | "ready" // stitched audio available
  | "failed";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  rcBalance: number;
  createdAt: string; // ISO timestamp
}

export interface PodcastChunk {
  index: number;
  text: string;
  audioBase64?: string; // populated once narrated
}

export interface Podcast {
  id: string;
  ownerId: string;
  sourceFileName: string;
  title: string;
  status: PodcastStatus;
  createdAt: string;
  durationSeconds?: number;
  script?: string;
  chunkCount?: number;
  errorMessage?: string;
}

export interface RcPackage {
  id: string;
  credits: number;
  priceNaira: number;
  label: string;
  bestValue?: boolean;
}

export const RC_COST_PER_PODCAST = 20;
export const RC_SIGNUP_BONUS = 50;

export const RC_PACKAGES: RcPackage[] = [
  { id: "starter", credits: 200, priceNaira: 500, label: "Starter" },
  { id: "regular", credits: 550, priceNaira: 1200, label: "Regular", bestValue: true },
  { id: "power", credits: 1500, priceNaira: 3000, label: "Power Reader" },
];
