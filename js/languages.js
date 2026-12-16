// Sseuk (쓱) — 18 Language Profiles & Tailored Student Drills
(function (global) {
  'use strict';

  const LANGUAGES = [
    {
      id: 'ko',
      english: 'Korean',
      native: '한국어',
      bcp47: 'ko-KR',
      status: 'active',
      featureName: 'Hangul Syllable Builder',
      featureShort: 'Assemble consonants + vowels into blocks (ㄱ + ㅏ → 가) & batchim finals',
      sampleDrill: {
        kind: 'compose',
        title: 'Hangul Block Builder',
        prompt: 'Build the syllable for "ha"',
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
    {
      id: 'es',
      english: 'Spanish',
      native: 'Español',
      bcp47: 'es-ES',
      status: 'custom',
      featureName: 'Gender & Article Snap',
      featureShort: 'Lock in el / la noun gender & false-friend traps in one tap',
      sampleDrill: {
        kind: 'pick',
        title: 'Gender & Article Snap',
        prompt: '___ problema (the problem)',
        options: [
          { label: 'el', sub: 'masculine' },
          { label: 'la', sub: 'feminine' },
          { label: 'las', sub: 'fem. plural' }
        ],
        answer: 'el',
        explain: 'Nouns ending in -ma from Greek (el problema, el tema, el sistema) are masculine!',
        speakText: 'el problema'
      }
    },
    {
      id: 'ja',
      english: 'Japanese',
      native: '日本語',
      bcp47: 'ja-JP',
      status: 'custom',
      featureName: 'Furigana Fade & Particle Slot',
      featureShort: 'Fade furigana across checkpoints & drill は / が / を / に particles',
      sampleDrill: {
        kind: 'pick',
        title: 'Particle Slot',
        prompt: 'わたし ___ コーヒーをのみます (I drink coffee)',
        options: [
          { label: 'は', sub: 'topic (wa)' },
          { label: 'を', sub: 'object (o)' },
          { label: 'に', sub: 'target (ni)' }
        ],
        answer: 'は',
        explain: 'は (pronounced wa) marks the sentence topic ("As for me..."), while を marks the object.',
        speakText: 'わたしはコーヒーをのみます'
      }
    },
    {
      id: 'zh-Hans',
      english: 'Chinese (Simplified)',
      native: '简体中文',
      bcp47: 'zh-CN',
      status: 'custom',
      featureName: '4-Tone Contour Picker & Radical Lens',
      featureShort: 'Train tone contours (ā á ǎ à) & spot meaning radicals at a glance',
      sampleDrill: {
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
    {
      id: 'zh-Hant',
      english: 'Chinese (Traditional)',
      native: '繁體中文',
      bcp47: 'zh-TW',
      status: 'custom',
      featureName: 'Tone Contour Picker & Traditional Radical Lens',
      featureShort: 'Master 4-tone contours & see traditional character radicals clearly',
      sampleDrill: {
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
    {
      id: 'fr',
      english: 'French',
      native: 'Français',
      bcp47: 'fr-FR',
      status: 'custom',
      featureName: 'Silent-Letter & Elision Check',
      featureShort: 'Practice le / la / l\' elision & spot silent endings before speaking',
      sampleDrill: {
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
    {
      id: 'de',
      english: 'German',
      native: 'Deutsch',
      bcp47: 'de-DE',
      status: 'custom',
      featureName: 'Gender Snap & Compound Splitter',
      featureShort: 'Break long German compounds into roots & lock in der / die / das',
      sampleDrill: {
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
    {
      id: 'it',
      english: 'Italian',
      native: 'Italiano',
      bcp47: 'it-IT',
      status: 'custom',
      featureName: 'Article & Double-Consonant Check',
      featureShort: 'Drill il / lo / la / l\' rules & hear crisp geminate consonants',
      sampleDrill: {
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
    {
      id: 'pt',
      english: 'Portuguese',
      native: 'Português',
      bcp47: 'pt-BR',
      status: 'custom',
      featureName: 'Preposition Contraction Builder',
      featureShort: 'Snap de + o → do and em + a → na automatically',
      sampleDrill: {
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
    {
      id: 'en',
      english: 'English',
      native: 'English',
      bcp47: 'en-US',
      status: 'custom',
      featureName: 'Phrasal Verb Slot & Silent Spelling',
      featureShort: 'Test real particle meanings (give up / give in) & tricky pronunciations',
      sampleDrill: {
        kind: 'pick',
        title: 'Phrasal Verb Slot',
        prompt: "Don't give ___! (stop trying)",
        options: [
          { label: 'up', sub: 'quit / stop' },
          { label: 'out', sub: 'distribute' },
          { label: 'in', sub: 'surrender' }
        ],
        answer: 'up',
        explain: '"Give up" means quit trying; "give in" means yield to pressure.',
        speakText: "Don't give up!"
      }
    },
    {
      id: 'ar',
      english: 'Arabic',
      native: 'العربية',
      bcp47: 'ar-SA',
      rtl: true,
      status: 'custom',
      featureName: '3-Letter Root Explorer (جذر)',
      featureShort: 'Connect words back to their 3-consonant root & fade vowel harakat',
      sampleDrill: {
        kind: 'pick',
        title: '3-Letter Root Explorer',
        prompt: 'Root ك - ت - ب (writing) → which word means "book"?',
        options: [
          { label: 'كِتَاب', sub: 'kitāb' },
          { label: 'بَيْت', sub: 'bayt' },
          { label: 'مَاء', sub: 'māʾ' }
        ],
        answer: 'كِتَاب',
        explain: 'كِتَاب (kitāb, book) and مَكْتَب (maktab, desk) both grow from root ك-ت-ب.',
        speakText: 'كتاب'
      }
    },
    {
      id: 'hi',
      english: 'Hindi',
      native: 'हिन्दी',
      bcp47: 'hi-IN',
      status: 'custom',
      featureName: 'Devanagari Matra Builder',
      featureShort: 'Attach vowel signs (matras) onto base consonants (क + ा → का)',
      sampleDrill: {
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
    {
      id: 'ru',
      english: 'Russian',
      native: 'Русский',
      bcp47: 'ru-RU',
      status: 'custom',
      featureName: 'Cyrillic False-Friend & Stress Check',
      featureShort: 'Flag look-alike Cyrillic letters (Р, В, Н, С) & lock in word stress',
      sampleDrill: {
        kind: 'pick',
        title: 'Cyrillic False-Friend Check',
        prompt: 'What sound does Р make in ресторан?',
        options: [
          { label: 'R (rolled)', sub: 'restoran' },
          { label: 'P (like English P)', sub: 'trap!' },
          { label: 'B (like English B)', sub: 'nope' }
        ],
        answer: 'R (rolled)',
        explain: 'Cyrillic Р looks like Latin P, but it is always the rolled R sound (ресторан = restaurant).',
        speakText: 'ресторан'
      }
    },
    {
      id: 'vi',
      english: 'Vietnamese',
      native: 'Tiếng Việt',
      bcp47: 'vi-VN',
      status: 'custom',
      featureName: '6-Tone Diacritic Picker',
      featureShort: 'Distinguish a / à / á / ả / ã / ạ tones before meaning slips',
      sampleDrill: {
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
    {
      id: 'th',
      english: 'Thai',
      native: 'ไทย',
      bcp47: 'th-TH',
      status: 'custom',
      featureName: 'Word-Boundary Splitter',
      featureShort: 'Practice spotting word breaks in unspaced Thai sentences',
      sampleDrill: {
        kind: 'pick',
        title: 'Word-Boundary Splitter',
        prompt: 'Split "สบายดีไหม" (How are you?) into words',
        options: [
          { label: 'สบาย · ดี · ไหม', sub: 'fine · good · ?' },
          { label: 'สบา · ยดี · ไหม', sub: 'broken syllable' },
          { label: 'ส · บายดี · ไหม', sub: 'misaligned' }
        ],
        answer: 'สบาย · ดี · ไหม',
        explain: 'Thai writes without spaces between words: สบาย (comfortable) + ดี (good) + ไหม (question).',
        speakText: 'สบายดีไหม'
      }
    },
    {
      id: 'tl',
      english: 'Tagalog',
      native: 'Tagalog',
      bcp47: 'fil-PH',
      status: 'custom',
      featureName: 'Verb Focus Affix Builder',
      featureShort: 'Pair mag- / -um- / -in affixes with roots to shift sentence focus',
      sampleDrill: {
        kind: 'compose',
        title: 'Affix Builder',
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
    {
      id: 'id',
      english: 'Indonesian',
      native: 'Bahasa Indonesia',
      bcp47: 'id-ID',
      status: 'custom',
      featureName: 'Affix Root Builder',
      featureShort: 'Attach me- / ber- / -kan / -an affixes onto everyday root words',
      sampleDrill: {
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
    {
      id: 'tr',
      english: 'Turkish',
      native: 'Türkçe',
      bcp47: 'tr-TR',
      status: 'custom',
      featureName: 'Vowel Harmony Suffix Builder',
      featureShort: 'Match front (e/i/ö/ü) vs back (a/ı/o/u) vowels to the right suffix',
      sampleDrill: {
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
    }
  ];

  function getLanguage(id) {
    return LANGUAGES.find(function (l) { return l.id === id; }) || null;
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

    // Universal Quick Recall Poll for any General or Language deck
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

  global.SseukLanguages = {
    LANGUAGES: LANGUAGES,
    getLanguage: getLanguage,
    formatLanguageLabel: formatLanguageLabel,
    generateDrillForCustomCard: generateDrillForCustomCard
  };
})(window);
