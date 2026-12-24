# Contributing

Thanks for helping out. Small fixes are as welcome as new features.

## Getting started

1. Fork the repo and create a branch.
2. Run `npm install` and `npm run dev`. You need Node 22.22 or newer.
3. Make your change.
4. Run `npm run lint`, `npm test` and `npm run build`. The same checks run on every pull request.
5. Open a pull request that says what changed and why. Add a screenshot if it changes how something looks.

For something big, open an issue first so we can agree on the approach. [ROADMAP.md](ROADMAP.md) has ideas if you don't know where to start.

## Good to know

- Keep it running without a backend, an account or an API key. Anything that needs one should be optional.
- Keep pull requests to one thing each.
- Fit, cart and filter logic lives in plain functions in `src/fit`, `src/store` and `src/lib`. Please add a test when you change them.
- Keep `src/fit/fit.ts` free of imports, so other shops can copy it.
- Measurements stay on the device. Please don't send them anywhere.
- Everything should work with a keyboard and on a phone.
- Only add photos you are allowed to share, and list them in [CREDITS.md](CREDITS.md).
