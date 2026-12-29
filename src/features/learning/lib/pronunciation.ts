import { getArabicPronunciation } from "./pronunciation-ar.ts";
import { getJapanesePronunciation } from "./pronunciation-ja.ts";

/**
 * Generates a learner-friendly phonetic pronunciation reading for any
 * vocabulary term across all 9 supported languages.
 */
export function getPronunciation(term: string, languageCode: string): string {
  const clean = term.trim();
  if (!clean) return "";

  const lang = languageCode.toLowerCase().split("-")[0];
  switch (lang) {
    case "ja":
      return getJapanesePronunciation(clean);
    case "ar":
      return getArabicPronunciation(clean);
    case "ru":
      return getRussianPronunciation(clean);
    case "de":
      return getGermanPronunciation(clean);
    case "es":
      return getSpanishPronunciation(clean);
    case "fr":
      return getFrenchPronunciation(clean);
    case "it":
      return getItalianPronunciation(clean);
    case "tr":
      return getTurkishPronunciation(clean);
    case "en":
      return getEnglishPronunciation(clean);
    default:
      return clean.toLowerCase();
  }
}

const RUSSIAN_OVERRIDES: Record<string, string> = {
  "привет": "pree-VYET",
  "здравствуйте": "ZDRAH-stvuy-tye",
  "до свидания": "dah svee-DAH-nee-ya",
  "как вас зовут?": "kahk vahs zah-VOOT?",
  "меня зовут анна": "mee-NYAH zah-VOOT AHN-na",
  "очень приятно": "OH-chen pree-YAHT-nah",
  "как это пишется?": "kahk EH-tah PEE-shet-sya?",
  "пожалуйста": "pah-ZHAHL-stah",
  "счёт": "shchot",
  "сегодня": "see-VOD-nyah",
  "который час?": "kah-TOH-ryy chahs?",
  "я говорю по-русски": "yah gah-vah-RYOO pah-ROO-skee",
  "мне двадцать лет": "mnye DVAHT-sat lyet",
  "у меня есть": "oo mee-NYAH yest",
  "что": "shtoh",
  "никогда": "nee-kahg-DAH",
  "всегда": "fseeg-DAH",
};

const CYRILLIC_MAP: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "ye", ё: "yo",
  ж: "zh", з: "z", и: "ee", й: "y", к: "k", л: "l", м: "m",
  н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "oo",
  ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch",
  ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function getRussianPronunciation(term: string): string {
  const lower = term.toLocaleLowerCase("ru-RU");
  if (RUSSIAN_OVERRIDES[lower]) return RUSSIAN_OVERRIDES[lower];

  const text = lower
    .replace(/ться\b/g, "tsa")
    .replace(/тся\b/g, "tsa")
    .replace(/сч/g, "shch")
    .replace(/\bего\b/g, "yevo")
    .replace(/\bчто\b/g, "shto");

  let result = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "е" && i > 0 && /[бвгджзклмнпрстфхцчшщ]/.test(text[i - 1])) {
      result += "e";
      continue;
    }
    result += CYRILLIC_MAP[ch] ?? ch;
  }
  return result.replace(/\s+/g, " ").trim();
}

function getGermanPronunciation(term: string): string {
  return term
    .toLocaleLowerCase("de-DE")
    .replace(/tsch/g, "ch")
    .replace(/sch/g, "sh")
    .replace(/\bst/g, "sht")
    .replace(/\bsp/g, "shp")
    .replace(/ei/g, "igh")
    .replace(/ie/g, "ee")
    .replace(/eu|äu/g, "oy")
    .replace(/ch/g, "kh")
    .replace(/ck/g, "k")
    .replace(/ß/g, "ss")
    .replace(/ä/g, "eh")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/w/g, "v")
    .replace(/v/g, "f")
    .replace(/z/g, "ts")
    .replace(/j/g, "y")
    .replace(/\s+/g, " ")
    .trim();
}

function getSpanishPronunciation(term: string): string {
  return term
    .toLocaleLowerCase("es-ES")
    .replace(/[¿¡]/g, "")
    .replace(/qu([eiéí])/g, "k$1")
    .replace(/gu([eiéí])/g, "g$1")
    .replace(/ll/g, "y")
    .replace(/ñ/g, "ny")
    .replace(/c([eiéí])/g, "th$1")
    .replace(/g([eiéí])/g, "h$1")
    .replace(/j/g, "h")
    .replace(/(^|\s)h/g, "$1")
    .replace(/z/g, "th")
    .replace(/á/g, "AH")
    .replace(/é/g, "EH")
    .replace(/í/g, "EE")
    .replace(/ó/g, "OH")
    .replace(/ú/g, "OO")
    .replace(/\s+/g, " ")
    .trim();
}

