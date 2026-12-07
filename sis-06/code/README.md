# SeatCheck (code-based)

Browser-native JavaScript; no framework and no third-party dependencies. `validation.js` checks input, `logic.js` decides the result, and `app.js` safely renders output. Request codes are stored in this browser's local storage only; this is a fictional local demo, not an authoritative reservation system.

Run from this directory:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/` in a browser. Clear site data/local storage to reset the demo. No build step is needed.
