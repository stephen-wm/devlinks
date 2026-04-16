import * as z from 'zod';

export const PLATFORMS = [
  'github',
  'twitter',
  'linkedin',
  'youtube',
  'twitch',
  'instagram',
  'tiktok',
  'website',
  'other'
] as const;

export type Platform = (typeof PLATFORMS)[number];

export const linkSchema = z.object({
  title: z.string().min(1, "Title is required").max(50, "Title is too long"),
  url: z.string().url("Must be a valid URL"),
  platform: z.enum(PLATFORMS, "Select a platform")
});

export type LinkFormValues = z.infer<typeof linkSchema>
