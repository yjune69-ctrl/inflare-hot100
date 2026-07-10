export interface Influencer {
  id: string;
  name: string;
  rank: number;
  handle: string;
  platform: 'instagram' | 'tiktok' | 'youtube';
  avatar: string;
  followers: number; // e.g. 15400000 (15.4M)
  followersFormatted: string; // e.g. "15.4M"
  category: string; // e.g. "Beauty", "Fashion", "Lifestyle", "Gaming"
  country: string; // e.g. "South Korea", "USA", "Japan", "Brazil"
  engagementRate: number; // e.g. 4.8 (%)
  growthRate: number; // e.g. 12.5 (%)
  score: number; // InFlare Score (0-100)
  bio: string;
  review?: string; // Judge's comment or Gemini evaluation
  isUserAdded?: boolean;
}

export interface AnalysisRequest {
  name: string;
  platform: 'instagram' | 'tiktok';
  handle: string;
  profileUrl?: string;
  category: string;
  screenshot?: string; // base64 representation of uploaded image
}

export interface AnalysisResponse {
  name: string;
  platform: 'instagram' | 'tiktok';
  handle: string;
  category: string;
  followersEst: string;
  engagementRate: number;
  growthRate: number;
  score: number;
  estimatedRank: number;
  verdict: string;
  reviewComment: string;
}
