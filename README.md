# Rizal Wrapped 2026

An interactive digital humanities web application inspired by **Spotify Wrapped**, created for **Life and Works of José Rizal (RZL110)** at **Mapúa University**. Rather than presenting José Rizal as a distant monument, this project reframes him as a disciplined student, polyglot, writer, scientist, and peaceful reformer through bite-sized story cards and interactive quizzes.

## Features

- **J.P. Rizal's Wrapped (`screens/wrapped.html`)**
  - Auto-advancing story slides with progress bars, pause/resume controls, keyboard navigation (`←`, `→`, `Space`), and touch swipe support.
  - Animated stat counters and interactive toggles for Rizal's letter network (Blumentritt, Del Pilar, Paciano, López Jaena) and defining publications.
  - Scrollable end summary with **per-card PNG downloads** rendered dynamically via HTML5 Canvas.
- **Knowledge Check Quiz (`screens/quiz.html`)**
  - 10-question historical quiz covering Rizal's birth, travels, degrees, novels, exile, and reform program.
  - Randomized question and answer-choice order on every attempt via Fisher-Yates shuffle.
  - Instant answer explanations, confetti celebration, shareable score links, and a downloadable **Score Card PNG** with a tier-based progress ring.
- **Rizal Archetype (`screens/archetype.html`)**
  - 5-question personality scenario quiz matching you to one of four archetypes: *The Polyglot Scholar*, *The Reformist Writer*, *The Dapitan Builder*, or *The Grand Correspondent*.
  - Randomized question and option order on every retake, plus a downloadable **Archetype Card PNG** with custom accent glow, trait chips, and stats.
- **Archive & Network (`screens/archive.html`)**
  - Curated overview of Rizal's works, historical context, and correspondence network.
- **About & References (`screens/about.html`)**
  - Project details, methodology notes, and primary/secondary sources including Republic Act No. 1425, *Noli Me Tángere*, *El Filibusterismo*, and *Sucesos de las Islas Filipinas*.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Graphics & Export:** HTML5 Canvas API (for generating 1080×1350 PNG summary, score, and archetype cards)
- **Audio:** Web Audio API (optional subtle pulse sound during Wrapped playback)
- **Typography:** Google Fonts (`DM Sans` & `Inter`)
- **Hosting:** GitHub Pages

## Project Structure

```text
rizal-wrapped-2026/
├── screens/
│   ├── index.html          # Landing page / navigation hub
│   ├── wrapped.html        # Wrapped story slides & summary export
│   ├── quiz.html           # 10-question historical quiz
│   ├── archetype.html      # 5-question Rizal Archetype quiz
│   ├── archive.html        # Archive & correspondence network
│   └── about.html          # Project info, methodology & references
├── scripts/
│   ├── common.js           # Shared navigation, toast, and share-link helpers
│   ├── wrapped.js          # Story engine, counters, and topic card PNG export
│   ├── quiz.js             # Randomized quiz logic & score card PNG export
│   └── archetype.js        # Randomized archetype quiz & card PNG export
└── styles/
    └── style.css           # Global styling, animations & responsive layout
