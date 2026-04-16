import type { Platform } from "./validations/link";

export const platformConfig: Record<Platform, { label: string; placeholder: string; color: string }> = {
  github:    { label: "GitHub",    placeholder: "https://github.com/username",         color: "#24292e" },
  twitter:   { label: "Twitter/X", placeholder: "https://twitter.com/username",        color: "#1da1f2" },
  linkedin:  { label: "LinkedIn",  placeholder: "https://linkedin.com/in/username",    color: "#0077b5" },
  youtube:   { label: "YouTube",   placeholder: "https://youtube.com/@channel",        color: "#ff0000" },
  twitch:    { label: "Twitch",    placeholder: "https://twitch.tv/username",          color: "#9146ff" },
  instagram: { label: "Instagram", placeholder: "https://instagram.com/username",      color: "#e1306c" },
  tiktok:    { label: "TikTok",    placeholder: "https://tiktok.com/@username",        color: "#010101" },
  website:   { label: "Website",   placeholder: "https://yourwebsite.com",             color: "#6366f1" },
  other:     { label: "Other",     placeholder: "https://...",                         color: "#888888" },
};
