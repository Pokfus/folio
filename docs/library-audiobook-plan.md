# The Library as audiobooks — plan (Dec 2026)

**Status: a plan, not built.** Asked for on 2026-12-03: a read-aloud system for the Library's texts, in which a
reader can pause, jump forward and back, and start from any sentence; foreign words (a Chinese name in an English
translation) are pronounced correctly; and quality, simplicity and intuitiveness come first. The UI designs are in
`docs/mockups/library-audiobook/` (five pages and screenshots, `README.md` there). Nothing here changes the site
until a phase is built.

Measured on the shelf (2026-12-03): 106 English texts, ~103 million characters, which is **about 1,900 hours** of
narration at ~900 characters a minute (median book ~9 h; the Summa ~267 h, Livy ~94 h, the King James Bible ~93 h).
24 original-language files: 17 Greek, 15 Latin, 6 Chinese, 3 Sanskrit, 3 French, 1 Italian, 1 Old French, 1 Old
English, 1 Middle English.

---

## 1. What the reader gets (the short version)

- A **🎧 Listen** pill in the reader's top bar, beside 中文 and Aa. One press starts reading **at the sentence at
  the eye line** (a third of the way down, where `S.reading` already samples the place) and opens **the dock**: one
  slim player at the foot of the page (design 1).
- **The sentence being read is lit** and what has been read goes quiet. The page **follows the voice**. When the
  reader scrolls away, following stops and a **↑ Back to the voice** chip appears. Nothing pulls the page back
  without a tap.
- **Jump**: ↺ / ↻ step one sentence; held down, one paragraph. ⏮ / ⏭ change chapter. The paragraph-segmented bar is
  the scrubber, and dragging it previews the sentence under the thumb (design 4).
- **Start anywhere**: while listening, **tap any sentence** to move the voice there. With the player closed,
  long-press or select text and choose **▶ Read from here** (first item of the existing selection menu). On a
  desktop, hovering shows a ▶ in the margin (design 2).
- **Keys**: Space play/pause, `[` `]` sentence, `⇧[` `⇧]` paragraph, `F` follow. **← / → keep changing chapter**,
  as they do now.
- **Resume listening** on the Desk and in the book's menu; listening moves the same reading place that reading
  does, so a phone and a laptop agree.
- **Names said properly**: *Dong Zhuo*, *Wu Chiung*, *Hsî*, *Kaunteya* are read the way a scholar of the field
  would say them in English. A reader can tap a name to see and hear how it is said (design 5).
- The rest is in one sheet: speed, sleep timer, voice, English / original / alternate (design 4), plus a
  **stage** for pocket listening on a phone and an **outline** of paragraphs on a desktop (design 3).

## 2. The designs

| # | page | what it settles | verdict |
|---|---|---|---|
| 1 | `a-1-dock.html` | the base: dock, lit sentence, paragraph scrubber, follow + "Back to the voice", the phone's mini-strip | **build** |
| 2 | `a-2-anywhere.html` | the three ways to start from a sentence; the desktop margin ▶; the *margin conductor* (a pause/step cluster that rides beside the voice) as an alternative to the dock; the keys | **build** tap, menu and margin ▶; offer the conductor as a setting later, if asked for |
| 3 | `a-3-stage.html` | the phone's full-screen stage (big sentence, swipe = step, tap = pause); the desktop outline panel | **build** the stage in phase 1; the outline in phase 2 |
| 4 | `a-4-player.html` | the full sheet (scrubber with preview, speed, sleep, read English / 中文 / alternate); the desktop ⋯ popover | **build** |
| 5 | `a-5-pronunciation.html` | the name card (spelling system, respelling, IPA, both voices, "Sounds wrong?"); Voice & pronunciation settings; Resume listening on the Desk | **build** the settings and Resume in phase 1; the card in phase 2 |

The principle behind all five is that **the text is the interface**. The sentence is the unit for highlighting,
stepping, tapping and resuming, so the reader never sees a time code they would have to map back onto the page.
Every control on the strip is needed to listen; everything else is one level down in the sheet.

## 3. Engines: two tiers behind one player

### Tier 1: the device voice (every book, from the first release)

