// Sseuk (쓱) — 18 Language Profiles × 3 Learner Levels (54 Tailored Drills)
(function (global) {
  'use strict';

  const LEVEL_META = [
    { id: 'beginner', label: 'Beginner' },
    { id: 'intermediate', label: 'Intermediate' },
    { id: 'advanced', label: 'Advanced' }
  ];

  const LANGUAGES = [
    {
      id: 'ko',
      english: 'Korean',
      native: '한국어',
      bcp47: 'ko-KR',
      status: 'active',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Hangul Syllable Builder',
          featureShort: 'Assemble consonants + vowels into blocks (ㅎ + ㅏ → 하) and master batchim finals.',
          drill: {
            kind: 'compose',
            title: 'Hangul Syllable Builder',
            prompt: 'Build the syllable "ha"',
            leftLabel: 'Initial',
            rightLabel: 'Vowel',
            leftOptions: ['ㄱ', 'ㅎ', 'ㅁ'],
            rightOptions: ['ㅏ', 'ㅓ', 'ㅗ'],
            targetLeft: 'ㅎ',
            targetRight: 'ㅏ',
            result: '하',
            reading: 'ha',
            explain: 'Initial ㅎ (h) + vowel ㅏ (a) combine into the block 하.',
            speakText: '하'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Speech-Level & Particle Shift',
          featureShort: 'Pick natural polite vs casual endings (-아/어요 vs 반말) and topic/subject particles.',
          drill: {
            kind: 'pick',
            title: 'Speech-Level Shift',
            prompt: '"I\'m going home" — speaking casually to a close friend',
            options: [
              { label: '집에 가', sub: '반말 (casual)' },
              { label: '집에 가요', sub: '해요체 (polite)' },
              { label: '집에 갑니다', sub: '합쇼체 (formal)' }
            ],
            answer: '집에 가',
            explain: 'With close friends use 반말 (집에 가); with strangers or coworkers add -요 (집에 가요).',
            speakText: '집에 가'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Nuance & Idiom Duel',
          featureShort: 'Spot natural Korean idioms, K-drama reactions, and subtle emotional nuance.',
          drill: {
            kind: 'pick',
            title: 'Nuance & Idiom Duel',
            prompt: 'Which expression means "good at reading the room / socially perceptive"?',
            options: [
              { label: '눈치가 빠르다', sub: 'quick-witted' },
              { label: '눈이 크다', sub: 'big eyes' },
              { label: '눈을 감다', sub: 'close eyes' }
            ],
            answer: '눈치가 빠르다',
            explain: '눈치 (nunchi) is social awareness — 눈치가 빠르다 means reading the room effortlessly.',
            speakText: '눈치가 빠르다'
          }
        }
      }
    },
    {
      id: 'es',
      english: 'Spanish',
      native: 'Español',
      bcp47: 'es-ES',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Gender & Article Snap',
          featureShort: 'Lock in el / la noun gender and tricky exceptions in one tap.',
          drill: {
            kind: 'pick',
            title: 'Gender & Article Snap',
            prompt: '___ problema (the problem)',
            options: [
              { label: 'el', sub: 'masculine' },
              { label: 'la', sub: 'feminine' },
              { label: 'las', sub: 'fem. plural' }
            ],
            answer: 'el',
            explain: 'Nouns ending in -ma from Greek (el problema, el tema, el sistema) are masculine.',
            speakText: 'el problema'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Ser vs Estar in Context',
          featureShort: 'Choose between permanent identity/events (ser) and temporary states/locations (estar).',
          drill: {
            kind: 'pick',
            title: 'Ser vs Estar',
            prompt: 'La fiesta ___ en mi casa (The party is at my house)',
            options: [
              { label: 'es', sub: 'ser (event location)' },
              { label: 'está', sub: 'estar (physical place)' },
              { label: 'son', sub: 'plural ser' }
            ],
            answer: 'es',
            explain: 'Physical objects use estar, but events (la fiesta, el concierto) always take ser for where they take place!',
            speakText: 'La fiesta es en mi casa'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Subjunctive Trigger Check',
          featureShort: 'Master doubt, emotion, and hypothetical triggers that flip indicative into subjunctive.',
          drill: {
            kind: 'pick',
            title: 'Subjunctive Trigger',
            prompt: 'No creo que ___ tiempo hoy (I don\'t think I have time today)',
            options: [
              { label: 'tenga', sub: 'subjunctive' },
              { label: 'tengo', sub: 'indicative' },
              { label: 'tuve', sub: 'preterite' }
            ],
            answer: 'tenga',
            explain: 'Negated belief ("No creo que...") triggers the present subjunctive: tenga.',
            speakText: 'No creo que tenga tiempo hoy'
          }
        }
      }
    },
    {
      id: 'ja',
      english: 'Japanese',
      native: '日本語',
      bcp47: 'ja-JP',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Dakuten Kana Builder',
          featureShort: 'Combine base kana + dakuten (゛) / handakuten (゜) marks to unlock voiced sounds.',
          drill: {
            kind: 'compose',
            title: 'Dakuten Kana Builder',
            prompt: 'Turn "ka" (か) into "ga"',
            leftLabel: 'Kana',
            rightLabel: 'Mark',
            leftOptions: ['か', 'さ', 'た'],
            rightOptions: ['゛', '゜'],
            targetLeft: 'か',
            targetRight: '゛',
            result: 'が',
            reading: 'ga',
            explain: 'Adding dakuten (゛) voices K → G: か (ka) becomes が (ga).',
            speakText: 'が'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Particle Slot (で / に / は)',
          featureShort: 'Lock in action location (で), destination/existence (に), and topic (は) in real sentences.',
          drill: {
            kind: 'pick',
            title: 'Particle Slot',
            prompt: '図書館 ___ 勉強します (I study at the library)',
            options: [
              { label: 'で', sub: 'action location' },
              { label: 'に', sub: 'existence / target' },
              { label: 'を', sub: 'direct object' }
            ],
            answer: 'で',
            explain: 'Use で to mark where an action happens (studying at the library); use に for existence (いる/ある).',
            speakText: '図書館で勉強します'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Keigo Politeness Shift',
          featureShort: 'Distinguish sonkeigo (honorific) from kenjougo (humble) and casual speech.',
          drill: {
            kind: 'pick',
            title: 'Keigo Politeness Shift',
            prompt: '"The CEO went home" — speaking respectfully about the CEO',
            options: [
              { label: 'お帰りになりました', sub: 'sonkeigo (honorific)' },
              { label: '帰った', sub: 'casual plain' },
              { label: '帰ります', sub: 'standard polite' }
            ],
            answer: 'お帰りになりました',
            explain: 'お + verb-stem + になる elevates the subject\'s action respectfully in business Japanese.',
            speakText: 'お帰りになりました'
          }
        }
      }
    },
    {
      id: 'zh-Hans',
      english: 'Chinese (Simplified)',
      native: '简体中文',
      bcp47: 'zh-CN',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: '4-Tone Contour Picker',
          featureShort: 'Train tone contours (ā á ǎ à) before bad pitch habits stick.',
          drill: {
            kind: 'pick',
            title: '4-Tone Contour',
            prompt: '马 (horse) — pick the matching tone',
            options: [
              { label: '1st ¯', sub: 'mā (high)' },
              { label: '2nd ˊ', sub: 'má (rising)' },
              { label: '3rd ˇ', sub: 'mǎ (dipping)' },
              { label: '4th ˋ', sub: 'mà (falling)' }
            ],
            answer: '3rd ˇ',
            explain: '马 (mǎ, horse) uses the 3rd dipping tone; 妈 (mā, mother) is 1st tone!',
            speakText: '马'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Measure Word (量词) Slot',
          featureShort: 'Pair nouns with natural classifiers (本, 张, 条, 杯) instead of overusing 个.',
          drill: {
            kind: 'pick',
            title: 'Measure Word Slot',
            prompt: '一 ___ 书 (one book)',
            options: [
              { label: '本 běn', sub: 'bound volumes' },
              { label: '张 zhāng', sub: 'flat sheets' },
              { label: '条 tiáo', sub: 'long thin things' }
            ],
            answer: '本 běn',
            explain: 'Bound items like books, notebooks, and magazines use 本 (běn).',
            speakText: '一本书'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Chengyu (成语) Nuance',
          featureShort: 'Decode 4-character classical idioms used daily in news and conversation.',
          drill: {
            kind: 'pick',
            title: 'Chengyu Nuance',
            prompt: '画蛇添足 (literally "draw legs on a snake") means:',
            options: [
              { label: 'Overdoing & ruining it', sub: 'unnecessary extra' },
              { label: 'Moving very fast', sub: 'speed' },
              { label: 'Working as a team', sub: 'teamwork' }
            ],
            answer: 'Overdoing & ruining it',
            explain: 'Adding feet to a finished snake drawing ruins it — over-complicating something already complete.',
            speakText: '画蛇添足'
          }
        }
      }
    },
    {
      id: 'zh-Hant',
      english: 'Chinese (Traditional)',
      native: '繁體中文',
      bcp47: 'zh-TW',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Tone Contour & Radical Lens',
          featureShort: 'Master 4-tone contours and spot traditional meaning radicals clearly.',
          drill: {
            kind: 'pick',
            title: '4-Tone Contour',
            prompt: '馬 (horse) — pick the matching tone',
            options: [
              { label: '1st ¯', sub: 'mā (high)' },
              { label: '2nd ˊ', sub: 'má (rising)' },
              { label: '3rd ˇ', sub: 'mǎ (dipping)' },
              { label: '4th ˋ', sub: 'mà (falling)' }
            ],
            answer: '3rd ˇ',
            explain: 'Traditional 馬 keeps all four legs & mane strokes — 3rd dipping tone (mǎ).',
            speakText: '馬'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Measure Word (量詞) Slot',
          featureShort: 'Match everyday objects with natural traditional classifiers (杯, 本, 隻, 位).',
          drill: {
            kind: 'pick',
            title: 'Measure Word Slot',
            prompt: '一 ___ 咖啡 (one cup of coffee)',
            options: [
              { label: '杯 bēi', sub: 'cups / drinks' },
              { label: '張 zhāng', sub: 'tables / paper' },
              { label: '條 tiáo', sub: 'roads / fish' }
            ],
            answer: '杯 bēi',
            explain: 'Drinks in cups or glasses use 杯 (bēi): 一杯咖啡, 一杯茶.',
            speakText: '一杯咖啡'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Chengyu (成語) in Context',
          featureShort: 'Recognize literary 4-character idioms in news, essays, and formal speech.',
          drill: {
            kind: 'pick',
            title: 'Chengyu in Context',
            prompt: '半途而廢 means:',
            options: [
              { label: 'Giving up halfway', sub: 'stop mid-path' },
              { label: 'Arriving right on time', sub: 'punctual' },
              { label: 'Learning effortlessly', sub: 'easy mastery' }
            ],
            answer: 'Giving up halfway',
            explain: '半途 (halfway) + 而廢 (abandon) = quitting before finishing.',
            speakText: '半途而廢'
          }
        }
      }
    },
    {
      id: 'fr',
      english: 'French',
      native: 'Français',
      bcp47: 'fr-FR',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Elision & Silent-Letter Snap',
          featureShort: 'Practice le / la / l\' elision and spot silent endings before speaking.',
          drill: {
            kind: 'pick',
            title: 'Elision & Article',
            prompt: '___ eau (the water)',
            options: [
              { label: 'le', sub: 'masc.' },
              { label: 'la', sub: 'fem.' },
              { label: "l'", sub: 'elided' }
            ],
            answer: "l'",
            explain: 'Before a vowel or mute h, le and la contract to l\' (l\'eau, l\'hôtel).',
            speakText: "l'eau"
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Être vs Avoir Auxiliary',
          featureShort: 'Pick the right passé composé helper for motion/reflexive verbs vs action verbs.',
          drill: {
            kind: 'pick',
            title: 'Passé Composé Helper',
            prompt: 'Je ___ allé au cinéma (I went to the cinema)',
            options: [
              { label: 'suis', sub: 'être (motion)' },
              { label: 'ai', sub: 'avoir' },
              { label: 'fais', sub: 'faire' }
            ],
            answer: 'suis',
            explain: 'aller is a Dr. & Mrs. Vandertramp motion verb, so it takes être: je suis allé.',
            speakText: 'Je suis allé au cinéma'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Spoken Reduction vs Textbook',
          featureShort: 'Decode fast Paris street contractions (Chuis, Y a, T\'as) into standard French.',
          drill: {
            kind: 'pick',
            title: 'Spoken French Decode',
            prompt: 'Casual spoken "Chuis crevé" means:',
            options: [
              { label: "I'm exhausted", sub: 'Je suis épuisé' },
              { label: "I'm starving", sub: 'J\'ai faim' },
              { label: "I'm late", sub: 'En retard' }
            ],
            answer: "I'm exhausted",
            explain: '"Je suis" compresses to "Chuis" in fast speech, and "crevé" = super tired!',
            speakText: 'Je suis crevé'
          }
        }
      }
    },
    {
      id: 'de',
      english: 'German',
      native: 'Deutsch',
      bcp47: 'de-DE',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Compound & Gender Builder',
          featureShort: 'Break long German compounds into roots and lock in der / die / das.',
          drill: {
            kind: 'compose',
            title: 'Compound Builder',
            prompt: 'Combine two roots to build "hospital"',
            leftLabel: 'Root 1',
            rightLabel: 'Root 2',
            leftOptions: ['Kranken', 'Wasser', 'Schul'],
            rightOptions: ['Haus', 'Buch', 'Bahn'],
            targetLeft: 'Kranken',
            targetRight: 'Haus',
            result: 'Krankenhaus',
            reading: 'das Krankenhaus (sick + house)',
            explain: 'German compounds take the gender of the final word: das Haus → das Krankenhaus.',
            speakText: 'Krankenhaus'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Dative / Accusative Case Slot',
          featureShort: 'Lock in prepositions like mit, nach, für, and durch with the right article ending.',
          drill: {
            kind: 'pick',
            title: 'Case Slot',
            prompt: 'Ich fahre mit ___ Zug (I go by train — der Zug)',
            options: [
              { label: 'dem', sub: 'dative (mit)' },
              { label: 'den', sub: 'accusative' },
              { label: 'der', sub: 'nominative' }
            ],
            answer: 'dem',
            explain: 'Preposition "mit" always triggers dative: masculine der Zug → mit dem Zug.',
            speakText: 'Ich fahre mit dem Zug'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Modal Particle Nuance',
          featureShort: 'Use flavor particles (mal, doch, halt, eben) to sound natural instead of robotic.',
          drill: {
            kind: 'pick',
            title: 'Modal Particle',
            prompt: 'Komm ___ kurz her! (Come here for a sec — friendly & casual)',
            options: [
              { label: 'mal', sub: 'softens command' },
              { label: 'obwohl', sub: 'although' },
              { label: 'weil', sub: 'because' }
            ],
            answer: 'mal',
            explain: '"mal" softens requests so "Komm mal her!" feels warm rather than abrupt.',
            speakText: 'Komm mal kurz her!'
          }
        }
      }
    },
    {
      id: 'it',
      english: 'Italian',
      native: 'Italiano',
      bcp47: 'it-IT',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Article Snap (il / lo / la)',
          featureShort: 'Drill il / lo / la / l\' rules and hear crisp double consonants.',
          drill: {
            kind: 'pick',
            title: 'Italian Article Snap',
            prompt: '___ studente (the student)',
            options: [
              { label: 'il', sub: 'standard masc.' },
              { label: 'lo', sub: 's+cons / z' },
              { label: 'la', sub: 'feminine' }
            ],
            answer: 'lo',
            explain: 'Masculine nouns starting with s + consonant (studente, sport) or z take "lo".',
            speakText: 'lo studente'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Preposizione Articolata Builder',
          featureShort: 'Fuse prepositions + articles (in + il → nel, di + la → della) automatically.',
          drill: {
            kind: 'compose',
            title: 'Preposition Fusion',
            prompt: 'Build "in the" (masculine singular)',
            leftLabel: 'Prep',
            rightLabel: 'Article',
            leftOptions: ['in', 'di', 'su'],
            rightOptions: ['il', 'la', 'lo'],
            targetLeft: 'in',
            targetRight: 'il',
            result: 'nel',
            reading: 'nel (in + il)',
            explain: 'in + il always fuses into nel (e.g. nel centro = in the center).',
            speakText: 'nel centro'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Pronominal Verb Nuance',
          featureShort: 'Master everyday idiomatic verbs like farcela, andarsene, and prendersela.',
          drill: {
            kind: 'pick',
            title: 'Pronominal Verb',
            prompt: 'Which means "I can\'t take it anymore / I can\'t make it"?',
            options: [
              { label: 'Non ce la faccio più!', sub: 'farcela' },
              { label: 'Non lo faccio', sub: 'I\'m not doing it' },
              { label: 'Vado via', sub: 'I\'m leaving' }
            ],
            answer: 'Non ce la faccio più!',
            explain: 'farcela (fare + ci + la) means to succeed or cope — heard constantly in daily Italian.',
            speakText: 'Non ce la faccio più!'
          }
        }
      }
    },
    {
      id: 'pt',
      english: 'Portuguese',
      native: 'Português',
      bcp47: 'pt-BR',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Contraction Builder',
          featureShort: 'Snap de + o → do and em + a → na automatically.',
          drill: {
            kind: 'compose',
            title: 'Contraction Builder',
            prompt: 'Build "in the" (feminine singular)',
            leftLabel: 'Prep',
            rightLabel: 'Article',
            leftOptions: ['em', 'de', 'por'],
            rightOptions: ['o', 'a', 'os'],
            targetLeft: 'em',
            targetRight: 'a',
            result: 'na',
            reading: 'na (em + a)',
            explain: 'In Portuguese, em + a always fuses into na (and em + o fuses into no).',
            speakText: 'na praia'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Por vs Para in Context',
          featureShort: 'Separate cause/exchange/thanks (por) from destination/purpose (para).',
          drill: {
            kind: 'pick',
            title: 'Por vs Para',
            prompt: 'Obrigado ___ tudo! (Thanks for everything!)',
            options: [
              { label: 'por', sub: 'reason / exchange' },
              { label: 'para', sub: 'destination / goal' },
              { label: 'de', sub: 'of / from' }
            ],
            answer: 'por',
            explain: 'Gratitude and exchange always use "por" (obrigado por, obrigado pela ajuda).',
            speakText: 'Obrigado por tudo!'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Personal Infinitive Nuance',
          featureShort: 'Conjugate infinitives by subject (sairmos, fazerem) — unique to Portuguese!',
          drill: {
            kind: 'pick',
            title: 'Personal Infinitive',
            prompt: 'Para nós ___ cedo (For us to leave early)',
            options: [
              { label: 'sairmos', sub: 'nós personal inf.' },
              { label: 'sair', sub: 'impersonal' },
              { label: 'saímos', sub: 'past tense' }
            ],
            answer: 'sairmos',
            explain: 'After "para nós", Portuguese adds -mos to the infinitive: sairmos.',
            speakText: 'Para nós sairmos cedo'
          }
        }
      }
    },
    {
      id: 'en',
      english: 'English',
      native: 'English',
      bcp47: 'en-US',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Silent-Spelling Sound Match',
          featureShort: 'Decode tricky silent-letter spellings (though / through / tough) by sound.',
          drill: {
            kind: 'pick',
            title: 'Silent-Spelling Match',
            prompt: 'Which word rhymes with "go"?',
            options: [
              { label: 'though', sub: '/ðoʊ/' },
              { label: 'through', sub: '/θruː/' },
              { label: 'tough', sub: '/tʌf/' }
            ],
            answer: 'though',
            explain: 'Same "-ough" spelling, totally different sounds: though = "oh", through = "oo", tough = "uff".',
            speakText: 'though'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Phrasal Verb Particle Slot',
          featureShort: 'Test real particle meanings (put off / put up / give in) in context.',
          drill: {
            kind: 'pick',
            title: 'Phrasal Verb Slot',
            prompt: '"Postpone the meeting" → put ___ the meeting',
            options: [
              { label: 'off', sub: 'delay / postpone' },
              { label: 'out', sub: 'extinguish' },
              { label: 'on', sub: 'wear / host' }
            ],
            answer: 'off',
            explain: '"Put off" means postpone; "call off" means cancel.',
            speakText: 'put off the meeting'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Natural Collocation Check',
          featureShort: 'Replace literal translations with native-sounding verb-noun pairings.',
          drill: {
            kind: 'pick',
            title: 'Natural Collocation',
            prompt: 'Which sounds completely natural to a native speaker?',
            options: [
              { label: 'make a decision', sub: 'natural collocation' },
              { label: 'do a decision', sub: 'unnatural' },
              { label: 'build a decision', sub: 'unnatural' }
            ],
            answer: 'make a decision',
            explain: 'English pairs "make" with decision, mistake, and progress — not "do".',
            speakText: 'make a decision'
          }
        }
      }
    },
    {
      id: 'ar',
      english: 'Arabic',
      native: 'العربية',
      bcp47: 'ar-SA',
      rtl: true,
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Harakat & Word Reading',
          featureShort: 'Read vocalized words with short-vowel harakat before fading them away.',
          drill: {
            kind: 'pick',
            title: 'Harakat Reading',
            prompt: 'كِتَاب (kitāb) means:',
            options: [
              { label: 'book', sub: 'كِتَاب' },
              { label: 'house', sub: 'بَيْت' },
              { label: 'water', sub: 'مَاء' }
            ],
            answer: 'book',
            explain: 'كِتَاب (kitāb) = book; notice the kasra (ِ) under ك for the "i" sound.',
            speakText: 'كتاب'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: '3-Letter Root Explorer (جذر)',
          featureShort: 'Connect whole families of words back to their 3-consonant root.',
          drill: {
            kind: 'pick',
            title: '3-Letter Root Explorer',
            prompt: 'Root ك - ت - ب (writing) → which word means "library"?',
            options: [
              { label: 'مَكْتَبَة', sub: 'maktaba' },
              { label: 'بَيْت', sub: 'bayt' },
              { label: 'شَمْس', sub: 'shams' }
            ],
            answer: 'مَكْتَبَة',
            explain: 'كِتَاب (book), مَكْتَب (desk), and مَكْتَبَة (library) all grow from root ك-ت-ب.',
            speakText: 'مكتبة'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'MSA vs Spoken Dialect Bridge',
          featureShort: 'Bridge formal news Arabic (Fusha) to everyday Levantine / Egyptian speech.',
          drill: {
            kind: 'pick',
            title: 'MSA → Spoken Bridge',
            prompt: 'Formal ماذا تريد؟ ("What do you want?") in everyday Levantine speech:',
            options: [
              { label: 'شو بدك؟', sub: 'shū biddak' },
              { label: 'كيف حالك؟', sub: 'how are you' },
              { label: 'أين البيت؟', sub: 'where is house' }
            ],
            answer: 'شو بدك؟',
            explain: 'In Levantine Arabic, ماذا becomes شو (shū) and تريد becomes بدك (biddak).',
            speakText: 'شو بدك'
          }
        }
      }
    },
    {
      id: 'hi',
      english: 'Hindi',
      native: 'हिन्दी',
      bcp47: 'hi-IN',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Devanagari Matra Builder',
          featureShort: 'Attach vowel signs (matras) onto base consonants (क + ा → का).',
          drill: {
            kind: 'compose',
            title: 'Devanagari Matra Builder',
            prompt: 'Build the syllable "kā"',
            leftLabel: 'Consonant',
            rightLabel: 'Matra',
            leftOptions: ['क', 'म', 'न'],
            rightOptions: ['ा', 'ि', 'ु'],
            targetLeft: 'क',
            targetRight: 'ा',
            result: 'का',
            reading: 'kā',
            explain: 'Base consonant क (ka) + long-a matra ा forms का (kā).',
            speakText: 'का'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Ergative ने (ne) Slot',
          featureShort: 'Know when transitive past-tense verbs require ने and agree with the object.',
          drill: {
            kind: 'pick',
            title: 'Ergative ने Slot',
            prompt: 'राम ___ किताब पढ़ी (Ram read a book)',
            options: [
              { label: 'ने', sub: 'past transitive' },
              { label: 'को', sub: 'to / object' },
              { label: 'से', sub: 'from / with' }
            ],
            answer: 'ने',
            explain: 'पढ़ी (read) is transitive past, so subject राम takes ने and the verb agrees with feminine किताब!',
            speakText: 'राम ने किताब पढ़ी'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Compound-Verb Nuance',
          featureShort: 'Feel the difference between simple verbs and vector-verb compounds (खा लिया).',
          drill: {
            kind: 'pick',
            title: 'Compound-Verb Nuance',
            prompt: '"Ate it all up / finished eating" (completion nuance):',
            options: [
              { label: 'खा लिया', sub: 'vector लेना (complete)' },
              { label: 'खाया', sub: 'plain past' },
              { label: 'खा रहा', sub: 'progressive' }
            ],
            answer: 'खा लिया',
            explain: 'Adding लिया (from लेना) adds finality & self-benefit — very natural in spoken Hindi.',
            speakText: 'खा लिया'
          }
        }
      }
    },
    {
      id: 'ru',
      english: 'Russian',
      native: 'Русский',
      bcp47: 'ru-RU',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Cyrillic False-Friend Check',
          featureShort: 'Flag look-alike Cyrillic letters (Р, В, Н, С) before you misread them.',
          drill: {
            kind: 'pick',
            title: 'Cyrillic False-Friend',
            prompt: 'What sound does Р make in ресторан?',
            options: [
              { label: 'R (rolled)', sub: 'restoran' },
              { label: 'P (English P)', sub: 'trap!' },
              { label: 'B (English B)', sub: 'nope' }
            ],
            answer: 'R (rolled)',
            explain: 'Cyrillic Р looks like Latin P, but it is always the rolled R sound (ресторан = restaurant).',
            speakText: 'ресторан'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Prepositional Case Slot',
          featureShort: 'Switch city & place endings cleanly after в / на (Москва → в Москве).',
          drill: {
            kind: 'pick',
            title: 'Prepositional Case',
            prompt: 'Я живу в ___ (I live in Moscow — Москва)',
            options: [
              { label: 'Москве', sub: 'prepositional -е' },
              { label: 'Москва', sub: 'nominative' },
              { label: 'Москву', sub: 'accusative' }
            ],
            answer: 'Москве',
            explain: 'Static location ("in Moscow") takes prepositional case: -а becomes -е (в Москве).',
            speakText: 'Я живу в Москве'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Word-Stress Minimal Pair',
          featureShort: 'Spot shifted stress that changes both vowel reduction and word meaning.',
          drill: {
            kind: 'pick',
            title: 'Word-Stress Pair',
            prompt: 'Which stress means "castle" (rather than "lock")?',
            options: [
              { label: 'за́мок', sub: 'stress 1st (castle)' },
              { label: 'замо́к', sub: 'stress 2nd (lock)' }
            ],
            answer: 'за́мок',
            explain: 'Same spelling, different stress: за́мок = castle, замо́к = lock.',
            speakText: 'замок'
          }
        }
      }
    },
    {
      id: 'vi',
      english: 'Vietnamese',
      native: 'Tiếng Việt',
      bcp47: 'vi-VN',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: '6-Tone Diacritic Picker',
          featureShort: 'Distinguish a / à / á / ả / ã / ạ tones before meaning slips.',
          drill: {
            kind: 'pick',
            title: '6-Tone Diacritic Picker',
            prompt: 'má (mother / cheek) — identify the tone',
            options: [
              { label: 'sắc ˊ', sub: 'high rising' },
              { label: 'huyền ˋ', sub: 'low falling' },
              { label: 'hỏi ̉', sub: 'dipping' },
              { label: 'nặng .', sub: 'heavy drop' }
            ],
            answer: 'sắc ˊ',
            explain: 'Acute accent ˊ is sắc (sharp rising): má (cheek/mom) vs mà (but) vs mả (tomb).',
            speakText: 'má'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Noun Classifier (con / cái)',
          featureShort: 'Pair living things (con) vs inanimate objects (cái) and round items (quả).',
          drill: {
            kind: 'pick',
            title: 'Noun Classifier',
            prompt: 'một ___ mèo (one cat)',
            options: [
              { label: 'con', sub: 'animals / living' },
              { label: 'cái', sub: 'objects' },
              { label: 'cuốn', sub: 'books' }
            ],
            answer: 'con',
            explain: 'Animals take classifier "con" (con mèo, con chó); inanimate objects take "cái".',
            speakText: 'một con mèo'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Kinship Pronoun Register',
          featureShort: 'Pick natural age-aware pronouns (em / anh / chị / mình) instead of textbook tôi.',
          drill: {
            kind: 'pick',
            title: 'Kinship Register',
            prompt: 'Referring to yourself when chatting warmly with an older friend/colleague:',
            options: [
              { label: 'em', sub: 'younger speaker' },
              { label: 'tôi', sub: 'formal / distant' },
              { label: 'ông', sub: 'grandfather' }
            ],
            answer: 'em',
            explain: 'Using "em" (younger sibling) builds warmth; "tôi" sounds stiff among friends.',
            speakText: 'em cảm ơn'
          }
        }
      }
    },
    {
      id: 'th',
      english: 'Thai',
      native: 'ไทย',
      bcp47: 'th-TH',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Word-Boundary Splitter',
          featureShort: 'Practice spotting word breaks in unspaced Thai sentences.',
          drill: {
            kind: 'pick',
            title: 'Word-Boundary Splitter',
            prompt: 'Split "สบายดีไหม" (How are you?) into words',
            options: [
              { label: 'สบาย · ดี · ไหม', sub: 'fine · good · ?' },
              { label: 'สบา · ยดี · ไหม', sub: 'broken syllable' },
              { label: 'ส · บายดี · ไหม', sub: 'misaligned' }
            ],
            answer: 'สบาย · ดี · ไหม',
            explain: 'Thai writes without spaces: สบาย (comfortable) + ดี (good) + ไหม (question).',
            speakText: 'สบายดีไหม'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Polite Particle Tone (ค่ะ / คะ)',
          featureShort: 'Match falling-tone ค่ะ (statements) vs high-tone คะ (questions).',
          drill: {
            kind: 'pick',
            title: 'Polite Particle Tone',
            prompt: 'ขอบคุณ ___ (Thank you — statement, female speaker)',
            options: [
              { label: 'ค่ะ', sub: 'falling tone (statement)' },
              { label: 'คะ', sub: 'high tone (question)' }
            ],
            answer: 'ค่ะ',
            explain: 'Statements & thanks use falling ค่ะ; questions ("อะไรคะ?") use high คะ.',
            speakText: 'ขอบคุณค่ะ'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Heart-Word (ใจ) Idiom Nuance',
          featureShort: 'Unlock expressive compound idioms built around ใจ (heart/mind).',
          drill: {
            kind: 'pick',
            title: 'Heart-Word Idiom',
            prompt: 'ใจเย็นๆ (literally "cool heart") means:',
            options: [
              { label: 'Stay calm / take it easy', sub: 'relaxed' },
              { label: 'Feel heartbroken', sub: 'sad' },
              { label: 'Be impatient', sub: 'rushed' }
            ],
            answer: 'Stay calm / take it easy',
            explain: 'Thai packs emotion into ใจ: ใจเย็น (calm), ใจร้อน (impatient), เข้าใจ (understand).',
            speakText: 'ใจเย็นๆ'
          }
        }
      }
    },
    {
      id: 'tl',
      english: 'Tagalog',
      native: 'Tagalog',
      bcp47: 'fil-PH',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Prefix Verb Builder',
          featureShort: 'Pair mag- / ma- affixes with everyday roots to form action verbs.',
          drill: {
            kind: 'compose',
            title: 'Prefix Verb Builder',
            prompt: 'Build actor-focus "to cook"',
            leftLabel: 'Prefix',
            rightLabel: 'Root',
            leftOptions: ['mag-', 'pa-', 'ka-'],
            rightOptions: ['luto', 'tulog', 'kain'],
            targetLeft: 'mag-',
            targetRight: 'luto',
            result: 'magluto',
            reading: 'magluto (actor-focus cook)',
            explain: 'mag- + root luto (cook) creates the actor-focus verb magluto.',
            speakText: 'magluto'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Actor vs Object Focus (ang / ng)',
          featureShort: 'Match verb focus affixes (-um- vs -in-) with ang / ng / siya markers.',
          drill: {
            kind: 'pick',
            title: 'Focus Marker Slot',
            prompt: 'Kumain ___ ng mangga (She/he ate a mango — actor focus)',
            options: [
              { label: 'siya', sub: 'ang-form actor' },
              { label: 'niya', sub: 'ng-form' },
              { label: 'sa', sub: 'direction' }
            ],
            answer: 'siya',
            explain: 'Kumain (-um- infix) puts focus on the eater, so the pronoun is ang-form "siya".',
            speakText: 'Kumain siya ng mangga'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Attitude Enclitic (pala / naman)',
          featureShort: 'Add natural emotional punch with Tagalog enclitic particles.',
          drill: {
            kind: 'pick',
            title: 'Attitude Enclitic',
            prompt: '"Oh, it\'s YOU!" (sudden realization / pleasant surprise):',
            options: [
              { label: 'Ikaw pala!', sub: 'realization' },
              { label: 'Ikaw ba?', sub: 'yes/no question' },
              { label: 'Ikaw lang', sub: 'only you' }
            ],
            answer: 'Ikaw pala!',
            explain: '"pala" expresses sudden realization or new information you just noticed.',
            speakText: 'Ikaw pala!'
          }
        }
      }
    },
    {
      id: 'id',
      english: 'Indonesian',
      native: 'Bahasa Indonesia',
      bcp47: 'id-ID',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: 'Affix Root Builder',
          featureShort: 'Attach ber- / me- / -kan affixes onto everyday root words.',
          drill: {
            kind: 'compose',
            title: 'Affix Root Builder',
            prompt: 'Build "to walk" from root jalan (road)',
            leftLabel: 'Prefix',
            rightLabel: 'Root',
            leftOptions: ['ber-', 'ter-', 'ke-'],
            rightOptions: ['jalan', 'makan', 'tidur'],
            targetLeft: 'ber-',
            targetRight: 'jalan',
            result: 'berjalan',
            reading: 'berjalan (to walk)',
            explain: 'Prefix ber- turns nouns/roots into intransitive actions: jalan (road) → berjalan (walk).',
            speakText: 'berjalan'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Active meN- vs Passive di-',
          featureShort: 'Flip between active (membaca) and passive (dibaca) voice effortlessly.',
          drill: {
            kind: 'pick',
            title: 'Active vs Passive',
            prompt: 'Buku itu ___ oleh Ani (That book was read by Ani)',
            options: [
              { label: 'dibaca', sub: 'di- passive' },
              { label: 'membaca', sub: 'meN- active' },
              { label: 'pembaca', sub: 'reader (noun)' }
            ],
            answer: 'dibaca',
            explain: 'Passive di- + root baca forms dibaca ("was read") — used constantly in Indonesian!',
            speakText: 'Buku itu dibaca oleh Ani'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Formal Baku vs Spoken Gaul',
          featureShort: 'Translate textbook Bahasa Indonesia into real Jakarta street speech.',
          drill: {
            kind: 'pick',
            title: 'Baku → Spoken Gaul',
            prompt: 'Formal "Saya tidak tahu" ("I don\'t know") in casual Jakarta speech:',
            options: [
              { label: 'Gue nggak tau', sub: 'casual Jakarta' },
              { label: 'Saya belum makan', sub: 'haven\'t eaten' },
              { label: 'Permisi dulu', sub: 'excuse me' }
            ],
            answer: 'Gue nggak tau',
            explain: 'In casual conversation, saya → gue/aku, tidak → nggak/gak, tahu → tau.',
            speakText: 'Gue nggak tau'
          }
        }
      }
    },
    {
      id: 'tr',
      english: 'Turkish',
      native: 'Türkçe',
      bcp47: 'tr-TR',
      status: 'custom',
      levels: {
        beginner: {
          badge: 'Beginner',
          featureName: '2-Way Vowel Harmony Builder',
          featureShort: 'Match front (e/i/ö/ü) vs back (a/ı/o/u) vowels to -ler / -lar.',
          drill: {
            kind: 'compose',
            title: 'Vowel Harmony Builder',
            prompt: 'Make "ev" (house) plural → "houses"',
            leftLabel: 'Noun',
            rightLabel: 'Plural',
            leftOptions: ['ev', 'kitap', 'yol'],
            rightOptions: ['-ler', '-lar'],
            targetLeft: 'ev',
            targetRight: '-ler',
            result: 'evler',
            reading: 'evler (front-vowel harmony)',
            explain: '"ev" has front vowel e, so it takes -ler (evler); back vowels take -lar (kitaplar).',
            speakText: 'evler'
          }
        },
        intermediate: {
          badge: 'Intermediate',
          featureName: 'Locative Case Harmony Builder',
          featureShort: 'Attach -da / -de / -ta / -te ("in / at") matching the word\'s final vowel.',
          drill: {
            kind: 'compose',
            title: 'Locative Case Builder',
            prompt: 'Build "at school" from okul (school)',
            leftLabel: 'Noun',
            rightLabel: 'Suffix',
            leftOptions: ['okul', 'ev', 'şehir'],
            rightOptions: ['-da', '-de'],
            targetLeft: 'okul',
            targetRight: '-da',
            result: 'okulda',
            reading: 'okulda (back-vowel harmony)',
            explain: 'Last vowel of okul is u (back vowel), so "at school" takes -da → okulda.',
            speakText: 'okulda'
          }
        },
        advanced: {
          badge: 'Advanced',
          featureName: 'Evidential Past (-mış vs -di)',
          featureShort: 'Choose between witnessed past (-di) and reported/inferred past (-mış).',
          drill: {
            kind: 'pick',
            title: 'Evidential Past',
            prompt: '"Looks like it rained!" (you didn\'t see it rain, just see wet streets):',
            options: [
              { label: 'Yağmur yağmış', sub: '-mış (inferred)' },
              { label: 'Yağmur yağdı', sub: '-dı (witnessed)' },
              { label: 'Yağmur yağıyor', sub: 'raining now' }
            ],
            answer: 'Yağmur yağmış',
            explain: 'Turkish encodes how you know! Use -mış when inferring from evidence or hearing from others.',
            speakText: 'Yağmur yağmış'
          }
        }
      }
    }
  ];

  // Attach sampleDrill alias on each language for backward compatibility
  LANGUAGES.forEach(function (l) {
    l.sampleDrill = l.levels.beginner.drill;
    l.featureName = l.levels.beginner.featureName;
    l.featureShort = l.levels.beginner.featureShort;
  });

  function getLanguage(id) {
    return LANGUAGES.find(function (l) { return l.id === id; }) || null;
  }

  function getLevelFeature(langId, levelKey) {
    const lang = getLanguage(langId);
    if (!lang || !lang.levels) return null;
    return lang.levels[levelKey] || lang.levels.beginner;
  }

  function formatLanguageLabel(lang) {
    if (!lang) return '';
    return lang.english === lang.native ? lang.english : (lang.english + ' · ' + lang.native);
  }

  function stripClozeForDisplay(text) {
    return String(text || '')
      .replace(/\{\{c\d+::(.*?)(?:::(.*?))?\}\}/g, function (_, ans, hint) {
        return hint ? ('[' + hint + ']') : '[...]';
      })
      .trim();
  }

  function generateDrillForCustomCard(deck, card, allCards) {
    if (!card) return null;
    const langId = deck && deck.langId ? deck.langId : '';
    const frontClean = stripClozeForDisplay(card.ko || '');

    // Chinese tone contour drill if pinyin has tone numbers or tone marks
    if ((langId === 'zh-Hans' || langId === 'zh-Hant') && card.rom) {
      const rom = String(card.rom);
      let tone = '';
      if (/[āēīōūǖ]|1\b/.test(rom)) tone = '1st ¯';
      else if (/[áéíóúǘ]|2\b/.test(rom)) tone = '2nd ˊ';
      else if (/[ǎěǐǒǔǚ]|3\b/.test(rom)) tone = '3rd ˇ';
      else if (/[àèìòùǜ]|4\b/.test(rom)) tone = '4th ˋ';
      if (tone) {
        return {
          kind: 'pick',
          title: 'Tone Contour Check',
          prompt: frontClean + ' — which tone?',
          options: [
            { label: '1st ¯', sub: 'high flat' },
            { label: '2nd ˊ', sub: 'rising' },
            { label: '3rd ˇ', sub: 'dipping' },
            { label: '4th ˋ', sub: 'falling' }
          ],
          answer: tone,
          explain: frontClean + ' (' + rom + ') = ' + card.en,
          speakText: frontClean
        };
      }
    }

    // Article snap for Spanish / French / German / Italian
    const articleSets = {
      es: ['el', 'la', 'los', 'las'],
      fr: ['le', 'la', "l'", 'les'],
      de: ['der', 'die', 'das'],
      it: ['il', 'lo', 'la', "l'"]
    };
    if (articleSets[langId]) {
      const m = frontClean.match(/^(el|la|los|las|le|l'|les|der|die|das|il|lo)\s+(.+)$/i);
      if (m) {
        const art = m[1].toLowerCase();
        const noun = m[2];
        const choices = articleSets[langId].slice(0, 3);
        if (choices.indexOf(art) < 0) choices[2] = art;
        return {
          kind: 'pick',
          title: 'Article & Gender Snap',
          prompt: '___ ' + noun + ' (' + card.en + ')',
          options: choices.map(function (c) { return { label: c, sub: '' }; }),
          answer: art,
          explain: art + ' ' + noun + ' — ' + card.en,
          speakText: frontClean
        };
      }
    }

    // Turkish plural vowel harmony check
    if (langId === 'tr') {
      const m = frontClean.match(/^(.+?)(ler|lar)$/i);
      if (m && m[1].length >= 2) {
        const suf = '-' + m[2].toLowerCase();
        return {
          kind: 'pick',
          title: 'Vowel Harmony Check',
          prompt: m[1] + ' + ___ (' + card.en + ')',
          options: [
            { label: '-ler', sub: 'front vowel' },
            { label: '-lar', sub: 'back vowel' }
          ],
          answer: suf,
          explain: frontClean + ' follows Turkish 2-way vowel harmony.',
          speakText: frontClean
        };
      }
    }

    // Universal Quick Recall Poll for any deck
    const pool = (allCards || []).filter(function (c) {
      return c && c.id !== card.id && c.en && c.en !== card.en;
    });
    if (pool.length >= 2) {
      const shuffled = pool.slice().sort(function () { return 0.5 - Math.random(); });
      const opts = [card.en, shuffled[0].en, shuffled[1].en]
        .sort(function () { return 0.5 - Math.random(); })
        .map(function (txt) { return { label: txt, sub: '' }; });
      return {
        kind: 'pick',
        title: 'Quick Recall',
        prompt: frontClean,
        options: opts,
        answer: card.en,
        explain: frontClean + ' → ' + card.en,
        speakText: langId ? frontClean : ''
      };
    }

    return null;
  }

  const CULTURAL_THEMES = {
    ko: [
      { id: 'cult-ko-seoul-snow', langId: 'ko', name: 'Seoul Snow', native: '서울 눈', baseScene: 'snow-dyn', light: false, bg: '#0a1426', bgCss: '', accent: '#fe2c55', color: 'linear-gradient(135deg,#e0f2fe,#3b82f6)', dynamic: true },
      { id: 'cult-ko-han-river', langId: 'ko', name: 'Han River Night', native: '한강 야경', baseScene: 'hanriver-dyn', light: false, bg: '#0b1324', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#0f172a)', dynamic: true },
      { id: 'cult-ko-hanji', langId: 'ko', name: 'Hanji Paper', native: '한지', baseScene: '', light: true, bg: '#f1e9da', bgCss: 'repeating-linear-gradient(25deg,#f3ebdc,#e7dac4 8px)', accent: '#d9480f', color: 'repeating-linear-gradient(25deg,#f3ebdc,#e7dac4 6px)', dynamic: false },
      { id: 'cult-ko-jeju', langId: 'ko', name: 'Jeju Basalt', native: '제주 현무암', baseScene: '', light: false, bg: '#21262d', bgCss: 'linear-gradient(155deg,#2a3038,#16191e)', accent: '#38bdf8', color: '#242930', dynamic: false },
      { id: 'cult-ko-namsan', langId: 'ko', name: 'Namsan Dusk', native: '남산 노을', baseScene: '', light: false, bg: '#1e162b', bgCss: 'linear-gradient(135deg,#3b2454,#140d1e)', accent: '#f472b6', color: 'linear-gradient(135deg,#2c1e3d,#120c1a)', dynamic: false },
      { id: 'cult-ko-celadon', langId: 'ko', name: 'Goryeo Celadon', native: '고려 청자', baseScene: '', light: false, bg: '#102320', bgCss: 'linear-gradient(135deg,#1d443d,#102320)', accent: '#34d399', color: 'linear-gradient(135deg,#1d443d,#102320)', dynamic: false }
    ],
    ja: [
      { id: 'cult-ja-sakura', langId: 'ja', name: 'Kyoto Sakura', native: '京都の桜', baseScene: 'sakura-dyn', light: false, bg: '#1c101a', bgCss: '', accent: '#fb7185', color: 'linear-gradient(135deg,#f9a8d4,#fb7185)', dynamic: true },
      { id: 'cult-ja-washi', langId: 'ja', name: 'Washi Paper', native: '和紙', baseScene: '', light: true, bg: '#f4efe6', bgCss: 'repeating-linear-gradient(15deg,#f6f1e8,#ebe3d3 7px)', accent: '#dc2626', color: 'repeating-linear-gradient(15deg,#f6f1e8,#ebe3d3 6px)', dynamic: false },
      { id: 'cult-ja-hinoki', langId: 'ja', name: 'Hinoki Cedar', native: '檜', baseScene: '', light: true, bg: '#efe2ce', bgCss: 'repeating-linear-gradient(90deg,#f5ead7,#dec8a8 6px)', accent: '#b45309', color: 'repeating-linear-gradient(90deg,#f5ead7,#dec8a8 5px)', dynamic: false },
      { id: 'cult-ja-koi', langId: 'ja', name: 'Koi Garden', native: '錦鯉の池', baseScene: 'koi-dyn', light: false, bg: '#0c2623', bgCss: '', accent: '#fb923c', color: 'linear-gradient(135deg,#fb923c,#113834)', dynamic: true },
      { id: 'cult-ja-shibuya', langId: 'ja', name: 'Shibuya Rain', native: '渋谷の雨', baseScene: 'rain-dyn', light: false, bg: '#0e101c', bgCss: '', accent: '#25f4ee', color: 'linear-gradient(135deg,#fe2c55,#25f4ee)', dynamic: true },
      { id: 'cult-ja-sumi', langId: 'ja', name: 'Sumi Ink', native: '墨', baseScene: '', light: false, bg: '#121216', bgCss: 'linear-gradient(155deg,#1d1d24,#0d0d11)', accent: '#e2e8f0', color: '#141419', dynamic: false }
    ],
    es: [
      { id: 'cult-es-seville', langId: 'es', name: 'Seville Dusk', native: 'Atardecer', baseScene: 'ember-dyn', light: false, bg: '#1f100b', bgCss: '', accent: '#f97316', color: 'linear-gradient(135deg,#f97316,#431407)', dynamic: true },
      { id: 'cult-es-med', langId: 'es', name: 'Mediterranean', native: 'Mediterráneo', baseScene: 'marine-dyn', light: false, bg: '#071c2c', bgCss: '', accent: '#22d3ee', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
      { id: 'cult-es-terra', langId: 'es', name: 'Terracotta', native: 'Terracota', baseScene: '', light: false, bg: '#2b1510', bgCss: 'linear-gradient(135deg,#44221a,#21110e)', accent: '#fb923c', color: 'linear-gradient(135deg,#44221a,#21110e)', dynamic: false },
      { id: 'cult-es-cafe', langId: 'es', name: 'Madrid Cafe', native: 'Café Madrid', baseScene: 'cafe-dyn', light: false, bg: '#1b1614', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#292524)', dynamic: true }
    ],
    'zh-Hans': [
      { id: 'cult-zh-lantern', langId: 'zh-Hans', name: 'Lantern Festival', native: '元宵花灯', baseScene: 'lantern-dyn', light: false, bg: '#1c0f08', bgCss: '', accent: '#fde047', color: 'linear-gradient(135deg,#fde047,#ea580c)', dynamic: true },
      { id: 'cult-zh-bamboo', langId: 'zh-Hans', name: 'Ink Bamboo', native: '水墨翠竹', baseScene: 'bamboo-dyn', light: false, bg: '#0b1c17', bgCss: '', accent: '#86efac', color: 'linear-gradient(135deg,#86efac,#0b1c17)', dynamic: true },
      { id: 'cult-zh-jade', langId: 'zh-Hans', name: 'Imperial Jade', native: '翡翠玉', baseScene: '', light: false, bg: '#0e241f', bgCss: 'linear-gradient(135deg,#1d443d,#102320)', accent: '#34d399', color: 'linear-gradient(135deg,#1d443d,#102320)', dynamic: false },
      { id: 'cult-zh-xuan', langId: 'zh-Hans', name: 'Xuan Paper', native: '宣纸', baseScene: '', light: true, bg: '#f4eee2', bgCss: '#f4eee2', accent: '#dc2626', color: '#f4eee2', dynamic: false }
    ],
    'zh-Hant': [
      { id: 'cult-zht-pingxi', langId: 'zh-Hant', name: 'Pingxi Sky Lanterns', native: '平溪天燈', baseScene: 'lantern-dyn', light: false, bg: '#1c0f08', bgCss: '', accent: '#fde047', color: 'linear-gradient(135deg,#fde047,#ea580c)', dynamic: true },
      { id: 'cult-zht-alishan', langId: 'zh-Hant', name: 'Alishan Bamboo', native: '阿里山竹林', baseScene: 'bamboo-dyn', light: false, bg: '#0b1c17', bgCss: '', accent: '#86efac', color: 'linear-gradient(135deg,#86efac,#0b1c17)', dynamic: true },
      { id: 'cult-zht-porcelain', langId: 'zh-Hant', name: 'Blue Porcelain', native: '青花瓷', baseScene: '', light: true, bg: '#eef3f9', bgCss: 'linear-gradient(150deg,#f5f8fc,#dce7f5)', accent: '#1d4ed8', color: 'linear-gradient(135deg,#ffffff,#93c5fd)', dynamic: false },
      { id: 'cult-zht-oolong', langId: 'zh-Hant', name: 'Oolong Tea', native: '烏龍茶韻', baseScene: '', light: true, bg: '#ede1d1', bgCss: '#ede1d1', accent: '#b45309', color: '#ede1d1', dynamic: false }
    ],
    fr: [
      { id: 'cult-fr-paris', langId: 'fr', name: 'Paris Rain', native: 'Pluie à Paris', baseScene: 'cafe-dyn', light: false, bg: '#181414', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#292524)', dynamic: true },
      { id: 'cult-fr-provence', langId: 'fr', name: 'Provence Lavender', native: 'Lavande', baseScene: '', light: true, bg: '#ece7f5', bgCss: '#ece7f5', accent: '#7c3aed', color: '#ece7f5', dynamic: false },
      { id: 'cult-fr-riviera', langId: 'fr', name: 'Côte d\'Azur', native: 'Côte d\'Azur', baseScene: 'clouds-dyn', light: true, bg: '#e6f0fa', bgCss: '', accent: '#2563eb', color: 'linear-gradient(135deg,#ffffff,#93c5fd)', dynamic: true },
      { id: 'cult-fr-bordeaux', langId: 'fr', name: 'Bordeaux Velvet', native: 'Bordeaux', baseScene: '', light: false, bg: '#26111e', bgCss: 'linear-gradient(135deg,#3c1835,#190b17)', accent: '#f472b6', color: 'linear-gradient(135deg,#3c1835,#190b17)', dynamic: false }
    ],
    de: [
      { id: 'cult-de-blackforest', langId: 'de', name: 'Black Forest', native: 'Schwarzwald', baseScene: 'firefly-dyn', light: false, bg: '#0c1a10', bgCss: '', accent: '#a3e635', color: 'linear-gradient(135deg,#a3e635,#15803d)', dynamic: true },
      { id: 'cult-de-alps', langId: 'de', name: 'Alpine Snow', native: 'Alpen', baseScene: 'snow-dyn', light: false, bg: '#0a1426', bgCss: '', accent: '#38bdf8', color: 'linear-gradient(135deg,#e0f2fe,#3b82f6)', dynamic: true },
      { id: 'cult-de-autumn', langId: 'de', name: 'Bavarian Autumn', native: 'Herbstlaub', baseScene: 'autumn-dyn', light: false, bg: '#1f120b', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#dc2626)', dynamic: true },
      { id: 'cult-de-bauhaus', langId: 'de', name: 'Bauhaus Grid', native: 'Bauhaus', baseScene: '', light: true, bg: '#f7f4ec', bgCss: '#f7f4ec', accent: '#dc2626', color: '#f7f4ec', dynamic: false }
    ],
    it: [
      { id: 'cult-it-espresso', langId: 'it', name: 'Roman Espresso', native: 'Caffè Roma', baseScene: 'cafe-dyn', light: false, bg: '#1c1614', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#292524)', dynamic: true },
      { id: 'cult-it-amalfi', langId: 'it', name: 'Amalfi Coast', native: 'Costiera Amalfitana', baseScene: 'marine-dyn', light: false, bg: '#082032', bgCss: '', accent: '#22d3ee', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
      { id: 'cult-it-tuscany', langId: 'it', name: 'Tuscany Olive', native: 'Toscana', baseScene: '', light: true, bg: '#e7ede4', bgCss: '#e7ede4', accent: '#15803d', color: '#e7ede4', dynamic: false },
      { id: 'cult-it-venice', langId: 'it', name: 'Venetian Dusk', native: 'Venezia', baseScene: 'hanriver-dyn', light: false, bg: '#0f172a', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#0f172a)', dynamic: true }
    ],
    pt: [
      { id: 'cult-pt-rio', langId: 'pt', name: 'Rio Reef', native: 'Praia do Rio', baseScene: 'marine-dyn', light: false, bg: '#071d2c', bgCss: '', accent: '#22d3ee', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
      { id: 'cult-pt-azulejo', langId: 'pt', name: 'Lisbon Azulejo', native: 'Azulejo', baseScene: '', light: false, bg: '#122a4f', bgCss: 'linear-gradient(135deg,#122a4f,#09162b)', accent: '#60a5fa', color: 'linear-gradient(135deg,#122a4f,#09162b)', dynamic: false },
      { id: 'cult-pt-amazon', langId: 'pt', name: 'Amazon Fireflies', native: 'Amazônia', baseScene: 'firefly-dyn', light: false, bg: '#0b1b10', bgCss: '', accent: '#a3e635', color: 'linear-gradient(135deg,#a3e635,#15803d)', dynamic: true },
      { id: 'cult-pt-fado', langId: 'pt', name: 'Fado Twilight', native: 'Fado', baseScene: '', light: false, bg: '#1b132b', bgCss: 'linear-gradient(135deg,#2c1e3d,#120c1a)', accent: '#f472b6', color: 'linear-gradient(135deg,#2c1e3d,#120c1a)', dynamic: false }
    ],
    en: [
      { id: 'cult-en-london', langId: 'en', name: 'London Bookshop', native: 'Rainy Café', baseScene: 'cafe-dyn', light: false, bg: '#1a1513', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#292524)', dynamic: true },
      { id: 'cult-en-meadow', langId: 'en', name: 'English Meadow', native: 'Meadow Wings', baseScene: 'butterfly-dyn', light: false, bg: '#191326', bgCss: '', accent: '#f472b6', color: 'linear-gradient(135deg,#f472b6,#6d28d9)', dynamic: true },
      { id: 'cult-en-nyc', langId: 'en', name: 'Midnight Skyline', native: 'Neon Night', baseScene: 'rain-dyn', light: false, bg: '#0e101c', bgCss: '', accent: '#25f4ee', color: 'linear-gradient(135deg,#fe2c55,#25f4ee)', dynamic: true },
      { id: 'cult-en-oxford', langId: 'en', name: 'Oxford Ivory', native: 'Study Paper', baseScene: '', light: true, bg: '#f7f4ec', bgCss: '#f7f4ec', accent: '#1d4ed8', color: '#f7f4ec', dynamic: false }
    ],
    ar: [
      { id: 'cult-ar-sahara', langId: 'ar', name: 'Sahara Stars', native: 'نجوم الصحراء', baseScene: 'cosmos-dyn', light: false, bg: '#0c1228', bgCss: '', accent: '#38bdf8', color: 'linear-gradient(135deg,#38bdf8,#6366f1)', dynamic: true },
      { id: 'cult-ar-lantern', langId: 'ar', name: 'Fanous Lanterns', native: 'فانوس', baseScene: 'lantern-dyn', light: false, bg: '#1c0f08', bgCss: '', accent: '#fde047', color: 'linear-gradient(135deg,#fde047,#ea580c)', dynamic: true },
      { id: 'cult-ar-sand', langId: 'ar', name: 'Desert Parchment', native: 'ورق الصحراء', baseScene: '', light: true, bg: '#f1e7d5', bgCss: '#f1e7d5', accent: '#b45309', color: '#f1e7d5', dynamic: false },
      { id: 'cult-ar-mosaic', langId: 'ar', name: 'Andalusian Tile', native: 'زليج', baseScene: '', light: false, bg: '#102826', bgCss: 'linear-gradient(135deg,#1d443d,#102320)', accent: '#34d399', color: 'linear-gradient(135deg,#1d443d,#102320)', dynamic: false }
    ],
    hi: [
      { id: 'cult-hi-diwali', langId: 'hi', name: 'Diwali Lights', native: 'दीवाली', baseScene: 'lantern-dyn', light: false, bg: '#1e1008', bgCss: '', accent: '#fde047', color: 'linear-gradient(135deg,#fde047,#ea580c)', dynamic: true },
      { id: 'cult-hi-monsoon', langId: 'hi', name: 'Monsoon Chai', native: 'मानसून चाय', baseScene: 'cafe-dyn', light: false, bg: '#1b1614', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#292524)', dynamic: true },
      { id: 'cult-hi-himalaya', langId: 'hi', name: 'Himalayan Snow', native: 'हिमालय', baseScene: 'snow-dyn', light: false, bg: '#0a1426', bgCss: '', accent: '#38bdf8', color: 'linear-gradient(135deg,#e0f2fe,#3b82f6)', dynamic: true },
      { id: 'cult-hi-lotus', langId: 'hi', name: 'Pink Jaipur', native: 'जयपुर', baseScene: '', light: true, bg: '#f5e7ec', bgCss: '#f5e7ec', accent: '#db2777', color: '#f5e7ec', dynamic: false }
    ],
    ru: [
      { id: 'cult-ru-snow', langId: 'ru', name: 'Moscow Snow', native: 'Московский снег', baseScene: 'snow-dyn', light: false, bg: '#0a1426', bgCss: '', accent: '#38bdf8', color: 'linear-gradient(135deg,#e0f2fe,#3b82f6)', dynamic: true },
      { id: 'cult-ru-aurora', langId: 'ru', name: 'Siberia Aurora', native: 'Северное сияние', baseScene: 'aurora-dyn', light: false, bg: '#0c1b22', bgCss: '', accent: '#34d399', color: 'linear-gradient(135deg,#34d399,#8b5cf6)', dynamic: true },
      { id: 'cult-ru-birch', langId: 'ru', name: 'Birch Woods', native: 'Берёзовая роща', baseScene: 'dandelion-dyn', light: false, bg: '#131d19', bgCss: '', accent: '#e2e8f0', color: 'linear-gradient(135deg,#e2e8f0,#1d2d26)', dynamic: true },
      { id: 'cult-ru-cobalt', langId: 'ru', name: 'Imperial Cobalt', native: 'Кобальт', baseScene: '', light: false, bg: '#12223d', bgCss: 'linear-gradient(135deg,#13223d,#090f1c)', accent: '#60a5fa', color: 'linear-gradient(135deg,#13223d,#090f1c)', dynamic: false }
    ],
    vi: [
      { id: 'cult-vi-hoian', langId: 'vi', name: 'Hoi An Lanterns', native: 'Đèn lồng Hội An', baseScene: 'lantern-dyn', light: false, bg: '#1c0f08', bgCss: '', accent: '#fde047', color: 'linear-gradient(135deg,#fde047,#ea580c)', dynamic: true },
      { id: 'cult-vi-halong', langId: 'vi', name: 'Ha Long Bay', native: 'Vịnh Hạ Long', baseScene: 'marine-dyn', light: false, bg: '#071d2c', bgCss: '', accent: '#22d3ee', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
      { id: 'cult-vi-bamboo', langId: 'vi', name: 'Mekong Bamboo', native: 'Tre xanh', baseScene: 'bamboo-dyn', light: false, bg: '#0b1c17', bgCss: '', accent: '#86efac', color: 'linear-gradient(135deg,#86efac,#0b1c17)', dynamic: true },
      { id: 'cult-vi-coffee', langId: 'vi', name: 'Saigon Egg Coffee', native: 'Cà phê sữa', baseScene: '', light: true, bg: '#ede1d1', bgCss: '#ede1d1', accent: '#b45309', color: '#ede1d1', dynamic: false }
    ],
    th: [
      { id: 'cult-th-yipeng', langId: 'th', name: 'Yi Peng Lanterns', native: 'โคมลอยยี่เป็ง', baseScene: 'lantern-dyn', light: false, bg: '#1c0f08', bgCss: '', accent: '#fde047', color: 'linear-gradient(135deg,#fde047,#ea580c)', dynamic: true },
      { id: 'cult-th-andaman', langId: 'th', name: 'Andaman Reef', native: 'ทะเลอันดามัน', baseScene: 'marine-dyn', light: false, bg: '#071d2c', bgCss: '', accent: '#22d3ee', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
      { id: 'cult-th-chaophraya', langId: 'th', name: 'Chao Phraya Night', native: 'แม่น้ำเจ้าพระยา', baseScene: 'hanriver-dyn', light: false, bg: '#0f172a', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#0f172a)', dynamic: true },
      { id: 'cult-th-lotus', langId: 'th', name: 'Lotus Silk', native: 'ผ้าไหม', baseScene: '', light: true, bg: '#f5e7ec', bgCss: '#f5e7ec', accent: '#db2777', color: '#f5e7ec', dynamic: false }
    ],
    tl: [
      { id: 'cult-tl-palawan', langId: 'tl', name: 'Palawan Lagoon', native: 'Dagat Palawan', baseScene: 'marine-dyn', light: false, bg: '#071d2c', bgCss: '', accent: '#22d3ee', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
      { id: 'cult-tl-parol', langId: 'tl', name: 'Parol Starlight', native: 'Parol', baseScene: 'cosmos-dyn', light: false, bg: '#0d132b', bgCss: '', accent: '#38bdf8', color: 'linear-gradient(135deg,#38bdf8,#6366f1)', dynamic: true },
      { id: 'cult-tl-biolume', langId: 'tl', name: 'Tropical Biolume', native: 'Dagat Gabi', baseScene: 'jelly-dyn', light: false, bg: '#0c1026', bgCss: '', accent: '#22d3ee', color: 'linear-gradient(135deg,#22d3ee,#7e22ce)', dynamic: true },
      { id: 'cult-tl-capiz', langId: 'tl', name: 'Capiz Shell', native: 'Kapis', baseScene: '', light: true, bg: '#f4efe6', bgCss: '#f4efe6', accent: '#0284c7', color: '#f4efe6', dynamic: false }
    ],
    id: [
      { id: 'cult-id-bali', langId: 'id', name: 'Bali Coral Reef', native: 'Terumbu Bali', baseScene: 'marine-dyn', light: false, bg: '#071d2c', bgCss: '', accent: '#22d3ee', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
      { id: 'cult-id-ubud', langId: 'id', name: 'Ubud Fireflies', native: 'Kunang-kunang', baseScene: 'firefly-dyn', light: false, bg: '#0c1a10', bgCss: '', accent: '#a3e635', color: 'linear-gradient(135deg,#a3e635,#15803d)', dynamic: true },
      { id: 'cult-id-batik', langId: 'id', name: 'Batik Cedar', native: 'Batik Kayu', baseScene: '', light: false, bg: '#20150e', bgCss: 'repeating-linear-gradient(90deg,#2c1d13,#18110c 6px)', accent: '#fb923c', color: 'repeating-linear-gradient(90deg,#2c1d13,#18110c 5px)', dynamic: false },
      { id: 'cult-id-pandan', langId: 'id', name: 'Pandan Leaf', native: 'Daun Pandan', baseScene: '', light: true, bg: '#e7ede4', bgCss: '#e7ede4', accent: '#15803d', color: '#e7ede4', dynamic: false }
    ],
    tr: [
      { id: 'cult-tr-bosphorus', langId: 'tr', name: 'Bosphorus Night', native: 'Boğaz Gecesi', baseScene: 'hanriver-dyn', light: false, bg: '#0f172a', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#0f172a)', dynamic: true },
      { id: 'cult-tr-cappadocia', langId: 'tr', name: 'Cappadocia Sky', native: 'Kapadokya', baseScene: 'lantern-dyn', light: false, bg: '#1c0f08', bgCss: '', accent: '#fde047', color: 'linear-gradient(135deg,#fde047,#ea580c)', dynamic: true },
      { id: 'cult-tr-iznik', langId: 'tr', name: 'Iznik Turquoise', native: 'İznik Çini', baseScene: '', light: false, bg: '#0f3652', bgCss: 'linear-gradient(135deg,#0f3652,#05131f)', accent: '#22d3ee', color: 'linear-gradient(135deg,#0f3652,#05131f)', dynamic: false },
      { id: 'cult-tr-tea', langId: 'tr', name: 'Turkish Tea', native: 'Çay Keyfi', baseScene: 'cafe-dyn', light: false, bg: '#1c1513', bgCss: '', accent: '#fbbf24', color: 'linear-gradient(135deg,#fbbf24,#292524)', dynamic: true }
    ]
  };

  function getCulturalThemes(langId) {
    return CULTURAL_THEMES[langId] || CULTURAL_THEMES.ko;
  }

  function findCulturalTheme(themeId) {
    if (!themeId) return null;
    const keys = Object.keys(CULTURAL_THEMES);
    for (let i = 0; i < keys.length; i++) {
      const list = CULTURAL_THEMES[keys[i]];
      for (let j = 0; j < list.length; j++) {
        if (list[j].id === themeId) return list[j];
      }
    }
    return null;
  }

  global.SseukLanguages = {
    LEVEL_META: LEVEL_META,
    LANGUAGES: LANGUAGES,
    CULTURAL_THEMES: CULTURAL_THEMES,
    getLanguage: getLanguage,
    getLevelFeature: getLevelFeature,
    formatLanguageLabel: formatLanguageLabel,
    generateDrillForCustomCard: generateDrillForCustomCard,
    getCulturalThemes: getCulturalThemes,
    findCulturalTheme: findCulturalTheme
  };
})(window);
