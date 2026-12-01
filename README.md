# Mostar city

A cinematic scroll story built with Vite and vanilla JavaScript. The original
scene layers, content, CSS values, and scroll choreography are preserved.

## Develop

Use Node.js 24 LTS (or another version supported by `package.json`).

```sh
nvm use
npm install
npm run dev
```

If you do not use nvm, select a compatible Node installation with your preferred
version manager. On this Mac, `/opt/homebrew/bin/node` is compatible; the default
`/usr/local/bin/node` is Node 18 and is too old for this Vite setup. For this shell:

```sh
export PATH="/opt/homebrew/bin:$PATH"
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` folder to static hosting. The relative base path also
supports hosting under a subdirectory. Use `npm ci` for lockfile-based installs.

## Structure

- `index.html` — semantic page content and remote image URLs.
- `src/main.js` — application entry point and initialization.
- `src/animation/cinema.js` — scroll choreography and pointer parallax.
- `src/animation/math.js` — easing and interpolation helpers.
- `src/components/sights-slider.js` — infinite sight carousel and keyboard input.
- `src/components/navigation.js` — chapter navigation and button actions.
- `src/styles/` — base, scene, sights, story, and responsive styles.
- `vite.config.js` — local server and production base configuration.

## Remote assets

Images and the Ogg Medium font still load exclusively from the supplied URLs.
The font host currently omits the CORS response header needed by browsers, so
local preview uses the serif fallback until the host enables cross-origin access.
The language control reports that only English is available; the old-town notes
button leads to the sights section.
