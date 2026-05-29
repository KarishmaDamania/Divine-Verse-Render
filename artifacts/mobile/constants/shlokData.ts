export interface VerseSegment {
  id: number;
  sanskrit: string;
  transliteration: string;
  meaningHi: string;
  meaningEn: string;
  image: ReturnType<typeof require>;
  accent: string;
}

export interface IntroData {
  titleDeva: string;
  titleEn: string;
  devanagari: string[];
  transliteration: string[];
  meaningLabel: string;
  meaning: string;
}

export interface ShlokCollection {
  id: string;
  title: string;
  titleEn: string;
  reference: string;
  tagline: string;
  themeColor: string;
  cover: ReturnType<typeof require>;
  intro: IntroData;
  verses: VerseSegment[];
}

export const collections: ShlokCollection[] = [
  {
    id: "bhagavata-111",
    title: "श्रीमद्भागवत १.१.१",
    titleEn: "Bhāgavata Mahāpurāṇa",
    reference: "Śrīmad Bhāgavata 1.1.1",
    tagline: "Meditation on the Supreme Truth",
    themeColor: "#F5C16C",
    cover: require("../assets/images/verse1.png"),
    intro: {
      titleDeva: "श्रीमद्भागवत महापुराण",
      titleEn: "ŚRĪMAD BHĀGAVATA MAHĀPURĀṆA · 1.1.1",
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
      meaningLabel: "MEDITATION ON THE SUPREME TRUTH",
      meaning:
        "We meditate upon the Supreme Absolute Reality — from whom arise the creation, sustenance, and dissolution of the cosmos; who pervades all that exists yet remains transcendent to all that is unreal; who is not inert but intrinsically conscious; not dependent, but wholly self-existent and self-luminous. It is He who, by divine revelation, imparted the Vedic wisdom into the heart of Brahma, the primordial creator — He whose māyā bewilders even the greatest of sages. Just as illusory perceptions arise — water in sunlight, land within water, water upon dry ground — so too this threefold phenomenal creation, woven of the guṇas, appears substantial though dependent on its underlying substratum. Upon that Supreme Truth — eternally resplendent through His own self-revealing effulgence, forever untouched by illusion — we meditate.",
    },
    verses: [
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
    ],
  },
  {
    id: "narayana-kavacha",
    title: "नारायण कवच",
    titleEn: "Shri Nārāyaṇa Kavacha",
    reference: "Śrīmad Bhāgavata 6.8",
    tagline: "The Divine Armor of Lord Nārāyaṇa",
    themeColor: "#7FB3FF",
    cover: require("../assets/images/kavacha1.png"),
    intro: {
      titleDeva: "नारायण कवच",
      titleEn: "ŚRĪ NĀRĀYAṆA KAVACHA · BHĀGAVATA 6.8",
      devanagari: [
        "यया गुप्तः सहस्त्राक्षः",
        "सवाहान् रिपुसैनिकान्।",
        "क्रीडन्निव विनिर्जित्य",
        "त्रिलोक्या बुभुजे श्रियम्॥१॥",
        "भगवंस्तन्ममाख्याहि",
        "वर्म नारायणात्मकम्।",
        "यथाऽऽततायिनः शत्रून्",
        "येन गुप्तोऽजयन्मृधे॥२॥",
      ],
      transliteration: [
        "yayā guptaḥ sahasrākṣaḥ",
        "savāhān ripusainikān ।",
        "krīḍanniva vinirjitya",
        "trilokyā bubhuje śriyam ॥1॥",
        "bhagavaṃs tan mamākhyāhi",
        "varma nārāyaṇātmakam ।",
        "yathā''tatāyinaḥ śatrūn",
        "yena gupto'jayan mṛdhe ॥2॥",
      ],
      meaningLabel: "THE QUESTION OF KING PARĪKṢIT",
      meaning:
        "King Parīkṣit said: “O revered sage! Please explain to me that divine armor of Lord Nārāyaṇa by whose protection Indra, the thousand-eyed king of heaven, effortlessly conquered the armies of his enemies along with their mighty vehicles, as though in mere sport, and regained the prosperity and sovereignty of the three worlds. Kindly also describe how, being protected by that sacred armor, he achieved victory over the attacking enemies upon the battlefield.”",
    },
    verses: [
      {
        id: 1,
        sanskrit: "यया गुप्तः",
        transliteration: "yayā guptaḥ",
        meaningHi: "जिस नारायणकवच से सुरक्षित होकर।",
        meaningEn: "Protected by that divine armor of Lord Nārāyaṇa.",
        image: require("../assets/images/kavacha1.png"),
        accent: "#F5C16C",
      },
      {
        id: 2,
        sanskrit: "सहस्त्राक्षः",
        transliteration: "sahasrākṣaḥ",
        meaningHi: "सहस्र नेत्रों वाले देवराज इन्द्र।",
        meaningEn: "Indra, the thousand-eyed king of the heavens.",
        image: require("../assets/images/kavacha2.png"),
        accent: "#7FB3FF",
      },
      {
        id: 3,
        sanskrit: "सवाहान् रिपुसैनिकान्",
        transliteration: "savāhān ripusainikān",
        meaningHi: "वाहनों सहित शत्रु-सेनाओं को।",
        meaningEn: "The enemy armies along with their mighty vehicles.",
        image: require("../assets/images/kavacha3.png"),
        accent: "#E76F6F",
      },
      {
        id: 4,
        sanskrit: "क्रीडन्निव विनिर्जित्य",
        transliteration: "krīḍanniva vinirjitya",
        meaningHi: "खेल की भाँति पूर्ण रूप से जीतकर।",
        meaningEn: "Conquering them effortlessly, as though in mere sport.",
        image: require("../assets/images/kavacha4.png"),
        accent: "#C9A6F0",
      },
      {
        id: 5,
        sanskrit: "त्रिलोक्या बुभुजे श्रियम्",
        transliteration: "trilokyā bubhuje śriyam",
        meaningHi: "तीनों लोकों की लक्ष्मी और सम्पत्ति का भोग किया।",
        meaningEn:
          "And enjoyed the prosperity and glory of the three worlds.",
        image: require("../assets/images/kavacha5.png"),
        accent: "#FFD37A",
      },
    ],
  },
];

export function getCollection(id: string): ShlokCollection | undefined {
  return collections.find((c) => c.id === id);
}
