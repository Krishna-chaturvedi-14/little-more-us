# A little more us

npm install && npm run dev      (preview)
npm run build                   (outputs dist/, host anywhere: Netlify, Vercel, GitHub Pages)

## Editing
Open the site with ?edit on the end (e.g. http://localhost:5173/?edit), tick "edit mode":
- click any text and type
- tap a polaroid to add her real photos
- paste Spotify track links for the three songs
Edits save in your browser. Press "export" to get overrides.json, put it in /public, rebuild, and the edits ship with the site.
Defaults live in src/content.js.

## Music
Uses Spotify's official embed API. No audio files are hosted. Full songs play for listeners logged in to Spotify; others get 30s previews.
Brabus has no verified link yet: paste one in edit mode (until then the cassette opens a Spotify search).
