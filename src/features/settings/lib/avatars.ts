export const AVATAR_IDS = [
  "fox",
  "owl",
  "cat",
  "panda",
  "bunny",
  "frog",
  "bear",
  "shiba",
  "penguin",
  "koala",
  "dino",
  "astro",
] as const;

export type AvatarId = (typeof AVATAR_IDS)[number];

export const DEFAULT_AVATAR_ID: AvatarId = "fox";

export interface AvatarOption {
  id: AvatarId;
  label: string;
  bg: string;
}

export const AVATAR_OPTIONS: readonly AvatarOption[] = [
  { id: "fox", label: "Sunny Fox", bg: "#FEF3C7" },
  { id: "owl", label: "Wise Owl", bg: "#D1FAE5" },
  { id: "cat", label: "Cozy Cat", bg: "#EDE9FE" },
  { id: "panda", label: "Chill Panda", bg: "#E0F2FE" },
  { id: "bunny", label: "Happy Bunny", bg: "#FCE7F3" },
  { id: "frog", label: "Sprout Frog", bg: "#DCFCE7" },
  { id: "bear", label: "Honey Bear", bg: "#FFEDD5" },
  { id: "shiba", label: "Lucky Shiba", bg: "#FEF9C3" },
  { id: "penguin", label: "Cool Penguin", bg: "#DBEAFE" },
  { id: "koala", label: "Dreamy Koala", bg: "#E2E8F0" },
  { id: "dino", label: "Playful Dino", bg: "#CCFBF1" },
  { id: "astro", label: "Star Explorer", bg: "#E0E7FF" },
] as const;

export function isAvatarId(value: unknown): value is AvatarId {
  return (
    typeof value === "string" &&
    (AVATAR_IDS as readonly string[]).includes(value)
  );
}