const FRENCH_OVERRIDES: Record<string, string> = {
  "bonjour": "bohn-ZHOOR",
  "bonsoir": "bohn-SWAHR",
  "au revoir": "oh ruh-VWAHR",
  "comment vous appelez-vous ?": "koh-mahn voo zah-play VOO?",
  "je m'appelle marie": "zhuh mah-pel mah-REE",
  "enchanté / enchantée": "ahn-shahn-TAY",
  "merci beaucoup": "mehr-see boh-KOO",
  "s'il vous plaît": "seel voo PLEH",
  "excusez-moi": "ek-skew-zay MWAH",
  "oui": "wee",
  "non": "nohn",
  "aujourd'hui": "oh-zhoor-DWEE",
};

function getFrenchPronunciation(term: string): string {
  const lower = term.toLocaleLowerCase("fr-FR");
  if (FRENCH_OVERRIDES[lower]) return FRENCH_OVERRIDES[lower];

  return lower
    .replace(/eau|aux?\b/g, "oh")
    .replace(/oi/g, "wah")
    .replace(/ou/g, "oo")
    .replace(/ch/g, "sh")
    .replace(/gn/g, "ny")
    .replace(/ph/g, "f")
    .replace(/qu/g, "k")
    .replace(/ç/g, "s")
    .replace(/é/g, "ay")
    .replace(/[èêë]/g, "eh")
    .replace(/ai/g, "eh")
    .replace(/eu|œu/g, "uh")
    .replace(/on(?![aeiouyéèê])/g, "ohn")
    .replace(/an|en(?![aeiouyéèê])/g, "ahn")
    .replace(/in|ain|ein(?![aeiouyéèê])/g, "ahn")
    .replace(/j/g, "zh")
    .replace(/g([eiéèê])/g, "zh$1")
    .replace(/(^|\s)h/g, "$1")
    .replace(/[stxdz]\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getItalianPronunciation(term: string): string {
  return term
    .toLocaleLowerCase("it-IT")
    .replace(/gli/g, "lyee")
    .replace(/gn/g, "ny")
    .replace(/sc([eiéèí])/g, "sh$1")
    .replace(/ch([eiéèí])/g, "k$1")
    .replace(/gh([eiéèí])/g, "g$1")
    .replace(/ci([aou])/g, "ch$1")
    .replace(/gi([aou])/g, "j$1")
    .replace(/c([eiéèí])/g, "ch$1")
    .replace(/g([eiéèí])/g, "j$1")
    .replace(/zz/g, "ts")
    .replace(/(^|\s)h/g, "$1")
    .replace(/à/g, "AH")
    .replace(/[èé]/g, "EH")
    .replace(/ì/g, "EE")
    .replace(/[òó]/g, "OH")
    .replace(/ù/g, "OO")
    .replace(/\s+/g, " ")
    .trim();
}

function getTurkishPronunciation(term: string): string {
  return term
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "ch")
    .replace(/ş/g, "sh")
    .replace(/c/g, "j")
    .replace(/j/g, "zh")
    .replace(/ğ/g, ":")
    .replace(/ı/g, "uh")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/([aeiou]):/g, "$1$1")
    .replace(/:/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const ENGLISH_OVERRIDES: Record<string, string> = {
  "hello": "heh-LOH",
  "good morning": "good MOR-ning",
  "goodbye": "good-BYE",
  "what's your name?": "wots yor NAYM?",
  "i'm anna": "aym AN-uh",
  "nice to meet you": "nyss too MEET yoo",
  "please": "pleez",
  "thank you": "THANK yoo",
  "excuse me": "ik-SKYOOS mee",
  "where is the station?": "wair iz thuh STAY-shun?",
};

function getEnglishPronunciation(term: string): string {
  const lower = term.toLocaleLowerCase("en-GB");
  if (ENGLISH_OVERRIDES[lower]) return ENGLISH_OVERRIDES[lower];

  return lower
    .replace(/tion\b/g, "shun")
    .replace(/sion\b/g, "zhun")
    .replace(/ough/g, "oh")
    .replace(/igh/g, "eye")
    .replace(/ph/g, "f")
    .replace(/kn/g, "n")
    .replace(/wr/g, "r")
    .replace(/ee|ea/g, "ee")
    .replace(/oo/g, "oo")
    .replace(/\s+/g, " ")
    .trim();
}
