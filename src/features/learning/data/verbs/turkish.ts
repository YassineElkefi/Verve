import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface TurkishVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  pres: [string, string, string, string, string, string];
  imp: [string, string, string, string];
  pastDi: [string, string, string, string, string, string];
  future: [string, string, string, string, string, string];
  aorist: [string, string, string, string, string, string];
  pastMis: [string, string, string, string, string, string];
  necessitative: [string, string, string, string, string, string];
  conditional: [string, string, string, string, string, string];
  pastCont: [string, string, string, string, string, string];
  optative: [string, string, string, string];
  passive: [string, string, string, string];
  causative: [string, string, string, string];
  example: { sentence: string; translation: string };
}

const TR_P = ["ben", "sen", "o", "biz", "siz", "onlar"] as const;

function buildTurkishVerb(s: TurkishVerbSpec): VerbEntry {
  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "tr-TR",
    regular: s.regular,
    example: s.example,
    conjugations: {
      simdiki: rows(TR_P.map((p, i) => [p, s.pres[i]])),
      emir: rows([["sen", s.imp[0]], ["o", s.imp[1]], ["siz", s.imp[2]], ["onlar", s.imp[3]]]),
      gecmis_di: rows(TR_P.map((p, i) => [p, s.pastDi[i]])),
      gelecek: rows(TR_P.map((p, i) => [p, s.future[i]])),
      genis: rows(TR_P.map((p, i) => [p, s.aorist[i]])),
      gecmis_mis: rows(TR_P.map((p, i) => [p, s.pastMis[i]])),
      gereklilik: rows(TR_P.map((p, i) => [p, s.necessitative[i]])),
      sart: rows(TR_P.map((p, i) => [p, s.conditional[i]])),
      simdiki_hikaye: rows(TR_P.map((p, i) => [p, s.pastCont[i]])),
      istek: rows([["ben", s.optative[0]], ["sen", s.optative[1]], ["biz", s.optative[2]], ["siz", s.optative[3]]]),
      edilgen: rows([["o (pres.)", s.passive[0]], ["onlar (pres.)", s.passive[1]], ["o (past)", s.passive[2]], ["onlar (past)", s.passive[3]]]),
      ettirgen: rows([["infinitive", s.causative[0]], ["ben (pres.)", s.causative[1]], ["o (past)", s.causative[2]], ["biz (fut.)", s.causative[3]]]),
    },
  };
}

