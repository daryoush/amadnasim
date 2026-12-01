# Amad Nasim (`amadnasim`)

An installable Progressive Web App (PWA) featuring an interactive clockwise rhythm circle and measure sequencer for **Âmad Nasim-e Sobh-o Dâm** (*Maqâm Râst*, *Form: Naqš*, *Dowr-e Doyek* `8/8` at `♪ = 138`).

## Features
- **Dowr-e Doyek Base Groove (`8/8`):** `1/8 1/4 1/8 1/4 1/4` (`dum tak tak dum tak`) with Web Audio percussion synthesis (`dum`, `tak`, `ka`, and `rest`).
- **12-Measure Sequencer (`M1`–`M12`):** All 6 lines (2 measures per line) ready to queue individually, by line, or as a full piece.
- **Automatic Base Intro:** Plays the Base Dowr-e Doyek cycle at the start of every new playback run before entering queued measures.
- **Live Editable Divisions & Strokes:** Supports standard fractions (`1/4`, `1/8`, `1/16`) and dotted durations (`1/8.`, `1/4.`).
- **Offline PWA Support:** Includes `manifest.json`, `sw.js`, and `icon.svg` for installation on desktop and mobile devices.

## Project Structure
```text
amadnasim/
├── index.html      # Single-page app with audio engine, sequencer & SW registration
├── manifest.json   # PWA manifest metadata and icon configuration
├── sw.js           # Service worker for offline caching
├── icon.svg        # Vector app icon
└── README.md       # Project documentation
```

## Local Testing
Service workers require HTTP/HTTPS (they do not register over `file://`). Run a quick local server:
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.
