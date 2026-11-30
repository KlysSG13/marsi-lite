# MARSI-lite · Energy dispatcher for micro-steps

**An energy dispatcher for micro-steps**: a 15-second voice check-in → exactly one next step matched to your current energy, time and mood — with the choice explained in numbers.

**One self-contained `index.html`. Zero external requests. Data never leaves your device.**

🌐 **Live:** https://klyssg13.github.io/marsi-lite/ · 🇷🇺 **Русский README:** [README.md](README.md)

<img src="docs/screens/en-now-dark.jpg" alt="The “Now” screen: the energy gauge and exactly one step with its explanation" width="100%">

## Language

The UI is bilingual: **Russian and English**. Switch it in the header (the `RU` / `EN` button) or in Settings. Explanations, patterns, error messages and the demo journal switch with it; your own records and check-in phrases are understood in both languages regardless of the UI language. On the first launch the UI starts in English in an English-language browser, and in Russian otherwise.

## Why

A long task list is not a plan — it is twenty small decisions every morning. MARSI-lite removes the choice: say how you are and get exactly one next step that fits right now. The system adapts to your state, not the other way around: low energy → a shorter, simpler step, and skipping a step is fine.

It is a practical branch of the [MARSI method](https://github.com/KlysSG13/marsi-article): a deterministic decision engine instead of “just pull yourself together”.

## How it works

1. **Check-in.** One tap on the mic — 15–30 seconds of speech: “slept five hours, energy at three out of ten, anxious, I have an hour”. A deterministic parser turns the phrase into numbers; whatever was not said is honestly marked ε.
2. **One step.** Hard filters by energy and time, then ranking. The main screen always shows exactly one step, never a list.
3. **Why this one.** The explanation is built from real figures: how many steps were cut, the winner’s weight, the input of urgency, value and trust.
4. **Session.** A timestamp-based timer that survives a page reload.
5. **One tap.** “Worked” / “Didn’t work” — the trust index is recalculated smoothly.
6. **Next.** The next single step — or a calm “Enough for today”.

## The math

```
score = 0.45·urgency + 0.35·value + 0.20·trust(type, daypart) + moodBonus + focusBonus − skipCooldown

localRate = (good + 1) / (good + bad + 2)                 # Beta smoothing
trust     = (n·localRate + 3·rate(type)) / (n + 3)          # shrinkage toward the load type
```

First the hard filters: `r ≤ energy_budget` and `estMin ≤ time_budget`. If nothing passes, the shortest or the lightest step is taken — and the explanation says so.

## Features

| | |
|---|---|
| **Check-in** | Voice (SpeechRecognition, ru-RU / en-US; auto-stop after 1.2 s of silence, 30 s cap), text or manual: 4 sliders, a sleep stepper, mood chips. The “what will be chosen” preview recalculates as the sliders move. |
| **ε instead of guessing** | Not said means unknown: the field is marked ε, the selector uses a cautious default and says so in the explanation. |
| **Selector** | Energy filter, time filter, ranking with trust, mood and focus bonuses. The output is never empty. |
| **Trust** | A “load type × time of day” index that rises and falls smoothly, with no jumps on small samples. |
| **Patterns** | Passive, from check-ins and sessions: sleep and deep steps, late bedtime and the next day, your best window, energy and the share of “worked” by time of day. An insight appears only at n ≥ 5, otherwise an honest “accumulating”. A 4×4 matrix, Markdown and JSON export. |
| **“Not now”** | Defers the step for 2 hours and instantly picks another. A reason (“tired / not it / no time”) adjusts the budget for one choice. |
| **Backlog** | The secondary section: project accordions, full CRUD, live search, filters, sorting, drag-and-drop plus ↑/↓ buttons, bulk selection with undo, saved views. |
| **Optional LLM** | An OpenAI-compatible parser, off by default; 8 s timeout, one retry, a deterministic fallback with a toast. Everything works without it. |
| **Data** | IndexedDB (localStorage mirror), export/import of a single JSON with voice notes, a 21-day demo journal and “Start my own journal” in one click. |
| **Language** | Russian and English: the UI, explanations, patterns and the demo journal. |
| **Look and feel** | Dark and light themes, quiet WebAudio signals with mute, toasts with undo, focus trap, aria-live, no horizontal scroll at 360px, reduced-motion. |

## Screens

| | |
|---|---|
| <img src="docs/screens/en-checkin.jpg" alt="Check-in: the parsed phrase, sliders and the live preview"> | <img src="docs/screens/en-session.jpg" alt="A running session with the timer"> |
| Check-in: phrase → numbers → live preview of the step | Session: timer, pause, “Finish” |
| <img src="docs/screens/en-patterns.jpg" alt="Patterns: cards with n and the 4×4 trust matrix"> | <img src="docs/screens/en-backlog.jpg" alt="Backlog: project accordions and atomic steps"> |
| Patterns and the trust matrix | Backlog — the secondary section |
| <img src="docs/screens/en-feedback.jpg" alt="One-tap feedback"> | <img src="docs/screens/now-light.jpg" alt="Light theme"> |
| One-tap feedback | Light theme |

<p>
  <img src="docs/screens/en-mobile-now.jpg" alt="Mobile: the energy gauge" width="31%">
  <img src="docs/screens/en-mobile-card.jpg" alt="Mobile: one step and its explanation" width="31%">
</p>

## Privacy

Everything is computed and stored on the device: IndexedDB for metadata and voice notes, with a localStorage mirror. No accounts, analytics, CDNs or Google Fonts. Speech recognition is done by the browser’s own engine. The LLM key (if any) stays on the device.

## Run

- **Online:** https://klyssg13.github.io/marsi-lite/
- **Offline:** download `index.html` and double-click it — it works over `file://` without a network.
- The first launch seeds a 21-day demo journal so the patterns are visible immediately. “Start my own journal” in Settings removes the demo and keeps only your own records.

## Shortcuts

| Key | Action |
|---|---|
| `N` | New check-in |
| `Space` | Start / pause the session (outside inputs) |
| `Esc` | Close the window or panel |

## Architecture

Each feature is an isolated block: pure logic (an object of DOM-free functions) plus a Custom Element (`marsi-*`, light DOM), registered with `Marsi.registerBlock({ id, tag, logic, element })`. Blocks talk only through a single store (named actions) and an event bus. Every UI string goes through `tr()` (block `core-i18n`); logic never compares translated strings.

| Layer | Blocks |
|---|---|
| Core | `core-store`, `core-bus`, `core-i18n`, `core-parse`, `core-selector`, `core-trust`, `core-patterns`, `core-audio`, `core-ui` |
| Views | `now-view`, `checkin-view`, `backlog-view`, `patterns-view`, `journal-view`, `settings-panel`, `export-import` |
| Service | `app-shell`, `demo-seed` |

The block contract and the “extract a block into any frontend” guide are in the comment at the top of `index.html` (in Russian and English). Block boundaries are marked with `/* ===== BLOCK: <id> ===== */` banners.

## License

MIT © 2026 KlysSG13
