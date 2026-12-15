// Sseuk (쓱) — Hangul-First Progressive Curriculum, Decomposition & Placement Quiz
(function (global) {
  'use strict';

  const HANGUL_L = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const HANGUL_V = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
  const HANGUL_T = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

  const L_ROM = ['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
  const V_ROM = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  const T_ROM = ['','k','k','k','n','n','n','t','l','k','m','p','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];

  function decomposeHangul(text) {
    const out = [];
    for (const ch of String(text || '')) {
      const code = ch.charCodeAt(0);
      if (code >= 0xAC00 && code <= 0xD7A3) {
        const idx = code - 0xAC00;
        const lIdx = Math.floor(idx / 588);
        const vIdx = Math.floor((idx % 588) / 28);
        const tIdx = idx % 28;
        out.push({
          ch: ch,
          isBlock: true,
          L: HANGUL_L[lIdx],
          V: HANGUL_V[vIdx],
          T: HANGUL_T[tIdx] || '',
          rom: L_ROM[lIdx] + V_ROM[vIdx] + T_ROM[tIdx]
        });
      } else if (ch >= '\u3131' && ch <= '\u3163') {
        out.push({ ch: ch, isBlock: false, L: ch, V: '', T: '', rom: '' });
      }
    }
    return out;
  }

  const TIERS = [
    {
      id: 'complete_beginner',
      badge: 'LV 1',
      label: 'Complete Beginner',
      desc: 'Start with Hangul letters, sounds & first syllable blocks.',
      defaultStage: 'cb-vowels'
    },
    {
      id: 'beginner',
      badge: 'LV 2',
      label: 'Beginner',
      desc: 'Read Hangul slowly. Build survival words, cafe & transit.',
      defaultStage: 'beg-survival'
    },
    {
      id: 'medium',
      badge: 'LV 3',
      label: 'Medium',
      desc: 'Core verbs, adjectives & everyday A2–B1 patterns.',
      defaultStage: 'med-verbs'
    },
    {
      id: 'advanced',
      badge: 'LV 4',
      label: 'Advanced',
      desc: 'Natural conversation, slang, street signs & idioms.',
      defaultStage: 'adv-natural'
    }
  ];

  const STAGES = [
    { id: 'cb-vowels', tier: 'complete_beginner', short: 'Vowels', title: 'Basic Vowels', handle: '@hangul.vowels', tag: '#hangul #vowels' },
    { id: 'cb-consonants', tier: 'complete_beginner', short: 'Consonants', title: 'Basic Consonants', handle: '@hangul.consonants', tag: '#hangul #consonants' },
    { id: 'cb-blocks', tier: 'complete_beginner', short: 'Blocks', title: 'First Blocks & Loanwords', handle: '@hangul.blocks', tag: '#hangul #reading' },
    { id: 'cb-batchim', tier: 'complete_beginner', short: 'Batchim', title: 'Tense & Batchim', handle: '@hangul.batchim', tag: '#hangul #batchim' },
    { id: 'beg-survival', tier: 'beginner', short: 'Survival', title: 'Survival Essentials', handle: '@korean.survival', tag: '#survival #a1' },
    { id: 'beg-daily', tier: 'beginner', short: 'Daily', title: 'Cafe, Food & Transit', handle: '@korean.daily', tag: '#daily #cafe' },
    { id: 'med-verbs', tier: 'medium', short: 'Verbs', title: 'Core Verbs & Feelings', handle: '@korean.verbs', tag: '#verbs #a2' },
    { id: 'med-patterns', tier: 'medium', short: 'Patterns', title: 'A2–B1 Grammar Patterns', handle: '@korean.patterns', tag: '#grammar #patterns' },
    { id: 'adv-natural', tier: 'advanced', short: 'Natural', title: 'Natural Talk & Nuance', handle: '@korean.natural', tag: '#slang #natural' },
    { id: 'adv-idioms', tier: 'advanced', short: 'Idioms', title: 'Idioms & Real Signs', handle: '@korean.idioms', tag: '#idioms #b2' }
  ];

  function c(id, stage, ko, rom, en, ex, exEn, tip) {
    return { id: id, stage: stage, ko: ko, rom: rom, en: en, ex: ex || '', exEn: exEn || '', tip: tip || '' };
  }

  const CARDS = [
    // 1. Complete Beginner — Basic Vowels (12)
    c('v-a', 'cb-vowels', 'ㅏ', 'a', 'Bright "ah" (as in father)', '아 (a)', 'Vertical line, tick points right →', 'Open mouth wide. Think "ah!"'),
    c('v-eo', 'cb-vowels', 'ㅓ', 'eo', 'Rounded "uh/aw" (as in song)', '어 (eo)', 'Vertical line, tick points left ←', 'Relaxed jaw, sound comes from the back.'),
    c('v-o', 'cb-vowels', 'ㅗ', 'o', 'Pure "oh" (rounded lips)', '오 (o)', 'Horizontal line, tick points up ↑', 'Keep lips round like a small circle.'),
    c('v-u', 'cb-vowels', 'ㅜ', 'u', 'Deep "oo" (as in moon)', '우 (u)', 'Horizontal line, tick points down ↓', 'Push lips forward for a crisp "oo".'),
    c('v-eu', 'cb-vowels', 'ㅡ', 'eu', 'Flat "eu" (lips stretched flat)', '으 (eu)', 'Single flat horizontal bar', 'Smile slightly and say "uh" without rounding lips.'),
    c('v-i', 'cb-vowels', 'ㅣ', 'i', 'Crisp "ee" (as in see)', '이 (i)', 'Single tall vertical bar', 'Looks like an "i" — sounds like "ee".'),
    c('v-ae', 'cb-vowels', 'ㅐ', 'ae', '"eh" (as in care/bed)', '애 (ae)', 'ㅏ + ㅣ combined', 'In modern Seoul Korean, sounds nearly identical to ㅔ.'),
    c('v-e', 'cb-vowels', 'ㅔ', 'e', '"eh" (as in bet)', '에 (e)', 'ㅓ + ㅣ combined', 'Short, clean "eh" sound.'),
    c('v-ya', 'cb-vowels', 'ㅑ', 'ya', '"yah" (y + ㅏ)', '야 (ya)', 'Two ticks pointing right →→', 'Extra tick always adds a "y" glide!'),
    c('v-yeo', 'cb-vowels', 'ㅕ', 'yeo', '"yuh" (y + ㅓ)', '여 (yeo)', 'Two ticks pointing left ←←', 'Y-glide into relaxed "eo".'),
    c('v-yo', 'cb-vowels', 'ㅛ', 'yo', '"yoh" (y + ㅗ)', '요 (yo)', 'Two ticks pointing up ↑↑', 'Used constantly at the end of polite sentences: ~요!'),
    c('v-yu', 'cb-vowels', 'ㅠ', 'yu', '"yoo" (y + ㅜ)', '유 (yu)', 'Two ticks pointing down ↓↓', 'Looks like crying eyes ㅠㅠ in Korean texts!'),

    // 2. Complete Beginner — Basic Consonants (14)
    c('c-g', 'cb-consonants', 'ㄱ', 'g / k', 'Soft g/k (giyeok)', '가 (ga)', 'Tongue back touches soft palate', 'Softer than English k; between g and k.'),
    c('c-n', 'cb-consonants', 'ㄴ', 'n', 'Clean "n" (nieun)', '나 (na)', 'Looks like a nose / tongue tip up', 'Exact same "n" as English.'),
    c('c-d', 'cb-consonants', 'ㄷ', 'd / t', 'Soft d/t (digeut)', '다 (da)', 'Looks like a door frame', 'Between English d and t at the start of a word.'),
    c('c-r', 'cb-consonants', 'ㄹ', 'r / l', 'Flipped r / light l (rieul)', '라 (ra)', 'Looks like a winding road', 'Single quick tongue tap like Spanish "r"; "l" at syllable end.'),
    c('c-m', 'cb-consonants', 'ㅁ', 'm', '"m" (mieum)', '마 (ma)', 'Looks like a closed mouth □', 'Easy visual mnemonic: square mouth = m.'),
    c('c-b', 'cb-consonants', 'ㅂ', 'b / p', 'Soft b/p (bieup)', '바 (ba)', 'Looks like a bucket', 'Light b/p with very little air puff.'),
    c('c-s', 'cb-consonants', 'ㅅ', 's / sh', 'Light "s" (siot)', '사 (sa)', 'Looks like a mountain slope', 'Becomes "sh" before ㅣ (시 = shi).'),
    c('c-ng', 'cb-consonants', 'ㅇ', 'silent / ng', 'Silent at start, "-ng" at end', '아 (a) / 방 (bang)', 'Zero-value placeholder circle ○', 'Never skip ㅇ! Every vowel needs it to start a block.'),
    c('c-j', 'cb-consonants', 'ㅈ', 'j', 'Soft "j" (jieut)', '자 (ja)', 'Flat top + s-legs', 'Crisp, light "j" without heavy vibration.'),
    c('c-ch', 'cb-consonants', 'ㅊ', 'ch', 'Aspirated "ch" (chieut)', '차 (cha = tea)', 'ㅈ + extra air hat on top', 'Strong puff of air!'),
    c('c-k', 'cb-consonants', 'ㅋ', 'k', 'Aspirated "k" (kieuk)', '카 (ka)', 'ㄱ + extra stroke for air', 'Strong puff of air like English "key".'),
    c('c-t', 'cb-consonants', 'ㅌ', 't', 'Aspirated "t" (tieut)', '타 (ta)', 'ㄷ + extra bar for air', 'Strong puff of air like English "tea".'),
    c('c-p', 'cb-consonants', 'ㅍ', 'p', 'Aspirated "p" (pieup)', '파 (pa = green onion)', 'Strong puff of air', 'Think "pie" with a big breath.'),
    c('c-h', 'cb-consonants', 'ㅎ', 'h', '"h" (hieut)', '하 (ha)', 'Person wearing a hat', 'Just like English "h" in "haha" (하하).'),

    // 3. Complete Beginner — First Syllable Blocks & Loanwords (16)
    c('b-ga', 'cb-blocks', '가다', 'ga-da', 'to go', '집에 가다', 'to go home', 'ㄱ(g)+ㅏ(a) = 가. Read left-to-right!'),
    c('b-na', 'cb-blocks', '나', 'na', 'I / me (casual)', '나는 학생이에요', 'I am a student', 'ㄴ(n)+ㅏ(a) = 나.'),
    c('b-uo', 'cb-blocks', '우유', 'u-yu', 'milk', '찬 우유 주세요', 'Cold milk, please', 'ㅜ and ㅠ sit UNDER ㅇ.'),
    c('b-ai', 'cb-blocks', '아이', 'a-i', 'child / kid', '아이가 웃어요', 'The child laughs', 'Silent ㅇ + vowel makes reading super clean.'),
    c('b-yeo', 'cb-blocks', '여우', 'yeo-u', 'fox', '여우가 빨라요', 'The fox is fast', '여 (yeo) + 우 (u).'),
    c('b-ko', 'cb-blocks', '커피', 'keo-pi', 'coffee', '아이스 커피 한 잔', 'One iced coffee', 'Aspirated ㅋ and ㅍ match English k/p!'),
    c('b-beo', 'cb-blocks', '버스', 'beo-seu', 'bus', '버스가 와요', 'The bus is coming', 'ㅡ fills in after consonants with no English vowel.'),
    c('b-pi', 'cb-blocks', '피자', 'pi-ja', 'pizza', '치즈 피자 좋아해요', 'I like cheese pizza', 'ㅍ(p)+ㅣ(i) + ㅈ(j)+ㅏ(a).'),
    c('b-taek', 'cb-blocks', '택시', 'taek-si', 'taxi', '택시 타요', 'Let’s take a taxi', 'ㅅ before ㅣ sounds like "shi" → taek-shi.'),
    c('b-ba', 'cb-blocks', '바나나', 'ba-na-na', 'banana', '바나나 우유 맛있어요', 'Banana milk is delicious', 'Great word for practicing pure open syllables.'),
    c('b-ka', 'cb-blocks', '카메라', 'ka-me-ra', 'camera', '카메라가 좋아요', 'The camera is nice', '카(ka) + 메(me) + 라(ra).'),
    c('b-ju', 'cb-blocks', '주스', 'ju-seu', 'juice', '오렌지 주스 주세요', 'Orange juice, please', 'Loanwords always use ㅡ after trailing consonants.'),
    c('b-o', 'cb-blocks', '오리', 'o-ri', 'duck', '호수에 오리가 있어요', 'There is a duck on the lake', 'ㄹ between vowels sounds like a quick flipped r.'),
    c('b-mo', 'cb-blocks', '모자', 'mo-ja', 'hat / cap', '모자를 써요', 'Put on a hat', 'ㅗ sits under ㅁ, ㅏ sits beside ㅈ.'),
    c('b-gu', 'cb-blocks', '구두', 'gu-du', 'dress shoes', '검은 구두', 'Black dress shoes', 'ㅜ sits underneath ㄱ and ㄷ.'),
    c('b-ha', 'cb-blocks', '하늘', 'ha-neul', 'sky', '하늘이 파래요', 'The sky is blue', '늘 = ㄴ + ㅡ + ㄹ (final l).'),

    // 4. Complete Beginner — Tense Consonants & Batchim (16)
    c('bt-kk', 'cb-batchim', 'ㄲ / 콩 vs 공', 'kk / kong vs gong', 'Tense kk · bean vs ball', '공을 던져요', 'Throw the ball', 'ㄲ is tight & un-breathed; ㅋ has a big puff of air.'),
    c('bt-tt', 'cb-batchim', 'ㄸ / 달 vs 딸', 'tt / dal vs ttal', 'moon vs daughter', '우리 딸이 최고예요', 'Our daughter is the best', '달 (moon) · 탈 (mask) · 딸 (daughter).'),
    c('bt-pp', 'cb-batchim', 'ㅃ / 방 vs 빵', 'pp / bang vs ppang', 'room vs bread', '따뜻한 빵', 'Warm bread', '방 (room) · 빵 (bread).'),
    c('bt-ss', 'cb-batchim', 'ㅆ / 사다 vs 싸다', 'ss / sada vs ssada', 'to buy vs to be cheap', '이거 진짜 싸요!', 'This is really cheap!', 'Hold tension in the throat before releasing ㅆ.'),
    c('bt-jj', 'cb-batchim', 'ㅉ / 자다 vs 짜다', 'jj / jada vs jjada', 'to sleep vs to be salty', '국물이 좀 짜요', 'The broth is a bit salty', '자요 (sleeping) vs 짜요 (salty).'),
    c('bt-bap', 'cb-batchim', '밥', 'bap', 'cooked rice / meal', '밥 먹었어요?', 'Did you eat? (= How are you?)', 'Final ㅂ stops cleanly with closed lips (no puff).'),
    c('bt-mul', 'cb-batchim', '물', 'mul', 'water', '물 좀 주세요', 'Some water, please', 'Final ㄹ sounds like a light "l".'),
    c('bt-jip', 'cb-batchim', '집', 'jip', 'house / home', '집에 가고 싶어요', 'I want to go home', 'Final ㅂ batchim: close your lips on the p!'),
    c('bt-chaek', 'cb-batchim', '책', 'chaek', 'book', '한국어 책 읽어요', 'Reading a Korean book', 'Final ㄱ stops in the back of your throat.'),
    c('bt-nun', 'cb-batchim', '눈', 'nun', 'eye / snow', '밖에 눈이 와요', 'It’s snowing outside', 'ㄴ at start AND ㄴ at the bottom (batchim).'),
    c('bt-son', 'cb-batchim', '손', 'son', 'hand', '손 씻으세요', 'Please wash your hands', 'ㅅ + ㅗ + ㄴ (final n).'),
    c('bt-mun', 'cb-batchim', '문', 'mun', 'door', '문을 열어 주세요', 'Please open the door', 'ㅁ + ㅜ + ㄴ.'),
    c('bt-san', 'cb-batchim', '산', 'san', 'mountain', '산에 올라가요', 'Climb up the mountain', 'ㅅ + ㅏ + ㄴ.'),
    c('bt-bam', 'cb-batchim', '밤', 'bam', 'night / chestnut', '좋은 밤 되세요', 'Have a good night', 'Final ㅁ closes lips with nasal hum.'),
    c('bt-bang', 'cb-batchim', '방', 'bang', 'room', '내 방이 좋아요', 'I like my room', 'Bottom ㅇ sounds like "-ng" (as in sing).'),
    c('bt-kkot', 'cb-batchim', '꽃', 'kkot', 'flower', '꽃이 예뻐요', 'The flower is pretty', 'Final ㅊ sounds like an unreleased "t" on its own!'),

    // 5. Beginner — Survival Essentials (18)
    c('s-hi', 'beg-survival', '안녕하세요', 'an-nyeong-ha-se-yo', 'Hello (polite)', '안녕하세요, 반갑습니다!', 'Hello, nice to meet you!', 'Your #1 universal greeting any time of day.'),
    c('s-thx', 'beg-survival', '감사합니다', 'gam-sa-ham-ni-da', 'Thank you (formal)', '도와주셔서 감사합니다', 'Thank you for helping', 'ㅂ before ㄴ assimilates to "m" → ham-ni-da.'),
    c('s-sry', 'beg-survival', '죄송합니다', 'joe-song-ham-ni-da', 'I’m sorry (polite)', '늦어서 죄송합니다', 'Sorry I’m late', 'Use for apologies or squeezing past someone.'),
    c('s-exc', 'beg-survival', '잠시만요', 'jam-si-man-yo', 'Excuse me / Just a sec', '잠시만요, 지나갈게요', 'Excuse me, passing through', 'Essential on crowded subways & sidewalks.'),
    c('s-yes', 'beg-survival', '네', 'ne', 'Yes / I’m listening', '네, 알겠습니다', 'Yes, understood', 'Also used as a polite backchannel "uh-huh".'),
    c('s-no', 'beg-survival', '아니요', 'a-ni-yo', 'No (polite)', '아니요, 괜찮아요', 'No, it’s okay', 'Soft and polite refusal.'),
    c('s-pls', 'beg-survival', '주세요', 'ju-se-yo', 'Please give me...', '이거 하나 주세요', 'One of these, please', 'Point + 이거 주세요 works almost everywhere!'),
    c('s-howmuch', 'beg-survival', '얼마예요?', 'eol-ma-ye-yo', 'How much is it?', '이 모자 얼마예요?', 'How much is this hat?', 'Short, natural, polite.'),
    c('s-here', 'beg-survival', '여기요!', 'yeo-gi-yo', 'Excuse me! (to staff)', '여기요, 주문할게요', 'Excuse me, we’re ready to order', 'Call a server politely without waving.'),
    c('s-wc', 'beg-survival', '화장실 어디예요?', 'hwa-jang-sil eo-di-ye-yo', 'Where is the restroom?', '실례지만 화장실 어디예요?', 'Excuse me, where is the restroom?', '화장실 = restroom, 어디예요 = where is it?'),
    c('s-ok', 'beg-survival', '괜찮아요', 'gwaen-cha-na-yo', 'It’s okay / I’m fine', '정말 괜찮아요!', 'It’s really fine!', 'Pronounced gwaen-cha-na-yo (ㅎ goes silent).'),
    c('s-idk', 'beg-survival', '잘 몰라요', 'jal mol-la-yo', 'I don’t know well', '한국어 아직 잘 몰라요', 'I don’t know Korean well yet', 'Polite way to say you’re not sure.'),
    c('s-good', 'beg-survival', '좋아요', 'jo-a-yo', 'Good / I like it', '이 노래 진짜 좋아요', 'This song is really good', 'ㅎ is silent before vowel → jo-a-yo.'),
    c('s-yum', 'beg-survival', '맛있어요', 'ma-si-sseo-yo', 'It’s delicious!', '여기 커피 진짜 맛있어요', 'The coffee here is really good', 'Literally "has taste" (맛 + 있어요).'),
    c('s-this', 'beg-survival', '이거 / 저거', 'i-geo / jeo-geo', 'This one / That one', '이거 말고 저거 주세요', 'Not this one, that one please', '이 = near me, 저 = over there.'),
    c('s-name', 'beg-survival', '이름이 뭐예요?', 'i-reu-mi mwo-ye-yo', 'What’s your name?', '저는 웬디예요', 'I’m Wendy', '이름 = name.'),
    c('s-eng', 'beg-survival', '영어 하세요?', 'yeong-eo ha-se-yo', 'Do you speak English?', '혹시 영어 하세요?', 'By any chance, do you speak English?', '혹시 softens the question nicely.'),
    c('s-bye', 'beg-survival', '안녕히 가세요', 'an-nyeong-hi ga-se-yo', 'Goodbye (to someone leaving)', '조심히 가세요!', 'Get home safe!', 'If they stay and you leave: 안녕히 계세요.'),

    // 6. Beginner — Cafe, Food & Transit (18)
    c('d-ice', 'beg-daily', '아이스 아메리카노', 'a-i-seu a-me-ri-ka-no', 'Iced Americano', '아아 한 잔 주세요', 'One iced americano, please', 'Locals shorten it to "아아" (Ah-Ah)!'),
    c('d-menu', 'beg-daily', '메뉴판', 'me-nyu-pan', 'Menu', '메뉴판 좀 주세요', 'Can we have a menu?', '판 = board / sheet.'),
    c('d-pay', 'beg-daily', '계산할게요', 'gye-san-hal-ge-yo', 'I’d like to pay', '카드로 계산할게요', 'I’ll pay by card', 'At cafes/restaurants, usually pay at the counter.'),
    c('d-togo', 'beg-daily', '포장해 주세요', 'po-jang-hae ju-se-yo', 'To go / Wrap it up', '남은 거 포장해 주세요', 'Please pack the leftovers', 'For dining in: 먹고 갈게요.'),
    c('d-sub', 'beg-daily', '지하철', 'ji-ha-cheol', 'Subway / Metro', '지하철역이 가까워요', 'The subway station is close', '지하 = underground, 철 = rail.'),
    c('d-exit', 'beg-daily', '출구', 'chul-gu', 'Exit', '3번 출구에서 만나요', 'Let’s meet at Exit 3', 'Seoul meetups almost always pick an Exit #.'),
    c('d-card', 'beg-daily', '교통카드', 'gyo-tong-ka-deu', 'Transit card (T-money)', '교통카드 충전했어요', 'I topped up my transit card', 'Tap on AND tap off on buses/subways.'),
    c('d-rec', 'beg-daily', '영수증', 'yeong-su-jeung', 'Receipt', '영수증 버려 주세요', 'Please toss the receipt', 'Staff often ask: 영수증 드릴까요?'),
    c('d-spicy', 'beg-daily', '매워요', 'mae-wo-yo', 'It’s spicy', '안 맵게 해 주세요', 'Please make it not spicy', 'From 맵다 (ㅂ irregular → 워).'),
    c('d-sweet', 'beg-daily', '달아요', 'da-ra-yo', 'It’s sweet', '너무 달지 않아요', 'It’s not too sweet', '달달하다 = pleasantly sweet.'),
    c('d-cool', 'beg-daily', '시원해요', 'si-won-hae-yo', 'Cool / Refreshing', '국물이 시원해요', 'The broth is refreshing', 'Used for cool air AND hot soup that feels soothing!'),
    c('d-warm', 'beg-daily', '따뜻해요', 'tta-tteu-tae-yo', 'Warm', '따뜻한 라떼 주세요', 'Warm latte, please', 'Double ㄸ twice!'),
    c('d-today', 'beg-daily', '오늘', 'o-neul', 'Today', '오늘 날씨 좋다', 'Today’s weather is nice', '오늘 (today) · 내일 (tomorrow) · 어제 (yesterday).'),
    c('d-tmrw', 'beg-daily', '내일', 'nae-il', 'Tomorrow', '내일 또 만나요', 'See you again tomorrow', 'Also means "tomorrow’s schedule".'),
    c('d-now', 'beg-daily', '지금', 'ji-geum', 'Right now', '지금 어디예요?', 'Where are you right now?', 'Super high-frequency time word.'),
    c('d-time', 'beg-daily', '시간', 'si-gan', 'Time / Hour', '시간 있어요?', 'Do you have time?', '한 시간 = 1 hour.'),
    c('d-friend', 'beg-daily', '친구', 'chin-gu', 'Friend (same age)', '친구랑 카페에 갔어요', 'Went to a cafe with a friend', 'In Korea, 친구 usually means same-birth-year friend.'),
    c('d-store', 'beg-daily', '편의점', 'pyeon-ui-jeom', 'Convenience store', '편의점 가자!', 'Let’s hit the convenience store!', 'GS25, CU, 7-Eleven — Korean nightlife staples.'),

    // 7. Medium — Core Verbs & Feelings (18)
    c('m-eat', 'med-verbs', '먹다', 'meok-da', 'to eat', '같이 점심 먹을래요?', 'Wanna eat lunch together?', 'Present polite: 먹어요.'),
    c('m-drink', 'med-verbs', '마시다', 'ma-si-da', 'to drink', '물 자주 마셔요', 'I drink water often', 'Present polite: 마셔요.'),
    c('m-see', 'med-verbs', '보다', 'bo-da', 'to see / watch', '주말에 영화 봤어요', 'Watched a movie on the weekend', 'Also means "to try" when paired with -아/어!'),
    c('m-hear', 'med-verbs', '듣다', 'deut-da', 'to listen / hear', '음악 듣고 있어요', 'I’m listening to music', 'ㄷ irregular: 듣다 → 들어요!'),
    c('m-speak', 'med-verbs', '말하다', 'mal-ha-da', 'to speak / talk', '천천히 말해 주세요', 'Please speak slowly', '천천히 = slowly.'),
    c('m-read', 'med-verbs', '읽다', 'ik-da', 'to read', '웹툰 매일 읽어요', 'I read webtoons every day', 'Pronounced ik-da, then il-geo-yo when vowel follows!'),
    c('m-write', 'med-verbs', '쓰다', 'sseu-da', 'to write / use / wear (hat)', '일기 써요', 'I write a diary', 'One verb, 3 everyday meanings (+ bitter!).'),
    c('m-buy', 'med-verbs', '사다', 'sa-da', 'to buy', '새 옷 샀어요', 'I bought new clothes', '사다 (buy) vs 싸다 (cheap).'),
    c('m-know', 'med-verbs', '알다 / 모르다', 'al-da / mo-reu-da', 'to know / not know', '알겠어요!', 'Got it / I understand!', 'ㄹ drops before ㄴ/ㅂ/ㅅ.'),
    c('m-tired', 'med-verbs', '피곤하다', 'pi-gon-ha-da', 'to be tired', '오늘 진짜 피곤해요', 'I’m so tired today', 'Literally fatigue-do.'),
    c('m-busy', 'med-verbs', '바쁘다', 'ba-ppeu-da', 'to be busy', '요즘 좀 바빠요', 'I’m a bit busy lately', 'ㅡ drops before vowel → 바빠요.'),
    c('m-bored', 'med-verbs', '심심하다', 'sim-sim-ha-da', 'to be bored', '심심해서 산책했어요', 'I was bored so I took a walk', 'Also means "bland" for food!'),
    c('m-happy', 'med-verbs', '행복하다', 'haeng-bok-ha-da', 'to be happy', '행복한 하루 보내세요', 'Have a happy day', 'Deep contentment; 기쁘다 = glad in the moment.'),
    c('m-worry', 'med-verbs', '걱정하다', 'geok-jeong-ha-da', 'to worry', '너무 걱정하지 마세요', 'Don’t worry too much', 'ㄱ+ㅈ tenses ㅈ → geok-jjeong.'),
    c('m-wait', 'med-verbs', '기다리다', 'gi-da-ri-da', 'to wait', '조금만 기다려 주세요', 'Please wait just a moment', '기다려요 = waiting.'),
    c('m-meet', 'med-verbs', '만나다', 'man-na-da', 'to meet', '6시에 만나요', 'Let’s meet at 6', '반가워요 = nice to meet you!'),
    c('m-like', 'med-verbs', '좋아하다', 'jo-a-ha-da', 'to like', '무슨 음식 좋아해요?', 'What food do you like?', 'Takes object particle 을/를.'),
    c('m-want', 'med-verbs', '필요하다', 'pi-ryo-ha-da', 'to need', '도움이 필요해요', 'I need help', 'Takes subject particle 이/가 (not 을/를)!'),

    // 8. Medium — A2–B1 Grammar Patterns (16)
    c('p-try', 'med-patterns', '-아/어 보다', '-a/eo bo-da', 'try doing (something)', '한번 먹어 보세요!', 'Try eating it once!', 'Softens requests and shares experiences (~해 봤어요).'),
    c('p-can', 'med-patterns', '-(으)ㄹ 수 있다', '-(eu)l su it-da', 'can / able to do', '한국어 읽을 수 있어요', 'I can read Korean', 'Negate with 없다: 할 수 없어요 (cannot).'),
    c('p-must', 'med-patterns', '-아/어야 하다', '-a/eo-ya ha-da', 'have to / must', '지금 가야 해요', 'I have to go now', 'Everyday obligation; casual: ~야 돼요.'),
    c('p-may', 'med-patterns', '-아/어도 되다', '-a/eo-do doe-da', 'may / allowed to', '사진 찍어도 돼요?', 'May I take a photo?', 'Answer: 네, 돼요! / 아니요, 안 돼요.'),
    c('p-mustnot', 'med-patterns', '-(으)면 안 되다', '-(eu)myeon an doe-da', 'must not / shouldn’t', '여기서 뛰면 안 돼요', 'You mustn’t run here', 'Polite rule / warning.'),
    c('p-want', 'med-patterns', '-고 싶다', '-go sip-da', 'want to (do)', '한국에 가고 싶어요', 'I want to go to Korea', 'For 3rd person ("she wants to"), use -고 싶어 해요.'),
    c('p-will', 'med-patterns', '-(으)ㄹ게요', '-(eu)l-ge-yo', 'I’ll (do it for you)', '제가 먼저 갈게요', 'I’ll head out first', 'Promise or spontaneous decision involving the listener.'),
    c('p-because', 'med-patterns', '-(으)니까', '-(eu)ni-kka', 'because / since (reason)', '비 오니까 우산 챙겨요', 'Since it’s raining, grab an umbrella', 'Great before suggestions & commands!'),
    c('p-but', 'med-patterns', '-는데 / -(으)ㄴ데', '-neun-de', 'background / "and/but..."', '맛있는데 좀 비싸요', 'It’s delicious, though a bit pricey', 'The most natural Korean sentence connector.'),
    c('p-before', 'med-patterns', '-기 전에', '-gi jeon-e', 'before (doing)', '자기 전에 물 마셔요', 'I drink water before sleeping', 'Always attaches directly to verb stem!'),
    c('p-after', 'med-patterns', '-(으)ㄴ 후에', '-(eu)n hu-e', 'after (doing)', '밥 먹은 후에 커피 마셔요', 'I drink coffee after eating', 'Often paired with 다음에.'),
    c('p-seem', 'med-patterns', '-(으)ㄹ 것 같다', '-(eu)l geot gat-da', 'I think / seems like', '내일 비 올 것 같아요', 'I think it’ll rain tomorrow', 'Polite, non-pushy way to state opinions.'),
    c('p-ing', 'med-patterns', '-고 있다', '-go it-da', 'currently doing (-ing)', '지금 공부하고 있어요', 'I’m studying right now', 'Continuous action in progress.'),
    c('p-in-order', 'med-patterns', '-(으)러 가다', '-(eu)reo ga-da', 'go in order to', '밥 먹으러 가요', 'Going to go eat', 'Only used with movement verbs like 가다/오다!'),
    c('p-dont', 'med-patterns', '-지 마세요', '-ji ma-se-yo', 'please don’t...', '잊어버리지 마세요', 'Please don’t forget', 'Polite negative request.'),
    c('p-only', 'med-patterns', '-만', '-man', 'only / just', '물만 마셨어요', 'I only drank water', 'Replaces 은/는/이/가/을/를 cleanly.'),

    // 9. Advanced — Natural Conversation & Nuance (16)
    c('a-real', 'adv-natural', '진짜요?', 'jin-jja-yo', 'For real? / Seriously?', '진짜요? 믿기지 않아요!', 'Seriously? I can’t believe it!', 'Most natural reaction word in Korean.'),
    c('a-daebak', 'adv-natural', '대박!', 'dae-bak', 'No way! / Epic! / Huge hit!', '와, 이거 완전 대박이다', 'Whoa, this is totally awesome', 'Works for good news OR shocking surprises.'),
    c('a-eotteoke', 'adv-natural', '어떡해', 'eo-tteo-kae', 'Oh no, what do we do?', '비 오는데 어떡해!', 'It’s raining, what do we do!', 'Short for 어떻게 해.'),
    c('a-seolma', 'adv-natural', '설마', 'seol-ma', 'No way / Don’t tell me...', '설마 벌써 다 먹었어?', 'Don’t tell me you already ate it all?', 'Used when hoping something isn’t true.'),
    c('a-well', 'adv-natural', '글쎄요', 'geul-sse-yo', 'Hmm, let me think / Not sure', '글쎄요, 잘 모르겠는데요', 'Hmm, I’m not really sure', 'Soft, polite hesitation.'),
    c('a-anyway', 'adv-natural', '아무튼', 'a-mu-teun', 'Anyway / Anyhow', '아무튼 고마워요!', 'Anyway, thanks!', 'Casual cousin: 어쨌든.'),
    c('a-honest', 'adv-natural', '솔직히', 'sol-ji-ki', 'Honestly / To be frank', '솔직히 좀 힘들었어요', 'Honestly, it was a bit tough', 'ㅎ+ㄱ → ki.'),
    c('a-justintime', 'adv-natural', '마침', 'ma-chim', 'Just in time / Coincidentally', '마침 저도 가려던 참이었어요', 'Coincidentally, I was just about to go too', 'Native-level transition word.'),
    c('a-perf', 'adv-natural', '딱 좋다', 'ttak jo-ta', 'Just right / Hits the spot', '이 온도가 딱 좋아요', 'This temperature is just right', '딱 = exact, spot-on.'),
    c('a-nunchi', 'adv-natural', '눈치 (가 빠르다)', 'nun-chi', 'Social awareness / reading the room', '눈치가 정말 빠르네요', 'You read the room so fast', 'Core Korean cultural concept.'),
    c('a-mood', 'adv-natural', '기분 전환', 'gi-bun jeon-hwan', 'Refresh / change of pace', '산책으로 기분 전환했어요', 'Refreshed my mood with a walk', 'Great everyday phrase.'),
    c('a-tip', 'adv-natural', '꿀팁', 'kkul-tip', 'Life hack / Golden tip', '생활 꿀팁 공유해요', 'Sharing a life hack', '꿀 (honey) + 팁 (tip) = sweet pro tip!'),
    c('a-godsaeng', 'adv-natural', '갓생', 'gat-saeng', 'Productive, intentional life', '오늘도 갓생 살자!', 'Let’s live a productive day today too!', 'God + 인생 (life). Huge with Korean teens/20s.'),
    c('a-sohwak', 'adv-natural', '소확행', 'so-hwak-haeng', 'Small but certain happiness', '아침 커피가 내 소확행이에요', 'Morning coffee is my little joy', '소소하지만 확실한 행복.'),
    c('a-ment', 'adv-natural', '멘붕', 'men-bung', 'Mental breakdown / mind-blown', '시험 보고 완전 멘붕 왔어요', 'Totally panicked after the exam', '멘탈 붕괴 shortened.'),
    c('a-flex', 'adv-natural', '완전 취향 저격', 'chwi-hyang jeo-gyeok', 'Right up my alley / My exact taste', '이 카페 내 취향 저격이야', 'This cafe hits my exact taste', 'Literally "taste sniper"!'),

    // 10. Advanced — Idioms & Real Street Signs (16)
    c('i-pull', 'adv-idioms', '당기세요', 'dang-gi-se-yo', 'PULL (door sign)', '문 열 때 당기세요', 'Pull to open the door', 'Opposite: 미세요 (PUSH).'),
    c('i-push', 'adv-idioms', '미세요', 'mi-se-yo', 'PUSH (door sign)', '세게 미세요', 'Push firmly', 'From 밀다 (ㄹ drops before 세요).'),
    c('i-hours', 'adv-idioms', '영업시간', 'yeong-eop-si-gan', 'Business hours', '영업시간: 10:00 ~ 22:00', 'Open 10am to 10pm', 'Also watch for 브레이크 타임 (break time).'),
    c('i-inuse', 'adv-idioms', '사용 중', 'sa-yong jung', 'In use / Occupied', '현재 사용 중입니다', 'Currently in use', 'Opposite: 비어 있음 (Vacant).'),
    c('i-noentry', 'adv-idioms', '출입금지', 'chul-ip-geum-ji', 'Do not enter / Staff only', '관계자 외 출입금지', 'Authorized personnel only', '금지 = prohibited.'),
    c('i-cake', 'adv-idioms', '식은 죽 먹기', 'si-geun juk meok-gi', 'A piece of cake', '그 정도는 식은 죽 먹기지', 'That much is a piece of cake', 'Literally "eating cooled porridge".'),
    c('i-blink', 'adv-idioms', '눈 깜짝할 사이', 'nun kkam-jjak-hal sa-i', 'In the blink of an eye', '방학이 눈 깜짝할 사이에 끝났어요', 'Break ended in the blink of an eye', '눈 깜짝 = eye blink.'),
    c('i-twobirds', 'adv-idioms', '일석이조', 'il-seok-i-jo', 'Two birds with one stone', '걸으면 건강도 챙기고 일석이조예요', 'Walking saves money & boosts health — two birds!', 'One stone, two birds (一石二鳥).'),
    c('i-start', 'adv-idioms', '시작이 반이다', 'si-ja-gi ba-ni-da', 'Well begun is half done', '일단 해 봐요, 시작이 반이에요', 'Just try it — starting is half the battle', 'Literally "the start is half".'),
    c('i-words', 'adv-idioms', '가는 말이 고와야 오는 말이 곱다', 'ga-neun ma-ri...', 'Speak kindly to hear kindness back', '서로 존중해요, 가는 말이 고와야 오는 말이 곱죠', 'Respect each other — kindness returns kindness', 'Classic Korean proverb.'),
    c('i-shy', 'adv-idioms', '낯을 가리다', 'na-cheul ga-ri-da', 'to be shy with strangers', '처음엔 낯을 좀 가려요', 'I’m a bit shy around new people at first', 'Literally "screen faces".'),
    c('i-decide', 'adv-idioms', '마음을 먹다', 'ma-eu-meul meok-da', 'to make up one’s mind', '올해는 매일 공부하기로 마음먹었어요', 'I resolved to study every day this year', 'Literally "eat one’s mind".'),
    c('i-care', 'adv-idioms', '신경 쓰다', 'sin-gyeong sseu-da', 'to care / mind / pay attention', '너무 신경 쓰지 마', 'Don’t sweat it / Don’t mind it', 'Literally "use nerves".'),
    c('i-bother', 'adv-idioms', '귀찮다', 'gwi-chan-ta', 'can’t be bothered / annoying', '요리하기 귀찮아서 시켜 먹었어요', 'Too lazy to cook so I ordered delivery', 'Every Korean’s daily mood word.'),
    c('i-unfair', 'adv-idioms', '억울하다', 'eo-gul-ha-da', 'to feel wronged / unfair', '내가 한 거 아닌데 억울해요', 'I didn’t do it — it’s so unfair!', 'Classic K-drama emotion with no exact 1-word English twin.'),
    c('i-proud', 'adv-idioms', '뿌듯하다', 'ppu-deut-ha-da', 'to feel proud / fulfilled', '다 끝내니까 뿌듯하네요', 'Feels so fulfilling now that it’s done', 'Warm, quiet self-pride after effort.')
  ];

  const MINIMAL_PAIRS = [
    { prompt: 'Which means "bread"?', a: { ko: '빵', sub: 'ppang' }, b: { ko: '방', sub: 'bang (room)' }, answer: 'a' },
    { prompt: 'Which means "daughter"?', a: { ko: '달', sub: 'dal (moon)' }, b: { ko: '딸', sub: 'ttal' }, answer: 'b' },
    { prompt: 'Which means "to buy"?', a: { ko: '사다', sub: 'sada' }, b: { ko: '싸다', sub: 'ssada (cheap)' }, answer: 'a' },
    { prompt: 'Which means "PULL"?', a: { ko: '미세요', sub: 'push' }, b: { ko: '당기세요', sub: 'pull' }, answer: 'b' },
    { prompt: 'Which means "I have to go"?', a: { ko: '가야 해요', sub: 'must go' }, b: { ko: '가고 싶어요', sub: 'want to go' }, answer: 'a' },
    { prompt: 'Which vowel says "oh" (↑)?', a: { ko: 'ㅜ', sub: 'u (down)' }, b: { ko: 'ㅗ', sub: 'o (up)' }, answer: 'b' },
    { prompt: 'Which is "cooked rice / meal"?', a: { ko: '밥', sub: 'bap' }, b: { ko: '밤', sub: 'bam (night)' }, answer: 'a' },
    { prompt: 'Which means "It’s okay"?', a: { ko: '감사합니다', sub: 'thank you' }, b: { ko: '괜찮아요', sub: 'it’s okay' }, answer: 'b' }
  ];

  // Adaptive 6-question optional placement quiz
  const PLACEMENT_QUESTIONS = [
    {
      id: 'q1',
      prompt: 'Which vowel sounds like "ah" (vertical line, tick right)?',
      ko: 'ㅏ vs ㅓ',
      options: [
        { label: 'ㅏ', correct: true },
        { label: 'ㅓ', correct: false },
        { label: 'ㅜ', correct: false },
        { label: 'Not sure yet', correct: false }
      ],
      weight: 1
    },
    {
      id: 'q2',
      prompt: 'Read this Korean loanword:',
      ko: '커피',
      options: [
        { label: 'coffee', correct: true },
        { label: 'cookie', correct: false },
        { label: 'camera', correct: false },
        { label: 'Can’t read Hangul yet', correct: false }
      ],
      weight: 1
    },
    {
      id: 'q3',
      prompt: 'What does "물 좀 주세요" mean?',
      ko: '물 좀 주세요',
      options: [
        { label: 'Some water, please', correct: true },
        { label: 'Where is the exit?', correct: false },
        { label: 'How much is it?', correct: false },
        { label: 'Not sure', correct: false }
      ],
      weight: 2
    },
    {
      id: 'q4',
      prompt: 'Choose the right meaning for "지금 가야 해요":',
      ko: '지금 가야 해요',
      options: [
        { label: 'I have to go now', correct: true },
        { label: 'I went yesterday', correct: false },
        { label: 'I want to eat now', correct: false },
        { label: 'Not sure', correct: false }
      ],
      weight: 2
    },
    {
      id: 'q5',
      prompt: 'Which door sign tells you to PULL?',
      ko: '출입문',
      options: [
        { label: '당기세요', correct: true },
        { label: '미세요', correct: false },
        { label: '사용 중', correct: false },
        { label: 'Not sure', correct: false }
      ],
      weight: 3
    },
    {
      id: 'q6',
      prompt: 'What does "식은 죽 먹기" mean?',
      ko: '식은 죽 먹기',
      options: [
        { label: 'A piece of cake (super easy)', correct: true },
        { label: 'Speak kindly', correct: false },
        { label: 'In the blink of an eye', correct: false },
        { label: 'Not sure', correct: false }
      ],
      weight: 3
    }
  ];

  function scorePlacement(selectedTier, correctCount) {
    // Narrow down the exact starting sub-stage based on quiz accuracy + chosen tier
    if (correctCount <= 1) return { tier: 'complete_beginner', stageId: 'cb-vowels' };
    if (correctCount === 2) return { tier: 'complete_beginner', stageId: 'cb-blocks' };
    if (correctCount === 3) return { tier: 'beginner', stageId: 'beg-survival' };
    if (correctCount === 4) return { tier: 'medium', stageId: selectedTier === 'advanced' ? 'med-patterns' : 'med-verbs' };
    if (correctCount === 5) return { tier: 'medium', stageId: 'med-patterns' };
    return { tier: 'advanced', stageId: 'adv-natural' };
  }

  function getStage(stageId) {
    return STAGES.find(function (s) { return s.id === stageId; }) || STAGES[0];
  }

  function getTier(tierId) {
    return TIERS.find(function (t) { return t.id === tierId; }) || TIERS[0];
  }

  function getCardsForStage(stageId) {
    return CARDS.filter(function (item) { return item.stage === stageId; });
  }

  function getCardById(cardId) {
    return CARDS.find(function (item) { return item.id === cardId; }) || null;
  }

  function explainCard(card) {
    if (!card) return [];
    const stage = getStage(card.stage);
    const tier = getTier(stage.tier);
    const ko = String(card.ko || '');

    const registerMap = {
      'cb-vowels': 'Hangul Vowel (Jamo)',
      'cb-consonants': 'Hangul Consonant (Jamo)',
      'cb-blocks': 'Starter Syllable Block / Loanword',
      'cb-batchim': 'Tense Consonant / Final Batchim',
      'beg-survival': 'Polite Everyday Survival (~요 / ~습니다)',
      'beg-daily': 'Daily Cafe, Food & Transit Vocab',
      'med-verbs': 'Core Action / Feeling Verb',
      'med-patterns': 'A2–B1 Sentence Connector / Grammar',
      'adv-natural': 'Natural Conversation & Youth Slang',
      'adv-idioms': 'Public Sign / Idiom & Nuanced B1–B2'
    };

    const soundRules = [];
    if (/[ㄲㄸㅃㅆㅉ]/.test(ko)) soundRules.push('Contains a tense double consonant — hold tension briefly with zero breath puff.');
    if (/[ㅋㅌㅍㅊ]/.test(ko)) soundRules.push('Contains an aspirated consonant — release a strong puff of air.');
    if (/시/.test(ko)) soundRules.push('ㅅ before ㅣ softens toward "sh" (shi).');
    if (/ㅇ/.test(ko)) soundRules.push('ㅇ is silent at the start of a syllable, and "-ng" at the bottom.');
    if (/합니다|습니다/.test(ko)) soundRules.push('ㅂ before ㄴ assimilates to an "m" sound (-mnida).');
    if (/[가-힣]/.test(ko)) {
      const parts = decomposeHangul(ko);
      const hasBatchim = parts.some(function (p) { return Boolean(p.T); });
      if (hasBatchim) soundRules.push('Includes a bottom consonant (받침 batchim) that closes the syllable cleanly.');
    }
    if (soundRules.length === 0) {
      soundRules.push('Read each syllable block left-to-right, top-to-bottom with even rhythm.');
    }

    const parts = decomposeHangul(ko);
    const jamoSummary = parts.length
      ? parts.map(function (p) {
          return p.isBlock
            ? (p.ch + ' = ' + p.L + ' + ' + p.V + (p.T ? ' + ' + p.T : ''))
            : (p.ch + ' (single Jamo)');
        }).join(' · ')
      : 'Pattern / structure card';

    const comments = [
      {
        stamp: '뜻',
        tag: registerMap[card.stage] || tier.label,
        title: 'Meaning',
        body: '"' + card.en + '" — ' + tier.label + ' · ' + stage.title + '.'
      },
      {
        stamp: '음',
        tag: card.rom,
        title: 'Pronunciation',
        body: soundRules.join(' '),
        speakText: card.ko
      },
      {
        stamp: '글',
        tag: parts.length + ' unit' + (parts.length === 1 ? '' : 's'),
        title: 'Letter Breakdown',
        body: jamoSummary,
        parts: parts
      }
    ];

    if (card.ex || card.tip) {
      comments.push({
        stamp: '예',
        tag: 'Example',
        title: 'In Context',
        body: (card.ex ? card.ex + (card.exEn ? ' (' + card.exEn + ')' : '') + '. ' : '') + (card.tip || '')
      });
    }

    return comments;
  }

  global.SseukCurriculum = {
    TIERS: TIERS,
    STAGES: STAGES,
    CARDS: CARDS,
    MINIMAL_PAIRS: MINIMAL_PAIRS,
    PLACEMENT_QUESTIONS: PLACEMENT_QUESTIONS,
    decomposeHangul: decomposeHangul,
    scorePlacement: scorePlacement,
    getStage: getStage,
    getTier: getTier,
    getCardsForStage: getCardsForStage,
    getCardById: getCardById,
    explainCard: explainCard
  };
})(window);
