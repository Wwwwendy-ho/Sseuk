# Sseuk (쓱)

TikTok-style Korean doomscrolling & FSRS-6 Anki PWA — from **Hangul letters & syllable blocks** to **daily conversation, A2–B1 patterns, texting slang, and street idioms**.

- **Live App**: https://wwwwendy-ho.github.io/Sseuk/

## Core Experience
- **TikTok-Style Autoplay & Minimal-Input Scroll Engine**: Audio plays immediately as each card snaps into view (next-2-slides pre-buffering, zero lag during fast flicks), while periodic active quizzes (`650ms` auto-advance on win) verify active reading without self-grading fatigue.
- **Adaptive FSRS-6 Brain**: Ranks cards by live Retrievability `R(t)` (`0.65–0.90` desirable-difficulty band + cooling-down pre-warm), enforces an idle-safe dwell clock + `<450ms` skim floor, spaces confusable Hangul twins (`Sibling Interference Spacing`), activates **Leech Rescue** (`0.75×` slow audio + tips) at `4+` lapses, and adjusts hint fade per card.
- **Theme-Reactive Backgrounds & Combo Audio**: Ascending pentatonic Web Audio chimes, distinct haptic signatures, and living Canvas 2D scenes that pulse with your streak.
- **Anki Mode**: 21-weight FSRS-6 spaced repetition with `KO → EN` / `EN → KO` flip, frosted `Show Answer`, and color-coded rating buttons with live interval previews.
- **3-Choice Onboarding & Placement**: Instant start (*"Can you read Korean letters?"* → **Start from zero (Hangul)**, **I know the basics**, or **Find my level (30s quiz)**).

## Curriculum, Library & Native Audio
- **224 Curated Korean Cards + Expanding Library**: Cards unlock into your **Library** as you encounter them, complete with search + persistent **Search History** and an interactive **Hangul Chart** (clickable consonants, vowels, and live syllable combiner).
- **Rich Notes**: Shows **Hangul (한글) letter names** (e.g. `ㄱ giyeok (기역)`), **Casual (`반말`)** equivalents with native audio, **Related Words** webs, spoken-Korean pronunciation brackets (`[감사함니다]`), and optional mic shadowing.
- **Native Neural Audio**: 224 Korean MP3 clips (`audio/`) + 128 extra native MP3s (`audio/extra/`) for Korean casual forms and **4×20 Starter Decks** (`Japanese`, `Mandarin`, `Spanish`, `French`) with automatic `speechSynthesis` fallback.

## 18 Languages × 3 Learner Levels & Custom Decks
- **Unified `Languages` Tab (Korean Default)**: Opens on **Korean · 한국어** with its full 11-stage curriculum and Checkpoint system, with a 1-tap `Switch (18)` picker inside the same tab.
- **54 Level-Tailored Language Drills**: Every one of the 18 languages (labeled in both English and native scripts, including **Chinese (Simplified) · 简体中文** and **Chinese (Traditional) · 繁體中文**) features dedicated interactive drills for **Beginner**, **Intermediate**, and **Advanced** learners (e.g. Hangul/Kana/Devanagari/Affix/Harmony Builders, Measure Words, Particles, Case Slots, Chengyu, Keigo, Spoken vs Formal Bridges).
- **My Decks + Offline `.apkg` / CSV / JSON**: Create custom language flashcard decks with `{{c1::cloze}}` support, or import & export real **Anki `.apkg` packages** (client-side `sql.js` WASM + `fzstd`), **CSV/TSV**, and **JSON** 100% offline.

## 36 Backgrounds: 28 Culturally Custom + 8 Consistent Universal
- **Stylized Circular Themes Emblem**: Tap the circular **Themes** painter's palette emblem on the right rail (`Tricky`, `Notes`, `Review`, `Drill`, `Themes`) to open the fixed-height, zero-twitch Backgrounds menu (`Scenes (18)` | `Craft (10)` | `Mood (8)`).
- **28 Culturally Custom & Visually Distinct Backgrounds**: Adapt both their name and their **actual rendered visuals, sky gradients, landmarks, leaf shapes, lantern silhouettes, and palettes** to the language you are studying (e.g. `Seoul Snow` Namsan Tower vs `Sapporo Snow` gabled roofs vs `Harbin Snow` ice spires vs `Sierra Nevada` twilight; `Ginkgo Leaves` fan leaves vs `Kyoto Momiji` crimson maple vs `Retiro Autumn` ochre leaves; `Han River` vs `Sumida River` vs `La Seine` vs `Grand Canal` vs `Guadalquivir`).
- **8 Consistent Universal Backgrounds (~22%)**: `Northern Lights`, `Shooting Stars`, `Pastel Clouds`, `Deep Biolume`, `Charcoal Linen`, `Draft Grid`, `Lilac Mist`, and `5mm Grid` stay identical across all languages.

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
