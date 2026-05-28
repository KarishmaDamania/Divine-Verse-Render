export interface VerseSegment {
  id: number;
  sanskrit: string;
  transliteration: string;
  meaningHi: string;
  meaningEn: string;
  image: ReturnType<typeof require>;
  accent: string;
}

export const fullShlok = {
  devanagari: [
    "जन्माद्यस्य यतोऽन्वयादितरत-",
    "श्चार्थेष्वभिज्ञ: स्वराट्",
    "तेने ब्रह्म हृदा य आदिकवये",
    "मुह्यन्ति यत्सूरय:।",
    "तेजोवारिमृदां यथा विनिमयो",
    "यत्र त्रिसर्गोऽमृषा",
    "धाम्ना स्वेन सदा निरस्तकुहकं",
    "सत्यं परं धीमहि॥",
  ],
  transliteration: [
    "janmādyasya yato'nvayāditarataś-",
    "cārtheṣvabhijñaḥ svarāṭ",
    "tene brahma hṛdā ya ādikavaye",
    "muhyanti yatsūrayaḥ ।",
    "tejovārimṛdāṃ yathā vinimayo",
    "yatra trisargo'mṛṣā",
    "dhāmnā svena sadā nirastakuhakaṃ",
    "satyaṃ paraṃ dhīmahi ॥",
  ],
  reference: "Śrīmad Bhāgavata Mahāpurāṇa 1.1.1",
  englishMeaning:
    "We meditate upon the Supreme Absolute Reality — from whom arise the creation, sustenance, and dissolution of the cosmos; who pervades all that exists yet remains transcendent to all that is unreal; who is not inert but intrinsically conscious; not dependent, but wholly self-existent and self-luminous. It is He who, by divine revelation, imparted the Vedic wisdom into the heart of Brahma, the primordial creator — He whose māyā bewilders even the greatest of sages. Just as illusory perceptions arise — water in sunlight, land within water, water upon dry ground — so too this threefold phenomenal creation, woven of the guṇas, appears substantial though dependent on its underlying substratum. Upon that Supreme Truth — eternally resplendent through His own self-revealing effulgence, forever untouched by illusion — we meditate.",
};

export const verses: VerseSegment[] = [
  {
    id: 1,
    sanskrit: "जन्माद्यस्य यतः",
    transliteration: "janmādyasya yataḥ",
    meaningHi: "जिससे सृष्टि, स्थिति और प्रलय होते हैं।",
    meaningEn:
      "From whom arise the creation, sustenance, and dissolution of the universe.",
    image: require("../assets/images/verse1.png"),
    accent: "#F5C16C",
  },
  {
    id: 2,
    sanskrit: "अन्वयादितरतश्चार्थेष्वभिज्ञः स्वराट्",
    transliteration: "anvayāditarataścārtheṣvabhijñaḥ svarāṭ",
    meaningHi: "भगवान् सबमें व्याप्त हैं, सर्वज्ञ और स्वतन्त्र हैं।",
    meaningEn:
      "He pervades all existence, is fully omniscient, and is wholly self-existent.",
    image: require("../assets/images/verse2.png"),
    accent: "#7FB3FF",
  },
  {
    id: 3,
    sanskrit: "तेने ब्रह्म हृदा य आदिकवये",
    transliteration: "tene brahma hṛdā ya ādikavaye",
    meaningHi: "भगवान् ने ब्रह्माजी के हृदय में वेदज्ञान प्रकट किया।",
    meaningEn:
      "He revealed the Vedic wisdom directly into the heart of Brahma, the first seer.",
    image: require("../assets/images/verse3.png"),
    accent: "#F5A8C4",
  },
  {
    id: 4,
    sanskrit: "मुह्यन्ति यत्सूरयः",
    transliteration: "muhyanti yatsūrayaḥ",
    meaningHi: "बड़े-बड़े विद्वान भी जिनकी माया से मोहित हो जाते हैं।",
    meaningEn:
      "By whose māyā even the greatest of sages and the wisest seers are bewildered.",
    image: require("../assets/images/verse4.png"),
    accent: "#C9A6F0",
  },
  {
    id: 5,
    sanskrit: "तेजोवारिमृदां यथा विनिमयः",
    transliteration: "tejovārimṛdāṃ yathā vinimayaḥ",
    meaningHi:
      "जैसे जल में भूमि का और भूमि में जल का भ्रम होता है, वैसे ही माया है।",
    meaningEn:
      "Like the illusory perception of water in sunlight or land within water — so too is the play of māyā.",
    image: require("../assets/images/verse5.png"),
    accent: "#F0B070",
  },
  {
    id: 6,
    sanskrit: "यत्र त्रिसर्गोऽमृषा",
    transliteration: "yatra trisargo'mṛṣā",
    meaningHi:
      "त्रिगुणमयी सृष्टि मिथ्या होते हुए भी सत्य जैसी प्रतीत होती है।",
    meaningEn:
      "Where the threefold creation, woven of the guṇas, appears real though ultimately illusory.",
    image: require("../assets/images/verse6.png"),
    accent: "#E76F6F",
  },
  {
    id: 7,
    sanskrit: "धाम्ना स्वेन सदा निरस्तकुहकम्",
    transliteration: "dhāmnā svena sadā nirastakuhakam",
    meaningHi: "भगवान् अपनी दिव्य ज्योति से माया को सदा नष्ट करते हैं।",
    meaningEn:
      "Who, by His own self-luminous effulgence, forever dispels all illusion.",
    image: require("../assets/images/verse7.png"),
    accent: "#FFD37A",
  },
  {
    id: 8,
    sanskrit: "सत्यं परं धीमहि",
    transliteration: "satyaṃ paraṃ dhīmahi",
    meaningHi: "हम उस परम सत्य का ध्यान करते हैं।",
    meaningEn: "Upon that Supreme Truth — we meditate.",
    image: require("../assets/images/verse8.png"),
    accent: "#FFE7A8",
  },
];
