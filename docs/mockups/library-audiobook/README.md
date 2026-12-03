# Library audiobook designs (Dec 2026)

UI designs for the Library's read-aloud ("Listen") feature. The plan they belong to is
`docs/library-audiobook-plan.md`; this folder holds only the pictures. Every page uses the same passage,
the opening of chapter 4 of *The Romance of the Three Kingdoms* as the shelf carries it
(`books/three-kingdoms.js`, Brewitt-Taylor; `books/three-kingdoms.zh.js`), in the live palette.

| # | file | the design |
|---|---|---|
| 1 | `a-1-dock.html` | **the dock** (recommended base): one player at the foot of the reader, the lit sentence, the paragraph scrubber, follow mode and "Back to the voice" |
| 2 | `a-2-anywhere.html` | **start from any sentence**: tap to jump while listening, the desktop margin ▶ and the margin conductor, "Read from here" in the selection menu, the keys |
| 3 | `a-3-stage.html` | **the stage and the outline**: a full-screen listening view for the phone, a paragraph outline panel for the desktop |
| 4 | `a-4-player.html` | **the full player**: the scrubber with a sentence preview, speed, sleep timer, voice, English / original / alternate |
| 5 | `a-5-pronunciation.html` | **voice and pronunciation**: the name card (respelling, IPA, both voices, "sounds wrong?"), the settings page, the Desk's "Resume listening" |

`build.js` generates the five pages (edit it, not the pages). `shots/` holds each page at 1440 px in
light (2×) and dark (1×). The pages are static HTML and CSS; nothing in them runs.
