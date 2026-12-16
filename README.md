# Sseuk (쓱)

TikTok-style Korean doomscrolling & FSRS-6 Anki PWA — from **Hangul letters & syllable blocks** to **daily conversation, A2–B1 patterns, texting slang, and street idioms**.

- **Live App**: https://wwwwendy-ho.github.io/Sseuk/

## Core Experience
- **Adaptive FYP Scroll Engine**: Just-in-time infinite queue with an 80/20 confidence wave, variable-interval challenges, implicit dwell/hesitation detection, Confusion-Pair Radar duels, and **Real-World "Wild Read"** Korean sign & chat cards.
- **Theme-Reactive Backgrounds & Combo Audio**: Ascending pentatonic Web Audio chimes, subtle swipe/flip tactile ticks, and living Canvas 2D scenes that pulse with your streak.
- **Anki Mode**: 21-weight FSRS-6 spaced repetition with a calm frosted `Show Answer` button and color-coded rating buttons (`Again` dark crimson, `Hard` orange-red, `Good` emerald green, `Easy` gold & sparkly) with live interval previews.
- **3-Choice Onboarding & Placement**: Instant start (*"Can you read Korean letters?"* → **Start from zero (Hangul)**, **I know the basics**, or **Find my level (30s quiz)**).

## Curriculum & Native Audio
- **224 Curated Cards across 11 Stages**: Basic Vowels → Basic Consonants → **Syllable Bits** (`사`, `서`, `국`, etc.) → First Words & Loanwords → Batchim & Double Consonants → Survival Essentials → Daily Life → Core Verbs → A2–B1 Patterns → Texting & K-Drama Slang → Street Signs & Idioms.
- **Native Korean Audio**: 224 pre-generated neural Korean MP3 clips (`ko-KR-SunHiNeural` in `audio/`) with automatic `speechSynthesis` fallback.
- **Spoken Pronunciation & Reading Checkpoints**: Spoken-Korean pronunciation brackets (e.g. `[감사함니다]`) and a 4-dot **Checkpoints** progress bar (`Guided` → `Hints` → `Hangul` → `Solo`) inside **Progress** so learners transition smoothly to reading pure Korean.

## Generalized Custom Decks & 18 Languages
- **My Decks (Any Subject or Language)**: Create custom flashcard decks (medicine, coding, trivia, or any language) with full `{{c1::cloze}}` deletion support, vertical Scroll mode, and 4-button FSRS-6 Anki scheduling.
- **100% Offline Import & Export**: Import and export real **Anki `.apkg` packages** (via client-side `sql.js` WebAssembly + `fzstd` `.anki21b` support), **CSV / TSV / `.txt` spreadsheets**, and **JSON** backups right in your browser.
- **18 Language Profiles & Tailored Drills**: Labeled in both English and native scripts (including **Chinese (Simplified) · 简体中文** and **Chinese (Traditional) · 繁體中文**), each with bespoke interactive drills (Hangul Block Builder, Devanagari Matra Builder, Chinese 4-Tone Contour Picker, Arabic 3-Letter Root Explorer, Spanish/French/German/Italian Article & Gender Snap, Turkish Vowel Harmony, and more).

## 36 Customizable Themes
- **18 Living Animated Scenes**: 60fps Canvas 2D scenes including `Seoul Snow`, `Marine Reef`, `Cherry Wind`, `Koi Pond`, `Sky Lanterns`, `Autumn Leaves`, `Northern Lights`, `Firefly Woods`, `Neon Rain`, `Shooting Stars`, `Pastel Clouds`, `Meadow Wings`, `Rainy Cafe`, `Dandelion`, `Deep Biolume`, `Campfire`, `Night River`, and `Misty Bamboo`.
- **10 Craft & Paper Textures**: `Warm Paper`, `Cedar Wood`, `Pale Pine`, `Jade Tile`, `Lattice Slate`, `Charcoal Linen`, `Blush Paper`, `Terracotta`, `Sage Paper`, and `Draft Grid`.
- **8 Mood Palettes**: `Basalt`, `Twilight`, `Deep Cove`, `Oat Latte`, `Lilac Mist`, `Mulberry`, `Forest Moss`, and `5mm Grid`.

## Progress, Streaks & Offline Mode
- **Progress Sheet**: Real calendar-day streaks, 7-day activity chart, deck mastery breakdown, 4-dot Checkpoint progression, and **1-tap Export / Import** (`SSEUK1:...`) backup codes so iPhone Home Screen users never lose their FSRS history.
- **Airplane-Mode Ready PWA**: Installable on iOS Safari & Android Chrome; caches the full app shell plus all **224 native Korean MP3 clips** (`sseuk-audio-v1` with iOS Safari byte-range `206` support) and shows live offline readiness under **Progress → Activity & Backup**.

## Development & Testing
```bash
# Run Playwright multi-viewport, alignment, audio & theme tests
node test/sseuk_test.js

# Regenerate neural Korean MP3 clips (requires uv + edge-tts)
uv run --with edge-tts python3 tools/gen_audio.py
```