export const turkishVerbBank: LanguageVerbBank = {
  languageCode: "tr-TR",
  tensesByLevel: {
    A1: [
      { id: "simdiki", label: "Present Continuous", nativeLabel: "Şimdiki Zaman (-iyor)", usage: "Ongoing actions and everyday habits in modern Turkish.", level: "A1" },
      { id: "emir", label: "Imperative", nativeLabel: "Emir Kipi", usage: "Direct instructions, directions, and polite commands.", level: "A1" },
    ],
    A2: [
      { id: "gecmis_di", label: "Definite Past", nativeLabel: "Görülen Geçmiş (-di)", usage: "Completed past events directly witnessed or known for certain.", level: "A2" },
      { id: "gelecek", label: "Future", nativeLabel: "Gelecek Zaman (-(y)ecek)", usage: "Upcoming plans, predictions, and intentions.", level: "A2" },
    ],
    B1: [
      { id: "genis", label: "Aorist", nativeLabel: "Geniş Zaman (-(i/a)r)", usage: "General truths, timeless habits, and polite offers/requests.", level: "B1" },
      { id: "gecmis_mis", label: "Reported Past", nativeLabel: "Duyulan Geçmiş (-miş)", usage: "Events heard from others, inferred, or discovered afterwards.", level: "B1" },
    ],
    B2: [
      { id: "gereklilik", label: "Necessitative", nativeLabel: "Gereklilik Kipi (-meli)", usage: "Obligation, strong advice ('must / should'), and logical deduction.", level: "B2" },
      { id: "sart", label: "Conditional", nativeLabel: "Şart Kipi (-se/-sa)", usage: "Hypothetical conditions, wishes, and polite proposals.", level: "B2" },
    ],
    C1: [
      { id: "simdiki_hikaye", label: "Past Continuous", nativeLabel: "Şimdiki Zamanın Hikâyesi (-iyordu)", usage: "Ongoing past background and past habitual actions.", level: "C1" },
      { id: "istek", label: "Optative Mood", nativeLabel: "İstek Kipi (-(y)e)", usage: "Suggestions ('let's...'), wishes, and diplomatic phrasing.", level: "C1" },
    ],
    C2: [
      { id: "edilgen", label: "Passive Voice", nativeLabel: "Edilgen Çatı (-il/-in)", usage: "Objective journalistic, academic, and official passive prose.", level: "C2" },
      { id: "ettirgen", label: "Causative Voice", nativeLabel: "Ettirgen Çatı (-dir/-t)", usage: "Having someone do something or causing a change of state.", level: "C2" },
    ],
  },
  verbs: [
    buildTurkishVerb({
      id: "tr-olmak", infinitive: "olmak", meaning: "to be / become", regular: true,
      pres: ["oluyorum", "oluyorsun", "oluyor", "oluyoruz", "oluyorsunuz", "oluyorlar"],
      imp: ["ol!", "olsun", "olun!", "olsunlar"],
      pastDi: ["oldum", "oldun", "oldu", "olduk", "oldunuz", "oldular"],
      future: ["olacağım", "olacaksın", "olacak", "olacağız", "olacaksınız", "olacaklar"],
      aorist: ["olurum", "olursun", "olur", "oluruz", "olursunuz", "olurlar"],
      pastMis: ["olmuşum", "olmuşsun", "olmuş", "olmuşuz", "olmuşsunuz", "olmuşlar"],
      necessitative: ["olmalıyım", "olmalısın", "olmalı", "olmalıyız", "olmalısınız", "olmalılar"],
      conditional: ["olsam", "olsan", "olsa", "olsak", "olsanız", "olsalar"],
      pastCont: ["oluyordum", "oluyordun", "oluyordu", "oluyorduk", "oluyordunuz", "oluyorlardı"],
      optative: ["olayım", "olasın", "olalım", "olasınız"],
      passive: ["olunuyor", "olunuyorlar", "olundu", "olundular"],
      causative: ["oldurmak", "olduruyorum", "oldurdu", "olduracağız"],
      example: { sentence: "Her şey planladığımız gibi olacak.", translation: "Everything will be just as we planned." },
    }),
    buildTurkishVerb({
      id: "tr-yapmak", infinitive: "yapmak", meaning: "to do / make", regular: true,
      pres: ["yapıyorum", "yapıyorsun", "yapıyor", "yapıyoruz", "yapıyorsunuz", "yapıyorlar"],
      imp: ["yap!", "yapsın", "yapın!", "yapsınlar"],
      pastDi: ["yaptım", "yaptın", "yaptı", "yaptık", "yaptınız", "yaptılar"],
      future: ["yapacağım", "yapacaksın", "yapacak", "yapacağız", "yapacaksınız", "yapacaklar"],
      aorist: ["yaparım", "yaparsın", "yapar", "yaparız", "yaparsınız", "yaparlar"],
      pastMis: ["yapmışım", "yapmışsın", "yapmış", "yapmışız", "yapmışsınız", "yapmışlar"],
      necessitative: ["yapmalıyım", "yapmalısın", "yapmalı", "yapmalıyız", "yapmalısınız", "yapmalılar"],
      conditional: ["yapsam", "yapsan", "yapsa", "yapsak", "yapsanız", "yapsalar"],
      pastCont: ["yapıyordum", "yapıyordun", "yapıyordu", "yapıyorduk", "yapıyordunuz", "yapıyorlardı"],
      optative: ["yapayım", "yapasın", "yapalım", "yapasınız"],
      passive: ["yapılıyor", "yapılıyorlar", "yapıldı", "yapıldılar"],
      causative: ["yaptırmak", "yaptırıyorum", "yaptırdı", "yaptıracağız"],
      example: { sentence: "Toplantı için gerekli tüm hazırlıklar yapıldı.", translation: "All necessary preparations for the meeting have been made." },
    }),
    buildTurkishVerb({
      id: "tr-gitmek", infinitive: "gitmek", meaning: "to go", regular: false,
      pres: ["gidiyorum", "gidiyorsun", "gidiyor", "gidiyoruz", "gidiyorsunuz", "gidiyorlar"],
      imp: ["git!", "gitsin", "gidin!", "gitsinler"],
      pastDi: ["gittim", "gittin", "gitti", "gittik", "gittiniz", "gittiler"],
      future: ["gideceğim", "gideceksin", "gidecek", "gideceğiz", "gideceksiniz", "gidecekler"],
      aorist: ["giderim", "gidersin", "gider", "gideriz", "gidersiniz", "giderler"],
      pastMis: ["gitmişim", "gitmişsin", "gitmiş", "gitmişiz", "gitmişsiniz", "gitmişler"],
      necessitative: ["gitmeliyim", "gitmelisin", "gitmeli", "gitmeliyiz", "gitmelisiniz", "gitmeliler"],
      conditional: ["gitsem", "gitsen", "gitse", "gitsek", "gitseniz", "gitseler"],
      pastCont: ["gidiyordum", "gidiyordun", "gidiyordu", "gidiyorduk", "gidiyordunuz", "gidiyorlardı"],
      optative: ["gideyim", "gidesin", "gidelim", "gidesiniz"],
      passive: ["gidiliyor", "gidiliyorlar", "gidildi", "gidildiler"],
      causative: ["gidermek", "gideriyorum", "giderdi", "gidereceğiz"],
      example: { sentence: "Hafta sonu birlikte sahile gidelim mi?", translation: "Shall we go to the seaside together this weekend?" },
    }),
    buildTurkishVerb({
      id: "tr-gelmek", infinitive: "gelmek", meaning: "to come", regular: true,
      pres: ["geliyorum", "geliyorsun", "geliyor", "geliyoruz", "geliyorsunuz", "geliyorlar"],
      imp: ["gel!", "gelsin", "gelin!", "gelsinler"],
      pastDi: ["geldim", "geldin", "geldi", "geldik", "geldiniz", "geldiler"],
      future: ["geleceğim", "geleceksin", "gelecek", "geleceğiz", "geleceksiniz", "gelecekler"],
      aorist: ["gelirim", "gelirsin", "gelir", "geliriz", "gelirsiniz", "gelirler"],
      pastMis: ["gelmişim", "gelmişsin", "gelmiş", "gelmişiz", "gelmişsiniz", "gelmişler"],
      necessitative: ["gelmeliyim", "gelmelisin", "gelmeli", "gelmeliyiz", "gelmelisiniz", "gelmeliler"],
      conditional: ["gelsem", "gelsen", "gelse", "gelsek", "gelseniz", "gelseler"],
      pastCont: ["geliyordum", "geliyordun", "geliyordu", "geliyorduk", "geliyordunuz", "geliyorlardı"],
      optative: ["geleyim", "gelesin", "gelelim", "gelesiniz"],
      passive: ["geliniyor", "geliniyorlar", "gelindi", "gelindiler"],
      causative: ["getirmek", "getiriyorum", "getirdi", "getireceğiz"],
      example: { sentence: "Misafirler akşam sekizde gelmişler.", translation: "Apparently the guests arrived at eight in the evening." },
    }),
    buildTurkishVerb({
      id: "tr-konusmak", infinitive: "konuşmak", meaning: "to speak", regular: true,
      pres: ["konuşuyorum", "konuşuyorsun", "konuşuyor", "konuşuyoruz", "konuşuyorsunuz", "konuşuyorlar"],
      imp: ["konuş!", "konuşsun", "konuşun!", "konuşsunlar"],
      pastDi: ["konuştum", "konuştun", "konuştu", "konuştuk", "konuştunuz", "konuştular"],
      future: ["konuşacağım", "konuşacaksın", "konuşacak", "konuşacağız", "konuşacaksınız", "konuşacaklar"],
      aorist: ["konuşurum", "konuşursun", "konuşur", "konuşuruz", "konuşursunuz", "konuşurlar"],
      pastMis: ["konuşmuşum", "konuşmuşsun", "konuşmuş", "konuşmuşuz", "konuşmuşsunuz", "konuşmuşlar"],
      necessitative: ["konuşmalıyım", "konuşmalısın", "konuşmalı", "konuşmalıyız", "konuşmalısınız", "konuşmalılar"],
      conditional: ["konuşsam", "konuşsan", "konuşsa", "konuşsak", "konuşsanız", "konuşsalar"],
      pastCont: ["konuşuyordum", "konuşuyordun", "konuşuyordu", "konuşuyorduk", "konuşuyordunuz", "konuşuyorlardı"],
      optative: ["konuşayım", "konuşasın", "konuşalım", "konuşasınız"],
      passive: ["konuşuluyor", "konuşuluyorlar", "konuşuldu", "konuşuldular"],
      causative: ["konuşturmak", "konuşturuyorum", "konuşturdu", "konuşturacağız"],
      example: { sentence: "Bu konu yarınki oturumda ayrıntılı biçimde konuşuluyor.", translation: "This topic is being discussed in detail at tomorrow's session." },
    }),
    buildTurkishVerb({
      id: "tr-yazmak", infinitive: "yazmak", meaning: "to write", regular: true,
      pres: ["yazıyorum", "yazıyorsun", "yazıyor", "yazıyoruz", "yazıyorsunuz", "yazıyorlar"],
      imp: ["yaz!", "yazsın", "yazın!", "yazsınlar"],
      pastDi: ["yazdım", "yazdın", "yazdı", "yazdık", "yazdınız", "yazdılar"],
      future: ["yazacağım", "yazacaksın", "yazacak", "yazacağız", "yazacaksınız", "yazacaklar"],
      aorist: ["yazarım", "yazarsın", "yazar", "yazarız", "yazarsınız", "yazarlar"],
      pastMis: ["yazmışım", "yazmışsın", "yazmış", "yazmışız", "yazmışsınız", "yazmışlar"],
      necessitative: ["yazmalıyım", "yazmalısın", "yazmalı", "yazmalıyız", "yazmalısınız", "yazmalılar"],
      conditional: ["yazsam", "yazsan", "yazsa", "yazsak", "yazsanız", "yazsalar"],
      pastCont: ["yazıyordum", "yazıyordun", "yazıyordu", "yazıyorduk", "yazıyordunuz", "yazıyorlardı"],
      optative: ["yazayım", "yazasın", "yazalım", "yazasınız"],
      passive: ["yazılıyor", "yazılıyorlar", "yazıldı", "yazıldılar"],
      causative: ["yazdırmak", "yazdırıyorum", "yazdırdı", "yazdıracağız"],
      example: { sentence: "Rapor açık ve özlü bir dille yazıldı.", translation: "The report was written in clear and concise language." },
    }),
    buildTurkishVerb({
      id: "tr-okumak", infinitive: "okumak", meaning: "to read / study", regular: true,
      pres: ["okuyorum", "okuyorsun", "okuyor", "okuyoruz", "okuyorsunuz", "okuyorlar"],
      imp: ["oku!", "okusun", "okuyun!", "okusunlar"],
      pastDi: ["okudum", "okudun", "okudu", "okuduk", "okudunuz", "okudular"],
      future: ["okuyacağım", "okuyacaksın", "okuyacak", "okuyacağız", "okuyacaksınız", "okuyacaklar"],
      aorist: ["okurum", "okursun", "okur", "okuruz", "okursunuz", "okurlar"],
      pastMis: ["okumuşum", "okumuşsun", "okumuş", "okumuşuz", "okumuşsunuz", "okumuşlar"],
      necessitative: ["okumalıyım", "okumalısın", "okumalı", "okumalıyız", "okumalısınız", "okumalılar"],
      conditional: ["okusam", "okusan", "okusa", "okusak", "okusanız", "okusalar"],
      pastCont: ["okuyordum", "okuyordun", "okuyordu", "okuyorduk", "okuyordunuz", "okuyorlardı"],
      optative: ["okuyayım", "okuyasın", "okuyalım", "okuyasınız"],
      passive: ["okunuyor", "okunuyorlar", "okundu", "okundular"],
      causative: ["okutmak", "okutuyorum", "okuttu", "okutacağız"],
      example: { sentence: "Bu roman yıllardır ilgiyle okunuyor.", translation: "This novel has been read with interest for years." },
    }),
    buildTurkishVerb({
      id: "tr-almak", infinitive: "almak", meaning: "to take / buy", regular: true,
      pres: ["alıyorum", "alıyorsun", "alıyor", "alıyoruz", "alıyorsunuz", "alıyorlar"],
      imp: ["al!", "alsın", "alın!", "alsınlar"],
      pastDi: ["aldım", "aldın", "aldı", "aldık", "aldınız", "aldılar"],
      future: ["alacağım", "alacaksın", "alacak", "alacağız", "alacaksınız", "alacaklar"],
      aorist: ["alırım", "alırsın", "alır", "alırız", "alırsınız", "alırlar"],
      pastMis: ["almışım", "almışsın", "almış", "almışız", "almışsınız", "almışlar"],
      necessitative: ["almalıyım", "almalısın", "almalı", "almalıyız", "almalısınız", "almalılar"],
      conditional: ["alsam", "alsan", "alsa", "alsak", "alsanız", "alsalar"],
      pastCont: ["alıyordum", "alıyordun", "alıyordu", "alıyorduk", "alıyordunuz", "alıyorlardı"],
      optative: ["alayım", "alasın", "alalım", "alasınız"],
      passive: ["alınıyor", "alınıyorlar", "alındı", "alındılar"],
      causative: ["aldırmak", "aldırıyorum", "aldırdı", "aldıracağız"],
      example: { sentence: "Önemli kararlar ortak görüşle alındı.", translation: "Important decisions were taken by consensus." },
    }),
  ],
};
