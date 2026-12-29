"use client";

import type { ReactNode } from "react";
import { containsArabicScript, getContentDir } from "@/lib/bidi";

/**
 * Isolates embedded Arabic runs inside mixed-script prompts (e.g. English
 * questions quoting Arabic sentences) with `<bdi dir="rtl">` so punctuation
 * like `.`, `؟`, `،`, and `!` stays attached to the Arabic phrase instead of
 * jumping to the wrong side.
 */
const ARABIC_RUN_RE =
  /([«“"']?[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s\u064B-\u065F\u0670ـ،؛؟.!…_\-–—()]*[»”"']?)/g;

export function BidiText({
  text,
  languageCode,
  className = "",
}: {
  text: string;
  languageCode?: string;
  className?: string;
}): ReactNode {
  const dir = getContentDir(text, languageCode);

  if (dir === "rtl") {
    return (
      <span
        dir="rtl"
        className={`inline-block w-full text-right [unicode-bidi:isolate] ${className}`}
      >
        {text}
      </span>
    );
  }

  if (!containsArabicScript(text)) {
    return className ? <span className={className}>{text}</span> : text;
  }

  const parts = text.split(ARABIC_RUN_RE);
  return (
    <span className={className}>
      {parts.map((part, idx) =>
        containsArabicScript(part) ? (
          <bdi key={idx} dir="rtl" className="[unicode-bidi:isolate]">
            {part}
          </bdi>
        ) : (
          <span key={idx}>{part}</span>
        ),
      )}
    </span>
  );
}