The Web Speech API (`speechSynthesis`), which the dormant read-aloud block in `app.js` already drives (voice
scoring in `ttsPickVoice`, the silent-device note `ttsSilentNote`). It has no cost and no files, and its quality
depends on the device: Edge's and Chrome's "Natural" voices and Apple's "Enhanced" voices are good, while a bare
Linux or Android WebView voice is poor.

How it is used (and why):

- **One utterance per sentence**, with the next one queued just before the current one ends. Short utterances avoid
  Chrome's cut-out on long text (the reason for `ttsChunks`) and give an exact sentence event without relying on
  `boundary` events, which network voices do not fire. A sentence over ~300 characters (the Summa, Hooker) is
  split at `;` / `:` for the engine but stays **one sentence** for stepping and highlighting.
- **Pause is cancel-and-remember**: resume restarts the current sentence. `speechSynthesis.pause()` is unreliable
  on Android and some Chrome builds, and a restarted sentence is also what a listener wants after a pause.
- **Word highlight** only where the voice fires `boundary` events. Otherwise the highlight stays on the sentence.
- **Honest limit:** most phones stop speech synthesis when the screen locks or the tab is backgrounded. The UI says
  so once, in Voice settings ("The device voice may stop when the screen is off; Studio narration keeps going").

### Tier 2: Studio narration (baked, book by book)

Neural TTS rendered **offline** by a `.claude/` generator, like `build-tts.js` does for cards today, and played as
audio files. The same voice is heard on every device, playback works with the screen off and from lock-screen and
headphone controls (Media Session API), offline saving is possible, and IPA overrides make pronunciation exact (§4).

- **Engine: a blind listening test decides.** The candidates are **Kokoro-82M** (Apache-2.0; English, Mandarin,
  French and Italian voices; accepts inline phoneme overrides) and **Piper** (already in `build-tts.js`; voices
  CC BY 4.0, as recorded there). Three passages go through both: Brewitt-Taylor's dialogue, Legge's verse and a
  Summa article. The owner picks by ear. As `build-tts.js` did for Piper, each voice's training-data licence is
  checked before it ships, and the generator's libraries never ship (CLAUDE.md, vendored libraries).
- **Output per chapter**: one audio file and one small timings file (`{ v, hash, s: [startMs…], w?: […] }`, the
  start of every sentence and, where the engine yields durations, of every word). The `hash` is the chapter's
  spoken text. On a mismatch (a re-import, an emendation) that chapter **falls back to the device voice**, the
  rule `bakedUrl` already applies to cards.
- **Size and hosting.** ~1,900 h is roughly **20–35 GB** depending on codec (Opus ~24 kbps mono vs AAC ~40 kbps;
  the codec is chosen after testing iOS Safari in the pilot). That cannot go on Cloudflare Pages (20,000 files and
  25 MiB a file per deployment) or into a 0.5 GB git repository. Proposal: a **Cloudflare R2 bucket** on the
  owner's domain (e.g. `audio.folio.study`). R2 has no egress fee, and storage of this size costs a few dollars a
  month at R2's published rate. The CSP already allows `media-src https:` for the audio. The timings files need a
  `connect-src` entry for that host, **or** they ship in the repo (a few KB a chapter). **Owner decision** (§9).
- **Order**: the most-opened books (`book_stats.opens`) and the short ones first; the Summa last. A book's narrators
  appear in the Voice list only once that book is baked (design 5).
- **Bake cost** is measured in the pilot, not guessed here.

### Considered and rejected

- **Neural TTS in the browser** (a vendored ONNX/WASM model). The CSP's `script-src 'self'` would need
  `'wasm-unsafe-eval'`, which CLAUDE.md says never to relax. It also means an ~80 MB model download per device and
  a battery cost.
- **A cloud TTS API at runtime**: a remote dependency, an API key in a static site, and a cost for every listen.
- **A cloud TTS API at build time**: top quality, but at typical neural-voice list prices the whole shelf is a
  four-figure sum, and the providers' terms on redistributing output vary. It stays an option for a few flagship
  books if the owner wants it, behind the same file format.

## 4. Foreign words: pronounced, not guessed

### What "correct" means in an English narration

