export type PhaseId = 1 | 2 | 3 | 4;

export interface Phase {
  id: PhaseId;
  title: string;
  duration: string;
  badgeColor: "purple" | "teal" | "blue" | "amber";
  hex: string;
  description: string;
  goals: string[];
  dailyRoutine: { minutes: number; activity: string }[];
  resources: { name: string; description: string; free: boolean; url: string }[];
}

export const phases: Phase[] = [
  {
    id: 1,
    title: "Sounds & survival phrases",
    duration: "Months 1–3",
    badgeColor: "purple",
    hex: "#7F77DD",
    description:
      "Train your ear and mouth before worrying about grammar. Skip MSA entirely — start Lebanese from day one.",
    goals: [
      "Arabic alphabet (passive recognition)",
      "Lebanese phonics: ع، خ، غ، ح",
      "Greetings & pleasantries",
      "Numbers, days, food vocab",
      "Survival phrases for real situations",
    ],
    dailyRoutine: [
      { minutes: 8, activity: "Anki flashcards — Lebanese vocab (use a pre-made Lebanese deck, not MSA)" },
      { minutes: 10, activity: "Pimsleur Lebanese Arabic — audio-only, great for pronunciation from day 1" },
      { minutes: 7, activity: "Listen to 1 short Lebanese YouTube clip (even passively while eating is fine)" },
    ],
    resources: [
      { name: "Anki", description: "Spaced repetition flashcards. Use the 'Lebanese Arabic' community deck.", free: true, url: "https://apps.ankiweb.net" },
      { name: "Pimsleur Lebanese", description: "Audio-first. Perfect for commute or kitchen learning.", free: false, url: "https://www.pimsleur.com" },
      { name: "Language Transfer", description: "Free audio course — solid grammar foundations.", free: true, url: "https://www.languagetransfer.org" },
    ],
  },
  {
    id: 2,
    title: "Core vocabulary & grammar patterns",
    duration: "Months 4–9",
    badgeColor: "teal",
    hex: "#1D9E75",
    description:
      "Lebanese grammar is simpler than MSA — no case endings, no dual forms. Learn verb conjugations and the most common 500 words.",
    goals: [
      "500 core Lebanese words",
      "Present & past verb conjugation",
      "رح + verb for future tense",
      "Question forms (شو، وين، كيف)",
      "Describing people & places",
      "Basic storytelling in past tense",
    ],
    dailyRoutine: [
      { minutes: 10, activity: "Anki — keep building vocab, aim for 10 new cards/day" },
      { minutes: 10, activity: "Lebanese podcast or YouTube (spoken content, native speakers)" },
      { minutes: 5, activity: "Write 3 sentences in Lebanese using today's words — even in transliteration" },
    ],
    resources: [
      { name: "Anki", description: "Continue your Lebanese deck, now with verb conjugation cards.", free: true, url: "https://apps.ankiweb.net" },
      { name: "YouTube Lebanese content", description: "Lebanese vlogs, talk shows, and comedy channels.", free: true, url: "https://youtube.com" },
    ],
  },
  {
    id: 3,
    title: "Conversation sprint",
    duration: "Months 10–15",
    badgeColor: "blue",
    hex: "#378ADD",
    description:
      "The biggest unlock: talking with real people. Find a Lebanese tutor on iTalki. Start using Lebanese with your friends now.",
    goals: [
      "Hold a 5-min conversation",
      "Understand Lebanese humour & sarcasm",
      "Lebanese slang & fillers (يعني، هيك)",
      "Code-switching with French/English",
      "Talk about food, family, politics (basics)",
    ],
    dailyRoutine: [
      { minutes: 8, activity: "Anki maintenance — review only, no new cards needed" },
      { minutes: 12, activity: "Lebanese TV show or YouTube with Arabic subtitles" },
      { minutes: 5, activity: "Voice-note yourself speaking for 3 min, then replay and spot errors" },
    ],
    resources: [
      { name: "iTalki", description: "Find a Lebanese tutor. 1 session/week is a game-changer.", free: false, url: "https://www.italki.com" },
      { name: "Lebanese TV series", description: "Watch with Arabic subtitles, not English.", free: true, url: "https://youtube.com" },
    ],
  },
  {
    id: 4,
    title: "Fluency consolidation",
    duration: "Months 16–24",
    badgeColor: "amber",
    hex: "#EF9F27",
    description:
      "You can hold conversations — now it's about sounding natural, understanding fast speech, and getting the cultural references.",
    goals: [
      "Understand fast, natural speech",
      "Idiomatic expressions & proverbs",
      "Lebanese cultural references",
      "Argue, joke, and gossip in Lebanese",
      "Minimal reliance on English filler",
    ],
    dailyRoutine: [
      { minutes: 15, activity: "Lebanese podcast, film, or WhatsApp voice notes with friends" },
      { minutes: 10, activity: "iTalki or conversation with Lebanese friends — push for full Lebanese exchanges" },
    ],
    resources: [
      { name: "iTalki", description: "Regular conversation practice with native Lebanese speakers.", free: false, url: "https://www.italki.com" },
      { name: "Lebanese podcasts & film", description: "Full immersion — treat it like entertainment, not study.", free: true, url: "https://youtube.com" },
    ],
  },
];

