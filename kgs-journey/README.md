# KGS Journey

An independent Vite + React + TypeScript + Tailwind + Framer Motion experience for the 12 checkpoint KGS industry journey. The original Three.js site remains in `../frontend`.

## Run locally

```sh
npm install
npm run dev
```

Build the production app with `npm run build`.

Use `?cp=1` through `?cp=12` to open a checkpoint directly. Add `&pause=1` to keep autoplay paused for review and screenshots.

## Content and assets

- `src/content/checkpoints.ts` holds the checkpoint captions, accessibility alt text and detail panel copy.
- `src/content/overlays.ts` defines the animated, image-relative HTML callouts.
- `src/content/talent.ts` is the consent and verification gate for Hall of Fame stories.
- `public/scenes/cp01.png` through `cp12.png` are copies of the 12 generated KGS journey stills from the existing site.

The separate `KGS_Journey_12_Checkpoints_Pack.md` and official logo asset were not present in the workspace. Checkpoint details are based on the scene briefs supplied in the conversation; the header uses a simple KGS wordmark until the official logo file is supplied. The global region chips remain numbered placeholders until an approved list is provided.
