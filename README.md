# Window seat

A train ride with no destination. Choose the weather, fog the glass and draw on it.

**[Open it in your browser](https://priyanshu-mishra.github.io/window-seat/)**

![Window seat](docs/screenshot.jpg)

## How to use it

- Hold the glass to fog it, then draw with your finger.
- Change the weather, and drag the sun or moon to change the hour.
- Copy the link to ride the same line again.

## How it works

Nothing here is filmed. The whole line is generated from one number, so the same link always rides the same route. The picture is worked out in metres, which is why far things move slower. A second pass draws the window: drops, fog and what your finger wiped away. The sound is noise, a few oscillators and the arithmetic of rail joints. Needs WebGL 2.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- Set in Overpass and Overpass Mono, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