export const getPhase = (id: PhaseId) => phases.find((p) => p.id === id)!;

export type VocabCategory =
  | "greetings"
  | "numbers"
  | "food"
  | "family"
  | "verbs"
  | "fillers"
  | "questions"
  | "places";

export interface VocabCard {
  id: string;
  arabic: string;
  transliteration: string;
  english: string;
  category: VocabCategory;
  exampleArabic: string;
  exampleTranslit: string;
  exampleEnglish: string;
  phase: PhaseId;
}

export const vocab: VocabCard[] = [
  // Greetings & pleasantries (15)
  { id: "g1", arabic: "مرحبا", transliteration: "marhaba", english: "hello", category: "greetings", phase: 1, exampleArabic: "مرحبا، كيفك؟", exampleTranslit: "marhaba, kifak?", exampleEnglish: "Hello, how are you?" },
  { id: "g2", arabic: "أهلا", transliteration: "ahla", english: "hi / welcome", category: "greetings", phase: 1, exampleArabic: "أهلا فيك", exampleTranslit: "ahla fik", exampleEnglish: "Welcome." },
  { id: "g3", arabic: "كيفك", transliteration: "kifak / kifik", english: "how are you", category: "greetings", phase: 1, exampleArabic: "كيفك اليوم؟", exampleTranslit: "kifak el yom?", exampleEnglish: "How are you today?" },
  { id: "g4", arabic: "منيح", transliteration: "mnih", english: "good / fine", category: "greetings", phase: 1, exampleArabic: "أنا منيح، شكرا", exampleTranslit: "ana mnih, shukran", exampleEnglish: "I'm good, thanks." },
  { id: "g5", arabic: "شو في", transliteration: "shu fi", english: "what's up", category: "greetings", phase: 1, exampleArabic: "شو في ما في؟", exampleTranslit: "shu fi ma fi?", exampleEnglish: "What's new?" },
  { id: "g6", arabic: "تشرفنا", transliteration: "tsharrafna", english: "nice to meet you", category: "greetings", phase: 1, exampleArabic: "تشرفنا فيك", exampleTranslit: "tsharrafna fik", exampleEnglish: "Pleased to meet you." },
  { id: "g7", arabic: "صباح الخير", transliteration: "sabah el kheir", english: "good morning", category: "greetings", phase: 1, exampleArabic: "صباح الخير يا حبيبي", exampleTranslit: "sabah el kheir ya habibi", exampleEnglish: "Good morning, dear." },
  { id: "g8", arabic: "مسا الخير", transliteration: "masa el kheir", english: "good evening", category: "greetings", phase: 1, exampleArabic: "مسا الخير، كيفكن؟", exampleTranslit: "masa el kheir, kifkon?", exampleEnglish: "Good evening, how are you all?" },
  { id: "g9", arabic: "تصبح على خير", transliteration: "tsbah 3a kheir", english: "good night", category: "greetings", phase: 1, exampleArabic: "تصبح على خير، يلا منام", exampleTranslit: "tsbah 3a kheir, yalla mnam", exampleEnglish: "Good night, time to sleep." },
  { id: "g10", arabic: "شكرا", transliteration: "shukran", english: "thank you", category: "greetings", phase: 1, exampleArabic: "شكرا كتير", exampleTranslit: "shukran ktir", exampleEnglish: "Thanks a lot." },
  { id: "g11", arabic: "عفوا", transliteration: "3afwan", english: "you're welcome", category: "greetings", phase: 1, exampleArabic: "عفوا، ولا يهمك", exampleTranslit: "3afwan, wala yhemmak", exampleEnglish: "You're welcome, no worries." },
  { id: "g12", arabic: "معلش", transliteration: "ma3lesh", english: "never mind / it's ok", category: "greetings", phase: 1, exampleArabic: "معلش، بكرا بنشوف", exampleTranslit: "ma3lesh, bukra mnshouf", exampleEnglish: "Never mind, we'll see tomorrow." },
  { id: "g13", arabic: "بخاطرك", transliteration: "bkhatrak", english: "goodbye (with your permission)", category: "greetings", phase: 1, exampleArabic: "بخاطرك، لازم روح", exampleTranslit: "bkhatrak, lazem rouh", exampleEnglish: "Goodbye, I have to go." },
  { id: "g14", arabic: "مع السلامة", transliteration: "ma3 el salameh", english: "goodbye (go in safety)", category: "greetings", phase: 1, exampleArabic: "مع السلامة، نشوفك بكرا", exampleTranslit: "ma3 el salameh, nshoufak bukra", exampleEnglish: "Goodbye, see you tomorrow." },
  { id: "g15", arabic: "حبيبي", transliteration: "habibi / habibti", english: "my dear / love", category: "greetings", phase: 1, exampleArabic: "كيفك حبيبي؟", exampleTranslit: "kifak habibi?", exampleEnglish: "How are you, dear?" },

  // Numbers 1–10 (10)
  { id: "n1", arabic: "واحد", transliteration: "wahad", english: "one", category: "numbers", phase: 1, exampleArabic: "بدّي واحد قهوة", exampleTranslit: "biddi wahad ahwe", exampleEnglish: "I want one coffee." },
  { id: "n2", arabic: "تنين", transliteration: "tnein", english: "two", category: "numbers", phase: 1, exampleArabic: "تنين بخير", exampleTranslit: "tnein b-kheir", exampleEnglish: "Two, please." },
  { id: "n3", arabic: "تلاتة", transliteration: "tlate", english: "three", category: "numbers", phase: 1, exampleArabic: "تلاتة فلافل", exampleTranslit: "tlate falafel", exampleEnglish: "Three falafels." },
  { id: "n4", arabic: "أربعة", transliteration: "arba3a", english: "four", category: "numbers", phase: 1, exampleArabic: "أربعة شاي", exampleTranslit: "arba3a shay", exampleEnglish: "Four teas." },
  { id: "n5", arabic: "خمسة", transliteration: "khamse", english: "five", category: "numbers", phase: 1, exampleArabic: "خمسة دقايق", exampleTranslit: "khamse da2ayi2", exampleEnglish: "Five minutes." },
  { id: "n6", arabic: "ستة", transliteration: "sitte", english: "six", category: "numbers", phase: 1, exampleArabic: "الساعة ستة", exampleTranslit: "el sa3a sitte", exampleEnglish: "It's six o'clock." },
  { id: "n7", arabic: "سبعة", transliteration: "sab3a", english: "seven", category: "numbers", phase: 1, exampleArabic: "سبعة أيام", exampleTranslit: "sab3a iyem", exampleEnglish: "Seven days." },
  { id: "n8", arabic: "تمانة", transliteration: "tmene", english: "eight", category: "numbers", phase: 1, exampleArabic: "تمانة سنين", exampleTranslit: "tmene snin", exampleEnglish: "Eight years." },
  { id: "n9", arabic: "تسعة", transliteration: "tis3a", english: "nine", category: "numbers", phase: 1, exampleArabic: "تسعة ولاد", exampleTranslit: "tis3a wlad", exampleEnglish: "Nine kids." },
  { id: "n10", arabic: "عشرة", transliteration: "3ashra", english: "ten", category: "numbers", phase: 1, exampleArabic: "عشرة دولار", exampleTranslit: "3ashra dollar", exampleEnglish: "Ten dollars." },

  // Food (10)
  { id: "f1", arabic: "حمص", transliteration: "hommos", english: "hummus", category: "food", phase: 1, exampleArabic: "بحب الحمص", exampleTranslit: "bhebb el hommos", exampleEnglish: "I love hummus." },
  { id: "f2", arabic: "فلافل", transliteration: "falafel", english: "falafel", category: "food", phase: 1, exampleArabic: "ساندويش فلافل", exampleTranslit: "sandwish falafel", exampleEnglish: "Falafel sandwich." },
  { id: "f3", arabic: "عيش", transliteration: "3eish", english: "bread", category: "food", phase: 1, exampleArabic: "بدّي عيش", exampleTranslit: "biddi 3eish", exampleEnglish: "I want bread." },
  { id: "f4", arabic: "شاي", transliteration: "shay", english: "tea", category: "food", phase: 1, exampleArabic: "كاسة شاي", exampleTranslit: "kese shay", exampleEnglish: "A cup of tea." },
  { id: "f5", arabic: "أهوي", transliteration: "ahwe", english: "coffee", category: "food", phase: 1, exampleArabic: "أهوي بدون سكر", exampleTranslit: "ahwe bidoun sukkar", exampleEnglish: "Coffee with no sugar." },
  { id: "f6", arabic: "تبولة", transliteration: "tabbouleh", english: "tabbouleh", category: "food", phase: 1, exampleArabic: "تبولة لبنانية", exampleTranslit: "tabbouleh lebnaniyye", exampleEnglish: "Lebanese tabbouleh." },
  { id: "f7", arabic: "لبنة", transliteration: "labneh", english: "strained yogurt", category: "food", phase: 1, exampleArabic: "لبنة وزيت", exampleTranslit: "labneh w zeit", exampleEnglish: "Labneh and oil." },
  { id: "f8", arabic: "مي", transliteration: "may", english: "water", category: "food", phase: 1, exampleArabic: "كاسة مي", exampleTranslit: "kese may", exampleEnglish: "A glass of water." },
  { id: "f9", arabic: "زيتون", transliteration: "zaytoun", english: "olives", category: "food", phase: 1, exampleArabic: "زيتون لبناني", exampleTranslit: "zaytoun lebnani", exampleEnglish: "Lebanese olives." },
  { id: "f10", arabic: "كنافة", transliteration: "knefe", english: "knafeh", category: "food", phase: 1, exampleArabic: "كنافة بالجبنة", exampleTranslit: "knefe bel jebne", exampleEnglish: "Knafeh with cheese." },

  // Verbs (10)
  { id: "v1", arabic: "روح", transliteration: "rouh", english: "go", category: "verbs", phase: 1, exampleArabic: "روح عالبيت", exampleTranslit: "rouh 3al beit", exampleEnglish: "Go home." },
  { id: "v2", arabic: "جي", transliteration: "ji", english: "come", category: "verbs", phase: 1, exampleArabic: "تعا جي لهون", exampleTranslit: "ta3a ji la hon", exampleEnglish: "Come here." },
  { id: "v3", arabic: "حكي", transliteration: "hki", english: "talk / speak", category: "verbs", phase: 1, exampleArabic: "احكي معي", exampleTranslit: "ehki ma3i", exampleEnglish: "Talk to me." },
  { id: "v4", arabic: "كل", transliteration: "kol", english: "eat", category: "verbs", phase: 1, exampleArabic: "كل كل شي", exampleTranslit: "kol kel shi", exampleEnglish: "Eat everything." },
  { id: "v5", arabic: "شرب", transliteration: "shrab", english: "drink", category: "verbs", phase: 1, exampleArabic: "شربت قهوة", exampleTranslit: "shrabet ahwe", exampleEnglish: "I drank coffee." },
  { id: "v6", arabic: "شاف", transliteration: "shef", english: "saw", category: "verbs", phase: 1, exampleArabic: "شفتك مبارح", exampleTranslit: "sheftak mberih", exampleEnglish: "I saw you yesterday." },
  { id: "v7", arabic: "عرف", transliteration: "3eref", english: "know", category: "verbs", phase: 1, exampleArabic: "ما بعرف", exampleTranslit: "ma ba3ref", exampleEnglish: "I don't know." },
  { id: "v8", arabic: "حب", transliteration: "hab", english: "love / like", category: "verbs", phase: 1, exampleArabic: "بحبك", exampleTranslit: "bhebbak", exampleEnglish: "I love you." },
  { id: "v9", arabic: "قدر", transliteration: "2eder", english: "be able / can", category: "verbs", phase: 1, exampleArabic: "ما قدرت إجي", exampleTranslit: "ma 2deret iji", exampleEnglish: "I couldn't come." },
  { id: "v10", arabic: "بدّو", transliteration: "biddo", english: "want (he wants)", category: "verbs", phase: 1, exampleArabic: "بدّي روح", exampleTranslit: "biddi rouh", exampleEnglish: "I want to go." },

  // Fillers & expressions (10)
  { id: "fi1", arabic: "يعني", transliteration: "ya3ni", english: "I mean / like", category: "fillers", phase: 1, exampleArabic: "يعني، ما بعرف", exampleTranslit: "ya3ni, ma ba3ref", exampleEnglish: "I mean, I don't know." },
  { id: "fi2", arabic: "هيك", transliteration: "heik", english: "like this / so", category: "fillers", phase: 1, exampleArabic: "هيك أحسن", exampleTranslit: "heik ahsan", exampleEnglish: "Like this is better." },
  { id: "fi3", arabic: "إنشالله", transliteration: "inshallah", english: "God willing / hopefully", category: "fillers", phase: 1, exampleArabic: "إنشالله بكرا", exampleTranslit: "inshallah bukra", exampleEnglish: "Hopefully tomorrow." },
  { id: "fi4", arabic: "يلا", transliteration: "yalla", english: "come on / let's go", category: "fillers", phase: 1, exampleArabic: "يلا بينا", exampleTranslit: "yalla bina", exampleEnglish: "Let's go." },
  { id: "fi5", arabic: "بدّي", transliteration: "biddi", english: "I want", category: "fillers", phase: 1, exampleArabic: "بدّي مي", exampleTranslit: "biddi may", exampleEnglish: "I want water." },
  { id: "fi6", arabic: "ما بعرف", transliteration: "ma ba3ref", english: "I don't know", category: "fillers", phase: 1, exampleArabic: "ما بعرف، اسأل غيري", exampleTranslit: "ma ba3ref, es2al gheiri", exampleEnglish: "I don't know, ask someone else." },
  { id: "fi7", arabic: "أكيد", transliteration: "akid", english: "for sure", category: "fillers", phase: 1, exampleArabic: "أكيد بجي", exampleTranslit: "akid biji", exampleEnglish: "For sure I'll come." },
  { id: "fi8", arabic: "طب", transliteration: "tab", english: "ok / well", category: "fillers", phase: 1, exampleArabic: "طب، شو رأيك؟", exampleTranslit: "tab, shu ra2yak?", exampleEnglish: "Ok, what do you think?" },
  { id: "fi9", arabic: "خلص", transliteration: "khalas", english: "enough / done", category: "fillers", phase: 1, exampleArabic: "خلص، بسّ", exampleTranslit: "khalas, bass", exampleEnglish: "Enough, that's it." },
  { id: "fi10", arabic: "والله", transliteration: "wallah", english: "I swear / really", category: "fillers", phase: 1, exampleArabic: "والله ما بعرف", exampleTranslit: "wallah ma ba3ref", exampleEnglish: "I really don't know." },

  // Question words (5)
  { id: "q1", arabic: "شو", transliteration: "shu", english: "what", category: "questions", phase: 1, exampleArabic: "شو عم تعمل؟", exampleTranslit: "shu 3am ta3mol?", exampleEnglish: "What are you doing?" },
  { id: "q2", arabic: "وين", transliteration: "wein", english: "where", category: "questions", phase: 1, exampleArabic: "وين رايح؟", exampleTranslit: "wein rayeh?", exampleEnglish: "Where are you going?" },
  { id: "q3", arabic: "كيف", transliteration: "kif", english: "how", category: "questions", phase: 1, exampleArabic: "كيف الشغل؟", exampleTranslit: "kif el shoghol?", exampleEnglish: "How's work?" },
  { id: "q4", arabic: "مين", transliteration: "min", english: "who", category: "questions", phase: 1, exampleArabic: "مين هيدا؟", exampleTranslit: "min hayda?", exampleEnglish: "Who's that?" },
  { id: "q5", arabic: "ليش", transliteration: "leish", english: "why", category: "questions", phase: 1, exampleArabic: "ليش هيك؟", exampleTranslit: "leish heik?", exampleEnglish: "Why like that?" },
];