- **Latin and Greek names keep the traditional English pronunciation** (Caesar as SEE-zer, Thucydides as
  thew-SID-ih-deez). That is how an English reader of Livy or Plutarch says them, and English engines mostly
  already do it. The lexicon only fixes the misreads it finds.
- **Chinese, Sanskrit, Japanese, Egyptian and other names with no settled English form are said as close to the
  source language's sounds as an English voice can get**, without tones or vowel length. Here the engines fail
  badly. Read as English spelling, *Zhou* comes out as "zoo", *Xie* as letters, *Qiu* as "kyoo", and Legge's
  *Hsî* and *Thang* are nonsense.
- **A spelling is said as the name it stands for.** Wade–Giles *Wu Chiung* is pinyin *Wu Qiong* ("woo chyoong");
  Legge's *Hsî* is *Xi*. The shelf mixes systems: the Three Kingdoms text has pinyin *Dong Zhuo* beside Wade–Giles
  *Wu Chiung*, and Legge uses his own *Sacred Books of the East* romanization.
- **Tones are not attempted on an English voice.** They are honestly absent, and the name card says so ("Chinese
  tones need the Chinese voice"). An opt-in **Names in their own voice** setting (device tier) speaks each Chinese
  name with the Chinese voice. It is off by default because switching voices leaves audible gaps.

### The pipeline (build-time, like the book importer)

1. **Declare.** `.claude/book-pron.json` gives each book its romanization systems, e.g.
   `"three-kingdoms": { "systems": ["pinyin", "wade-giles"] }`, `"classic-of-poetry": { "systems": ["legge-sbe"] }`,
   `"bhagavad-gita": { "systems": ["iast", "anglo-sanskrit"] }`. Systems are only ever declared per book, never
   guessed site-wide.
2. **Detect.** `.claude/build-pron.js <id>` walks the book's text. A candidate is a capitalised token or a
   multi-word name (longest match: *Ran You* is one name, so the English word *You* is never respelt), or a
   word in italics. It is a foreign name when every syllable parses in a declared system **and** it is not an
   English word (a build-time English word list; nothing ships). For scale: the Three Kingdoms text has ~1,900
   distinct capitalised tokens that occur three times or more, ordinary English words included. The Chinese
   novels' lexicons will run to hundreds or low thousands of names, almost all derived mechanically.
3. **Resolve.** Syllable tables map each system to a toneless IPA form and an **English respelling**. The tables
   cover pinyin (a closed set of ~400 syllables), Wade–Giles, Legge's SBE system (from his own published key; its
   source cited in the table's header, as every data file here carries one), IAST plus the older anglicised Sanskrit
   spellings the shelf uses (*Yogî*), Hepburn, and Breasted's Egyptian. Ambiguous spellings resolve by the book's
   declared order. *Chang* is pinyin *chang* in one book and Wade–Giles (= pinyin *zhang*) in another.
4. **Override.** Per-book and shelf-wide rows in `.claude/book-pron.json` correct anything the rules get wrong,
   in the same reviewed way as `book-emend.json`.
5. **Emit.** `books/<id>.pron.js`: generated, lazy, never hand-edited, and sealed to the book's text hash. Each
   entry is `{ w, sys, ipa, say, zh? }`.
6. **Check.** `check-pron.js` runs in CI. It fails when a lexicon lags its book, when an override does not parse,
   or when a respelling is empty. A build-time round trip phonemizes each respelling with an English phonemizer
   and compares it with the target IPA, which catches respellings an engine would not read as intended.
7. **Listen.** An admin **Pronunciations** page lists a book's lexicon with ▶ device and ▶ Studio. A sample is
   heard before a book's narration is published. **Sounds wrong?** on the name card files a report against the
   row, read and applied by hand.

### How each engine is given it

- **Device voice**: the name is replaced by its `say` respelling **in the utterance only**. The page is untouched.
  A map of offsets keeps word highlighting on the printed name. (Browsers do not honour SSML phonemes, so
  respelling is the only lever the device tier has.)
- **Studio**: the name goes to the engine as IPA (Kokoro's inline phoneme markup, or espeak phonemes for Piper),
  so it is said exactly as the lexicon says.

### Other foreign text

- **Italic foreign phrases** (*Taifu*, Latin tags, Greek words) follow the same path, with the phrase's language
  taken from the book's declaration or the row.
- **Native script inside English** (a hanzi gloss, a Greek word in Greek letters) is spoken in its own language's
  voice where one exists, and skipped with a short pause where none does. It is never spelt out letter by letter.
- **The original-language column** (the 中文 / Original reading, and **Alternate**, which reads each numbered section
  in the original and then in English, using the shelf's section pairing):
  - Chinese, French and Italian: device voices exist (and Kokoro voices exist for the Studio tier). Classical
    Chinese is read in modern Mandarin pronunciation, the only practical reading, and the Voice page says so.
  - Latin, Greek, Sanskrit, Old and Middle English, and Old French have **no device voices**, so for those books
    the original is not offered for reading, and the control says so rather than producing silence. A later,
    clearly labelled **reconstructed pronunciation** Studio tier is possible from espeak-ng's Latin, Ancient
    Greek and Sanskrit phonemizers (GPL, used as a build-time tool only; only the audio ships).

## 5. What is read, and what is not

- Read: chapter titles (setting, on); the prose; verse, with a short pause at each line break and a longer one
  between stanzas; quotations.
- Not read: footnote markers (`sup.fn`); section numbers (`.bk-n`, setting, off); the apparatus.
  **Footnotes**: off, at the marker, or at the end of the chapter (default).
- Normalised for the ear only: `&c.` → "et cetera"; roman chapter numerals → numbers; scripture verse numbers
  dropped; "B.C." said as letters. The text on screen is never changed.
- The device tier reads the chapter **as painted**: the units, spelling and era passes have run, so it reads what
  the reader sees. Studio audio is baked from the default rendering (metric-first, British, BCE/CE). A reader with
  other settings hears the default wording, and the sentence alignment is unaffected (§6).

## 6. Architecture

New lazy bundle **`listen`** (via `DATA_BUNDLES` / `ensureData`, nothing on the eager path). `app.js` keeps only
the Listen pill, the selection-menu rows and a dispatcher, in the way the Atlas keeps `startCardGlobe`.

- `listen/segment.js` is **pure**, and `require`d by Node tests and by the narration generator, as
  `atlas/study.js` is. It turns a chapter's blocks (paragraph, verse line, heading, quotation) into sentences
  with character ranges. It has an abbreviation list (*Mr.*, *St.*, *cf.*, *i.e.*, initials such as *C. H.*, unit
  abbreviations), keeps a closing quotation mark with its sentence, and makes a verse line end a pause, not a
  sentence. **The invariant**: the same chapter gives the same sentence count before and after the units,
  spelling and era passes. That is what lets a baked timing index match the painted page. Test:
  `test-listen-segment.js` over every chapter of every book.
- `listen/listen.js`:
  - **Model**: builds the sentence list from the painted chapter with the same text-node walk as the highlights
    (`bkTextNodes`, `bkOffsetOf`), skipping markers and section numbers, and keeps a DOM `Range` per sentence.
  - **Highlight**: the CSS Custom Highlight API (`CSS.highlights`) paints the sentence and word **without touching
    the DOM**, so the glossary links, highlights and ink are undisturbed. Where the API is missing, the current
    sentence alone is wrapped and unwrapped, the way highlights already split text nodes.
  - **Tap to jump**: `caretPositionFromPoint` / `caretRangeFromPoint` → text offset → sentence (binary search).
    Links, footnote markers and highlights keep their own tap. On a phone in the bilingual view, the jump waits
    out the double-tap window so the page-turn gesture still works.
  - **Engines**: `DeviceEngine` and `StudioEngine` behind one interface (`play(i)`, `pause`, `resume`, `stop`,
    `rate`; events `sentence`, `word`, `end`). The player never knows which one is running. `StudioEngine` uses
    one `<audio>` per chapter, seeks with `currentTime`, preloads the next chapter near the end and registers
    Media Session handlers (play, pause, seek back/forward = sentence, previous/next track = chapter).
  - **Place**: the existing `S.reading[bookId]` (`{ ch, y, at }`) gains `s`, the sentence index in the chapter,
    written on a sentence change with the existing throttle. It is one record per book, so it is bounded and
    does not breach the "anything that grows per review gets its own table" rule (`docs/accounts-sync.md`). No
    new `PROGRESS_FIELDS` key.
  - **Settings**: `S.settings.listen = { rate, voiceEn, voiceOrig, narrator, titles, numbers, notes, highlight,
    showPron, ownVoiceNames }`, local, with defaults as in design 5.
- **Navigation**: leaving the book stops the voice (`render()` already calls `ttsStop()`). A glossary popup does
  not stop it. A site-wide mini-player that survives navigation is a later option, not phase 1, for simplicity.
- **The set-aside read-aloud system stays set aside.** Like the card section buttons (`ttsSectionOk`), Listen is a
  control the reader presses, so it does not depend on `ttsEnabled()`. It shares the voice scoring and the
  silent-device note.
- **Accessibility**: every control is a labelled `<button>`. Sentence changes are **not** announced through
  `aria-live`, which would talk over the narration for screen-reader users. Under reduced motion, following uses
  instant jumps.

## 7. Phases

| phase | ships | guarded by |
|---|---|---|
| **0 · decisions** | the owner answers §9 | — |
| **1 · Listen on every book** (device voice) | segmenter, dock, lit sentence, follow, ↺ ↻ ⏮ ⏭, paragraph scrubber, tap-to-jump, Read from here / Read just this, keys, speed, sleep timer, Resume listening (Desk + menu), Voice & pronunciation settings, the phone stage; **pronunciation lexicons for the Chinese-tradition books** | `test-listen-segment.js` (Node), `test-listen.js` (Playwright, with a stub engine, since headless Chromium has no voices), `check-pron.js` |
| **2 · pronunciation everywhere** | lexicons for the Sanskrit, Egyptian, Japanese and Old English books; the name card; the admin Pronunciations page; the desktop outline | `check-pron.js`, `test-listen.js` |
| **3 · Studio pilot** | blind test, codec test on iOS, hosting, 3 books narrated, word highlight, lock-screen controls, Save for offline (service worker, per book, with its size shown first) | `check-narration.js` (manifest hashes vs chapter text) |
| **4 · originals** | 中文 / French / Italian reading and Alternate on the device voice; Studio Mandarin if the pilot's voice is good enough | `test-listen.js` |
| **5 · the shelf narrated** | the rest of the books baked, most-opened first; optionally the reconstructed-pronunciation tier | `check-narration.js` |

Each phase that reaches readers gets its changelog line and version bump (CLAUDE.md).

## 8. Risks, stated plainly

- **Device voice quality varies.** Phase 1 is only as good as the reader's best installed voice. Studio narration
  is the fix, and it is a hosting and baking project, not a code change.
- **Background playback on phones** works only with Studio audio.
- **Segmentation will have edge cases** (the King James Bible's verse numbers, the Summa's objections and replies,
  Legge's interlinear notes). The per-chapter invariant test and a per-book abbreviation list are the guard.
- **The lexicons are real work**, mechanical for most names and hand-made for the residue. That is why they are
  a reviewed data file with a checker, not code.
- **A Chinese name in an English voice is an approximation** (no tones). The card and the opt-in own-voice
  setting are the honest answer, not a claim of perfection.

## 9. Decisions for the owner

1. **Audio hosting**: an R2 bucket on a subdomain, and where the timings go. Sentence starts for the whole shelf
   are estimated at ~5 MB (~860,000 sentences), small enough for the repo with no CSP change. Word timings would be
   around ten times that, so they go beside the audio (one `connect-src` host added) or are left out. The
   recommendation is sentence timings in the repo and word timings beside the audio.
2. **Narrator voices** for the Studio tier: chosen after the blind test, ideally one male and one female voice.
3. **Codec**, after the iOS test.
4. **Listening moves the reading place** — **DECIDED (2026-12-03, the owner): yes**, one place, not two.
5. **Phase 1 scope**: the stage (design 3) in phase 1 or later. The recommendation is phase 1, since the phone is
   where people listen.
6. **The narration budget**: whole shelf, or the top N books by openings.
