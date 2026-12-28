import {
  isSupportedTtsLanguage,
  MAX_TTS_TEXT_LENGTH,
  synthesizeSpeech,
} from "@/lib/server/tts";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const text = url.searchParams.get("text") ?? "";
  const languageCode = url.searchParams.get("lang") ?? "de-DE";

  if (!text.trim() || text.trim().length > MAX_TTS_TEXT_LENGTH) {
    return Response.json(
      { error: "Provide text between 1 and 400 characters." },
      { status: 400 },
    );
  }

  if (!isSupportedTtsLanguage(languageCode)) {
    return Response.json(
      { error: "Unsupported speech language." },
      { status: 400 },
    );
  }

  try {
    const audio = await synthesizeSpeech(text, languageCode);
    return new Response(new Uint8Array(audio), {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400",
        "X-Speech-Engine": "edge-neural",
      },
    });
  } catch {
    return Response.json(
      { error: "Speech synthesis is temporarily unavailable." },
      { status: 503 },
    );
  }
}
