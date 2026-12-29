import { EdgeTTS } from "node-edge-tts";

/**
 * Free neural voices via Microsoft Edge's online TTS service (no API key).
 * All requests are restricted to these curated voices.
 */
export const ttsVoicesByLanguage: Record<string, string> = {
  "de-DE": "de-DE-KatjaNeural",
  "es-ES": "es-ES-ElviraNeural",
  "fr-FR": "fr-FR-DeniseNeural",
  "it-IT": "it-IT-ElsaNeural",
  "en-GB": "en-GB-SoniaNeural",
  "en-US": "en-US-JennyNeural",
  "ar-SA": "ar-SA-ZariyahNeural",
  "ru-RU": "ru-RU-SvetlanaNeural",
  "ja-JP": "ja-JP-NanamiNeural",
  "tr-TR": "tr-TR-EmelNeural",
};

export const MAX_TTS_TEXT_LENGTH = 400;

const OUTPUT_FORMAT = "audio-24khz-48kbitrate-mono-mp3";
const CACHE_LIMIT = 240;
const audioCache = new Map<string, Buffer>();

export function isSupportedTtsLanguage(languageCode: string): boolean {
  return Object.hasOwn(ttsVoicesByLanguage, languageCode);
}

export function getTtsVoice(languageCode: string): string | undefined {
  return ttsVoicesByLanguage[languageCode];
}

export async function synthesizeSpeech(
  text: string,
  languageCode: string,
): Promise<Buffer> {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > MAX_TTS_TEXT_LENGTH) {
    throw new Error("Text must be between 1 and 400 characters.");
  }
  const voice = ttsVoicesByLanguage[languageCode];
  if (!voice) {
    throw new Error(`Unsupported TTS language: ${languageCode}`);
  }

  const cacheKey = `${voice}|${trimmed}`;
  const cached = audioCache.get(cacheKey);
  if (cached) {
    audioCache.delete(cacheKey);
    audioCache.set(cacheKey, cached);
    return cached;
  }

  let audio = Buffer.alloc(0);

  // The free Edge speech service occasionally drops a WebSocket connection;
  // a few immediate retries keep playback seamless without exposing the failure.
  const maxAttempts = 3;
  for (let attempt = 0; attempt < maxAttempts && audio.length === 0; attempt++) {
    const tts = new EdgeTTS({
      voice,
      lang: languageCode,
      outputFormat: OUTPUT_FORMAT,
      rate: "-5%",
      timeout: 15000,
    });

    const chunks: Buffer[] = [];
    try {
      for await (const chunk of tts.streamAudio(trimmed)) {
        if (Buffer.isBuffer(chunk)) chunks.push(chunk);
      }
      audio = Buffer.concat(chunks);
    } catch {
      if (attempt === maxAttempts - 1) {
        throw new Error("The speech service is unavailable.");
      }
    }
  }

  if (audio.length === 0) {
    throw new Error("The speech service returned no audio.");
  }

  audioCache.set(cacheKey, audio);
  if (audioCache.size > CACHE_LIMIT) {
    const oldest = audioCache.keys().next().value;
    if (oldest !== undefined) audioCache.delete(oldest);
  }

  return audio;
}
