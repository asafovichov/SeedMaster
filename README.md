# סידים במיינקראפט | SeedMaster

**Minecraft Seeds Finder for Java and Bedrock**

SeedMaster is a free, browser-based Minecraft seed finder built on the open-source [SeedForge](https://github.com/fwsoapy/seedforge) engine and Cubiomes/WebAssembly. Searches run locally in the visitor's browser; there is no paid backend and no seed database.

## What it does

- Searches for seeds matching multiple structure and biome requirements at once.
- Supports individual distance limits and proximity rules.
- Includes a live search, streaming matches, seed checking, saved seeds and preview maps.
- Supports Minecraft Java versions through **26.3** according to the upstream engine's version tables and patches.
- Uses Web Workers so searches do not freeze the page.
- Runs on GitHub Pages for free.

## Important accuracy notes

This project does **not** claim to verify everything in a Minecraft world. The upstream engine documents known limitations: some structure terrain checks are approximate, estimated spawn can differ from the in-game spawn, and caves/loot contents are not fully modeled. In particular, the 26.3 abandoned camp structure is not currently modeled by the engine and is not offered as a supported filter. Stronghold interior rooms and chest loot contents are not predicted.

A search result is a generator prediction, not an in-game guarantee. Always check a seed in a test world before investing time in it.

## Run locally

The actual engine source is fetched from the upstream repository at a fixed commit (so a future upstream change cannot silently alter this build):

- Engine: https://github.com/fwsoapy/seedforge
- Upstream license: MIT
- World-generation library: https://github.com/Cubitect/cubiomes

For local development, follow the upstream instructions. You need Node.js 20+, Git submodules and Emscripten. Then run:

```bash
git clone https://github.com/fwsoapy/seedforge.git
cd seedforge
git submodule update --init --recursive
npm ci
npm run build:wasm
npm run typecheck
npm test
npm run build
```

## Deployment

GitHub Actions checks out the pinned upstream SeedForge commit `8cb704bbde7e0de557060be06d51d8305280f11b`, builds the WebAssembly engine, runs type checks and tests, and deploys the resulting site to GitHub Pages when changes reach `main`.

Live site (after a successful deployment):
https://asafovichov.github.io/SeedMaster/

## Credits

SeedMaster's first working engine is based on SeedForge by fwsoapy and Cubiomes by Cubitect. Their upstream code and license notices are retained in the build. SeedMaster is an independent community project and is not affiliated with Mojang or Microsoft.
