"use client";

import type { ReactNode } from "react";
import {
  DEFAULT_AVATAR_ID,
  isAvatarId,
  type AvatarId,
} from "@/features/settings/lib/avatars";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeClasses: Record<AvatarSize, string> = {
  xs: "h-7 w-7",
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-16 w-16",
  xl: "h-20 w-20",
};

interface UserAvatarProps {
  avatarId?: string;
  displayName?: string;
  size?: AvatarSize;
  className?: string;
}

function AvatarIllustration({ id }: { id: AvatarId }): ReactNode {
  switch (id) {
    case "fox":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#FEF3C7" />
          <circle cx="62" cy="18" r="14" fill="#FDE68A" opacity="0.55" />
          {/* Ears */}
          <path d="M16 38 L20 12 L36 26 Z" fill="#EA580C" stroke="#431407" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M64 38 L60 12 L44 26 Z" fill="#EA580C" stroke="#431407" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M21 31 L23 18 L32 26 Z" fill="#FDBA74" />
          <path d="M59 31 L57 18 L48 26 Z" fill="#FDBA74" />
          {/* Head */}
          <ellipse cx="40" cy="45" rx="24" ry="21" fill="#F97316" stroke="#431407" strokeWidth="2.4" />
          {/* Cheeks fur */}
          <path d="M16 46 Q24 41 31 50 Q35 55 40 55 Q45 55 49 50 Q56 41 64 46 Q62 64 40 66 Q18 64 16 46 Z" fill="#FFF7ED" />
          {/* Eyes */}
          <circle cx="30" cy="42" r="4.2" fill="#292524" />
          <circle cx="50" cy="42" r="4.2" fill="#292524" />
          <circle cx="31.5" cy="40.5" r="1.5" fill="#FFFFFF" />
          <circle cx="51.5" cy="40.5" r="1.5" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="23" cy="50" rx="4" ry="2.4" fill="#FB7185" opacity="0.55" />
          <ellipse cx="57" cy="50" rx="4" ry="2.4" fill="#FB7185" opacity="0.55" />
          {/* Nose & Smile */}
          <ellipse cx="40" cy="49" rx="3.8" ry="2.8" fill="#292524" />
          <path d="M35 54 Q40 59 45 54" fill="none" stroke="#431407" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case "owl":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#D1FAE5" />
          <circle cx="20" cy="20" r="15" fill="#A7F3D0" opacity="0.55" />
          {/* Ear tufts */}
          <path d="M18 30 L15 14 L30 22 Z" fill="#047857" stroke="#064E3B" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M62 30 L65 14 L50 22 Z" fill="#047857" stroke="#064E3B" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Body / Head */}
          <ellipse cx="40" cy="46" rx="24" ry="23" fill="#10B981" stroke="#064E3B" strokeWidth="2.4" />
          {/* Belly feathers */}
          <ellipse cx="40" cy="58" rx="14" ry="10" fill="#ECFDF5" />
          {/* Glasses & Eye circles */}
          <circle cx="29" cy="41" r="9.5" fill="#FFFFFF" stroke="#064E3B" strokeWidth="2.4" />
          <circle cx="51" cy="41" r="9.5" fill="#FFFFFF" stroke="#064E3B" strokeWidth="2.4" />
          <line x1="38.5" y1="41" x2="41.5" y2="41" stroke="#064E3B" strokeWidth="2.4" />
          {/* Pupils */}
          <circle cx="30" cy="41" r="4.2" fill="#1E293B" />
          <circle cx="50" cy="41" r="4.2" fill="#1E293B" />
          <circle cx="31.5" cy="39.3" r="1.5" fill="#FFFFFF" />
          <circle cx="51.5" cy="39.3" r="1.5" fill="#FFFFFF" />
          {/* Beak */}
          <path d="M36 47 L44 47 L40 54 Z" fill="#F59E0B" stroke="#064E3B" strokeWidth="2" strokeLinejoin="round" />
          {/* Blush */}
          <ellipse cx="21" cy="52" rx="3.5" ry="2.2" fill="#FB7185" opacity="0.5" />
          <ellipse cx="59" cy="52" rx="3.5" ry="2.2" fill="#FB7185" opacity="0.5" />
        </>
      );

    case "cat":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#EDE9FE" />
          <circle cx="60" cy="20" r="14" fill="#DDD6FE" opacity="0.6" />
          {/* Ears */}
          <path d="M18 37 L19 14 L35 26 Z" fill="#A78BFA" stroke="#3B0764" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M62 37 L61 14 L45 26 Z" fill="#A78BFA" stroke="#3B0764" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M22 32 L23 20 L31 27 Z" fill="#F9A8D4" />
          <path d="M58 32 L57 20 L49 27 Z" fill="#F9A8D4" />
          {/* Head */}
          <ellipse cx="40" cy="45" rx="23" ry="20" fill="#C4B5FD" stroke="#3B0764" strokeWidth="2.4" />
          {/* Forehead stripes */}
          <path d="M40 26 V32 M35 27 L36 31 M45 27 L44 31" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="30" cy="43" r="4.2" fill="#1E1B4B" />
          <circle cx="50" cy="43" r="4.2" fill="#1E1B4B" />
          <circle cx="31.5" cy="41.4" r="1.5" fill="#FFFFFF" />
          <circle cx="51.5" cy="41.4" r="1.5" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="23" cy="50" rx="3.8" ry="2.2" fill="#F472B6" opacity="0.55" />
          <ellipse cx="57" cy="50" rx="3.8" ry="2.2" fill="#F472B6" opacity="0.55" />
          {/* Nose & Mouth */}
          <path d="M37 48 L43 48 L40 51.5 Z" fill="#EC4899" />
          <path d="M34 54 Q37 57 40 53 Q43 57 46 54" fill="none" stroke="#3B0764" strokeWidth="2" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M12 46 L21 47 M12 52 L21 51 M68 46 L59 47 M68 52 L59 51" stroke="#3B0764" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case "panda":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#E0F2FE" />
          <circle cx="20" cy="22" r="14" fill="#BAE6FD" opacity="0.6" />
          {/* Ears */}
          <circle cx="20" cy="24" r="8.5" fill="#1E293B" />
          <circle cx="60" cy="24" r="8.5" fill="#1E293B" />
          {/* Head */}
          <ellipse cx="40" cy="45" rx="24" ry="21" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          {/* Eye patches */}
          <ellipse cx="29" cy="43" rx="7.5" ry="6.2" transform="rotate(-14 29 43)" fill="#1E293B" />
          <ellipse cx="51" cy="43" rx="7.5" ry="6.2" transform="rotate(14 51 43)" fill="#1E293B" />
          {/* Eyes */}
          <circle cx="30" cy="42.5" r="2.6" fill="#FFFFFF" />
          <circle cx="50" cy="42.5" r="2.6" fill="#FFFFFF" />
          <circle cx="30.6" cy="42" r="1.1" fill="#0F172A" />
          <circle cx="49.4" cy="42" r="1.1" fill="#0F172A" />
          {/* Blush */}
          <ellipse cx="22" cy="52" rx="4" ry="2.4" fill="#FB7185" opacity="0.55" />
          <ellipse cx="58" cy="52" rx="4" ry="2.4" fill="#FB7185" opacity="0.55" />
          {/* Nose & Smile */}
          <ellipse cx="40" cy="50" rx="4" ry="2.8" fill="#1E293B" />
          <path d="M35 55 Q40 59.5 45 55" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          {/* Little bamboo leaf */}
          <path d="M55 20 Q65 13 67 22 Q58 25 55 20 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1.6" />
        </>
      );

    case "bunny":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#FCE7F3" />
          <circle cx="60" cy="24" r="14" fill="#FBCFE8" opacity="0.6" />
          {/* Tall Ears */}
          <ellipse cx="29" cy="22" rx="6.5" ry="15" transform="rotate(-10 29 22)" fill="#FFFFFF" stroke="#831843" strokeWidth="2.4" />
          <ellipse cx="51" cy="22" rx="6.5" ry="15" transform="rotate(10 51 22)" fill="#FFFFFF" stroke="#831843" strokeWidth="2.4" />
          <ellipse cx="29" cy="23" rx="3.2" ry="10" transform="rotate(-10 29 23)" fill="#F9A8D4" />
          <ellipse cx="51" cy="23" rx="3.2" ry="10" transform="rotate(10 51 23)" fill="#F9A8D4" />
          {/* Head */}
          <ellipse cx="40" cy="48" rx="22" ry="19" fill="#FFFFFF" stroke="#831843" strokeWidth="2.4" />
          {/* Eyes */}
          <circle cx="31" cy="45" r="4" fill="#3B0764" />
          <circle cx="49" cy="45" r="4" fill="#3B0764" />
          <circle cx="32.4" cy="43.5" r="1.4" fill="#FFFFFF" />
          <circle cx="50.4" cy="43.5" r="1.4" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="24" cy="52" rx="4" ry="2.4" fill="#F472B6" opacity="0.55" />
          <ellipse cx="56" cy="52" rx="4" ry="2.4" fill="#F472B6" opacity="0.55" />
          {/* Nose & Smile */}
          <ellipse cx="40" cy="50.5" rx="3" ry="2.2" fill="#EC4899" />
          <path d="M35.5 55 Q38 58 40 54.5 Q42 58 44.5 55" fill="none" stroke="#831843" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case "frog":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#DCFCE7" />
          <circle cx="22" cy="18" r="13" fill="#BBF7D0" opacity="0.7" />
          {/* Eye bumps */}
          <circle cx="26" cy="28" r="10.5" fill="#22C55E" stroke="#14532D" strokeWidth="2.4" />
          <circle cx="54" cy="28" r="10.5" fill="#22C55E" stroke="#14532D" strokeWidth="2.4" />
          {/* Head */}
          <ellipse cx="40" cy="47" rx="25" ry="19" fill="#22C55E" stroke="#14532D" strokeWidth="2.4" />
          {/* Chin */}
          <ellipse cx="40" cy="56" rx="18" ry="9" fill="#BBF7D0" />
          {/* Eyes */}
          <circle cx="26" cy="28" r="6.2" fill="#FFFFFF" />
          <circle cx="54" cy="28" r="6.2" fill="#FFFFFF" />
          <circle cx="27" cy="28" r="3.4" fill="#14532D" />
          <circle cx="53" cy="28" r="3.4" fill="#14532D" />
          <circle cx="28.2" cy="26.6" r="1.3" fill="#FFFFFF" />
          <circle cx="54.2" cy="26.6" r="1.3" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="22" cy="48" rx="4.2" ry="2.5" fill="#FB7185" opacity="0.55" />
          <ellipse cx="58" cy="48" rx="4.2" ry="2.5" fill="#FB7185" opacity="0.55" />
          {/* Big happy grin */}
          <path d="M27 48 Q40 59 53 48" fill="none" stroke="#14532D" strokeWidth="2.5" strokeLinecap="round" />
          {/* Little sprout */}
          <path d="M40 28 Q40 19 46 16" fill="none" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 17 Q52 13 51 20 Q46 22 44 17 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="1.5" />
        </>
      );

    case "bear":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#FFEDD5" />
          <circle cx="62" cy="20" r="14" fill="#FED7AA" opacity="0.65" />
          {/* Ears */}
          <circle cx="21" cy="25" r="8.5" fill="#B45309" stroke="#451A03" strokeWidth="2.4" />
          <circle cx="59" cy="25" r="8.5" fill="#B45309" stroke="#451A03" strokeWidth="2.4" />
          <circle cx="21" cy="25" r="4.2" fill="#FDE68A" />
          <circle cx="59" cy="25" r="4.2" fill="#FDE68A" />
          {/* Head */}
          <ellipse cx="40" cy="45" rx="23.5" ry="21" fill="#D97706" stroke="#451A03" strokeWidth="2.4" />
          {/* Muzzle */}
          <ellipse cx="40" cy="52" rx="11.5" ry="9" fill="#FEF3C7" />
          {/* Eyes */}
          <circle cx="30" cy="41" r="4" fill="#292524" />
          <circle cx="50" cy="41" r="4" fill="#292524" />
          <circle cx="31.3" cy="39.5" r="1.4" fill="#FFFFFF" />
          <circle cx="51.3" cy="39.5" r="1.4" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="22" cy="49" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.5" />
          <ellipse cx="58" cy="49" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.5" />
          {/* Nose & Smile */}
          <ellipse cx="40" cy="49" rx="4.2" ry="3" fill="#451A03" />
          <path d="M35 55 Q40 59 45 55" fill="none" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case "shiba":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#FEF9C3" />
          <circle cx="19" cy="20" r="14" fill="#FEF08A" opacity="0.65" />
          {/* Ears */}
          <path d="M18 36 L20 14 L35 25 Z" fill="#D97706" stroke="#451A03" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M62 36 L60 14 L45 25 Z" fill="#D97706" stroke="#451A03" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M22 30 L23 20 L31 26 Z" fill="#FEF3C7" />
          <path d="M58 30 L57 20 L49 26 Z" fill="#FEF3C7" />
          {/* Head */}
          <ellipse cx="40" cy="45" rx="24" ry="20.5" fill="#F59E0B" stroke="#451A03" strokeWidth="2.4" />
          {/* White shiba mask */}
          <path d="M17 47 Q27 38 40 46 Q53 38 63 47 Q61 65 40 65.5 Q19 65 17 47 Z" fill="#FFFBEB" />
          {/* Cute shiba eyebrows */}
          <ellipse cx="31" cy="35" rx="3.2" ry="1.8" fill="#FFFBEB" />
          <ellipse cx="49" cy="35" rx="3.2" ry="1.8" fill="#FFFBEB" />
          {/* Eyes */}
          <circle cx="30" cy="43" r="3.9" fill="#292524" />
          <circle cx="50" cy="43" r="3.9" fill="#292524" />
          <circle cx="31.2" cy="41.6" r="1.4" fill="#FFFFFF" />
          <circle cx="51.2" cy="41.6" r="1.4" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="22" cy="50" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.55" />
          <ellipse cx="58" cy="50" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.55" />
          {/* Nose, Smile & Tongue */}
          <ellipse cx="40" cy="49" rx="3.8" ry="2.6" fill="#292524" />
          <path d="M36 55 Q40 61 44 55" fill="#F43F5E" />
          <path d="M34 54 Q37 57 40 53.5 Q43 57 46 54" fill="none" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case "penguin":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#DBEAFE" />
          <circle cx="60" cy="18" r="14" fill="#BFDBFE" opacity="0.6" />
          {/* Head */}
          <ellipse cx="40" cy="46" rx="23" ry="23" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.4" />
          {/* White face heart */}
          <path d="M23 44 C23 33 34 32 40 39 C46 32 57 33 57 44 C57 59 48 66 40 66 C32 66 23 59 23 44 Z" fill="#FFFFFF" />
          {/* Eyes */}
          <circle cx="31" cy="44" r="3.8" fill="#0F172A" />
          <circle cx="49" cy="44" r="3.8" fill="#0F172A" />
          <circle cx="32.2" cy="42.6" r="1.4" fill="#FFFFFF" />
          <circle cx="50.2" cy="42.6" r="1.4" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="25" cy="51" rx="3.6" ry="2.2" fill="#FB7185" opacity="0.55" />
          <ellipse cx="55" cy="51" rx="3.6" ry="2.2" fill="#FB7185" opacity="0.55" />
          {/* Beak */}
          <path d="M34 49 Q40 46 46 49 Q40 57 34 49 Z" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Cozy red scarf */}
          <path d="M21 62 Q40 69 59 62 L57 68 Q40 74 23 68 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" />
        </>
      );

    case "koala":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#E2E8F0" />
          <circle cx="20" cy="20" r="14" fill="#CBD5E1" opacity="0.6" />
          {/* Big fluffy ears */}
          <circle cx="17" cy="34" r="11" fill="#94A3B8" stroke="#334155" strokeWidth="2.4" />
          <circle cx="63" cy="34" r="11" fill="#94A3B8" stroke="#334155" strokeWidth="2.4" />
          <circle cx="17" cy="34" r="6" fill="#F1F5F9" />
          <circle cx="63" cy="34" r="6" fill="#F1F5F9" />
          {/* Head */}
          <ellipse cx="40" cy="45" rx="22" ry="20.5" fill="#94A3B8" stroke="#334155" strokeWidth="2.4" />
          {/* Eyes */}
          <circle cx="29" cy="43" r="3.8" fill="#1E293B" />
          <circle cx="51" cy="43" r="3.8" fill="#1E293B" />
          <circle cx="30.2" cy="41.6" r="1.4" fill="#FFFFFF" />
          <circle cx="52.2" cy="41.6" r="1.4" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="23" cy="50" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.5" />
          <ellipse cx="57" cy="50" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.5" />
          {/* Oval koala nose */}
          <ellipse cx="40" cy="48" rx="5.2" ry="7.2" fill="#334155" />
          <ellipse cx="38.5" cy="45.5" rx="1.4" ry="2.2" fill="#64748B" />
          {/* Smile */}
          <path d="M35 58 Q40 61.5 45 58" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case "dino":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#CCFBF1" />
          <circle cx="60" cy="22" r="14" fill="#99F6E4" opacity="0.6" />
          {/* Yellow spikes */}
          <path d="M34 22 L40 12 L46 22 Z" fill="#FACC15" stroke="#115E59" strokeWidth="2" strokeLinejoin="round" />
          <path d="M23 27 L25 17 L34 23 Z" fill="#FACC15" stroke="#115E59" strokeWidth="2" strokeLinejoin="round" />
          <path d="M57 27 L55 17 L46 23 Z" fill="#FACC15" stroke="#115E59" strokeWidth="2" strokeLinejoin="round" />
          {/* Head */}
          <ellipse cx="40" cy="46" rx="23.5" ry="21" fill="#14B8A6" stroke="#115E59" strokeWidth="2.4" />
          {/* Spots */}
          <circle cx="24" cy="36" r="2.8" fill="#0D9488" />
          <circle cx="56" cy="36" r="2.8" fill="#0D9488" />
          {/* Eyes */}
          <circle cx="30" cy="43" r="4.2" fill="#134E4A" />
          <circle cx="50" cy="43" r="4.2" fill="#134E4A" />
          <circle cx="31.5" cy="41.4" r="1.5" fill="#FFFFFF" />
          <circle cx="51.5" cy="41.4" r="1.5" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="22" cy="50" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.55" />
          <ellipse cx="58" cy="50" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.55" />
          {/* Big cheerful dino grin */}
          <path d="M29 52 Q40 60 51 52" fill="none" stroke="#115E59" strokeWidth="2.4" strokeLinecap="round" />
          {/* Cute tooth */}
          <path d="M35 54.5 L37 58.5 L39.5 55.5 Z" fill="#FFFFFF" />
        </>
      );

    case "astro":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#E0E7FF" />
          {/* Little stars */}
          <circle cx="15" cy="18" r="2" fill="#6366F1" />
          <circle cx="65" cy="20" r="2.4" fill="#F59E0B" />
          <circle cx="66" cy="58" r="1.8" fill="#6366F1" />
          {/* Antenna */}
          <line x1="40" y1="18" x2="40" y2="11" stroke="#312E81" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="40" cy="10" r="3.5" fill="#FACC15" stroke="#312E81" strokeWidth="1.8" />
          {/* Helmet */}
          <circle cx="40" cy="45" r="24" fill="#FFFFFF" stroke="#312E81" strokeWidth="2.4" />
          {/* Visor */}
          <ellipse cx="40" cy="45" rx="18" ry="15" fill="#312E81" />
          {/* Visor reflection */}
          <path d="M27 36 Q33 32 39 33" fill="none" stroke="#818CF8" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          {/* Glowing cartoon eyes inside visor */}
          <circle cx="33" cy="44" r="3.5" fill="#38BDF8" />
          <circle cx="47" cy="44" r="3.5" fill="#38BDF8" />
          <circle cx="34.2" cy="42.8" r="1.2" fill="#FFFFFF" />
          <circle cx="48.2" cy="42.8" r="1.2" fill="#FFFFFF" />
          {/* Happy digital smile */}
          <path d="M34 51 Q40 55.5 46 51" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          {/* Ear pods */}
          <rect x="12" y="39" width="5" height="12" rx="2.5" fill="#6366F1" stroke="#312E81" strokeWidth="1.8" />
          <rect x="63" y="39" width="5" height="12" rx="2.5" fill="#6366F1" stroke="#312E81" strokeWidth="1.8" />
        </>
      );
  }
}

export function UserAvatar({
  avatarId,
  displayName,
  size = "sm",
  className = "",
}: UserAvatarProps) {
  const resolvedId: AvatarId = isAvatarId(avatarId)
    ? avatarId
    : DEFAULT_AVATAR_ID;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-primary/15 ${sizeClasses[size]} ${className}`}
      role={displayName ? "img" : undefined}
      aria-label={displayName ? `${displayName} avatar` : undefined}
      aria-hidden={displayName ? undefined : true}
    >
      <svg
        viewBox="0 0 80 80"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <AvatarIllustration id={resolvedId} />
      </svg>
    </span>
  );
}
