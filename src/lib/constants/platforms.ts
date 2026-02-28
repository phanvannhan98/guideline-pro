export type Platform =
  | "tiktok"
  | "instagram"
  | "youtube"
  | "linkedin"
  | "twitter"
  | "facebook";

export interface PlatformInfo {
  id: Platform;
  name: string;
  color: string;
  icon: string;
}

export const PLATFORMS: Record<Platform, PlatformInfo> = {
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    color: "#000000",
    icon: "tiktok",
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    color: "#E4405F",
    icon: "instagram",
  },
  youtube: {
    id: "youtube",
    name: "YouTube",
    color: "#FF0000",
    icon: "youtube",
  },
  linkedin: {
    id: "linkedin",
    name: "LinkedIn",
    color: "#0A66C2",
    icon: "linkedin",
  },
  twitter: {
    id: "twitter",
    name: "Twitter/X",
    color: "#1DA1F2",
    icon: "twitter",
  },
  facebook: {
    id: "facebook",
    name: "Facebook",
    color: "#1877F2",
    icon: "facebook",
  },
};

export const PLATFORM_LIST = Object.values(PLATFORMS);
