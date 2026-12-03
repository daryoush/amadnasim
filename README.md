# Amad Nasim (`amadnasim`)

An installable Progressive Web App (PWA) featuring an interactive clockwise rhythm circle and measure sequencer for **Âmad Nasim-e Sobh-o Dâm** (*Maqâm Râst*, *Form: Naqš*, *Dowr-e Doyek* `8/8` at `♪ = 138`).

## Features
- **Dowr-e Doyek Base Groove (`8/8`):** `1/8 1/4 1/8 1/4 1/4` (`dum tak tak dum tak`) with Web Audio percussion synthesis (`dum`, `tak`, `ka`, and `rest`).
- **12-Measure Sequencer (`M1`–`M12`):** All 6 lines (2 measures per line) ready to queue individually, by line, or as a full piece.
- **Automatic Base Intro:** Plays the Base Dowr-e Doyek cycle at the start of every new playback run before entering queued measures.
- **Live Editable Divisions & Strokes:** Supports standard fractions (`1/4`, `1/8`, `1/16`) and dotted durations (`1/8.`, `1/4.`).
- **Measure Notes Display:** Shows the printed notation for the measure currently playing (or the one being edited) in a full-width panel above the rhythm circle. The image swaps automatically as playback moves from the Base intro through each queued measure. Every measure `M1`–`M12` is mapped to a `notes/measure_NN.jpg` file; if a file is not present yet, the panel shows a placeholder naming the expected path instead of a broken image.
- **Offline PWA Support:** Includes `manifest.json`, `sw.js`, and `icon.svg` for installation on desktop and mobile devices.

## Project Structure
```text
amadnasim/
├── index.html      # Single-page app with audio engine, sequencer & SW registration
├── manifest.json   # PWA manifest metadata and icon configuration
├── sw.js           # Service worker for offline caching (incl. notation images)
├── icon.svg        # Vector app icon
├── notes/          # Notation images shown while a measure plays
│   ├── markup_18293.jpg   # Base signature (the intro / first measure played)
│   ├── measure_01.jpg     # M1   (present)
│   ├── measure_02.jpg     # M2   (present)
│   ├── measure_03.jpg     # M3   (present)
│   ├── measure_04.jpg     # M4   (present)
│   ├── measure_05.jpg     # M5   (present)
│   ├── measure_06.jpg     # M6   (present)
│   ├── measure_07.jpg     # M7   (present)
│   ├── measure_08.jpg     # M8   (drop in when available)
│   ├── measure_09.jpg     # M9   (drop in when available)
│   ├── measure_10.jpg     # M10  (drop in when available)
│   ├── measure_11.jpg     # M11  (drop in when available)
│   └── measure_12.jpg     # M12  (drop in when available)
└── README.md       # Project documentation
```

## Notation image convention
- The Base signature uses `notes/markup_18293.jpg`.
- Each measure `M1`–`M12` uses `notes/measure_NN.jpg`, where `NN` is the zero-padded measure number (`01`–`12`).
- All twelve measures are already wired up in `MEASURE_IMAGES` (in `index.html`) and pre-listed in `ASSETS` (in `sw.js`), so **no code change is needed** to add a missing measure: just drop the JPG into `notes/` (e.g. `notes/measure_08.jpg`) and reload. Until then, that measure shows a placeholder naming the file it expects.

## Local Testing
Service workers require HTTP/HTTPS (they do not register over `file://`). Run a quick local server:
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.
