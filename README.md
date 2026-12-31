# Parallax · The Lost Early Chapters

**[Play in your browser](https://kksimons.github.io/parallax-fiction/)** · [Watch the silent gameplay trailer](https://kksimons.github.io/parallax-fiction/trailer.mp4)

You’re falling. There’s a flashlight in your hand. You don’t remember picking it up.

I’m Kyle Simons. As a fan of *Halt and Catch Fire*, I kept wondering what I’d type first if I could sit down at a terminal and play Cameron Howe’s *Parallax*. I built this 20-chapter text adventure to give other fans a turn at the keyboard.

[![The opening scene of Parallax](media/opening.png)](https://kksimons.github.io/parallax-fiction/)

## Your first few minutes

Type `look` and press Enter. Try `examine flashlight` or tap a suggested verb on your phone. If you get stuck, type `hint`. Headphones help with the atmosphere.

Progress saves automatically in this browser on this device. Clearing site data clears your save. No account required.

## Running locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

For a production build, run `npm run build`. To check the game, run `npm run check`, `npx playwright install chromium` and `npm test`. For a subdirectory deployment, set `BASE_PATH` to the URL prefix, such as `/parallax-fiction`, when building.

The SvelteKit web app uses a TypeScript command parser, browser audio and local saves. If you want to discover the puzzles yourself, play before opening the chapter files or tests. Both contain spoilers.

## Credits

An unofficial fan project by Kyle Simons, inspired by *Halt and Catch Fire*. Cameron Howe and Mutiny are fictional references. This project is independent of AMC and the show’s creators. It is not an official release or recovered software.

© 2026 Kyle Simons for original contributions. All rights reserved. References to the show and third-party dependencies remain subject to their respective owners’ rights and licences.
