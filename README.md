# Ecommerce-clothe

An open source clothing store that starts with clothes you already own.

Size labels mean something different in every shop. Here you measure a coat, a jumper or a pair of trousers that already fits you, and every product tells you how it compares: "L fits like your coat, 1.5 cm wider in the chest".

![A coat with a panel that compares size L with your own coat](docs/fit.jpg)

It is built with React, TypeScript, Vite and Tailwind and runs entirely in the browser. There is no backend, no account and no tracking, and your measurements never leave your device. The shop in the demo is called Cein. Checkout takes no payment and sends nothing anywhere.

## How the fit works

1. You measure a garment lying flat. One number is enough to start.
2. Coats are compared with your coat, tops with your top, and trousers and skirts with yours. That way nobody has to guess how much room a coat needs.
3. Each measurement has a tolerance, for example 2 cm for the chest. Within it, you would hardly notice the difference.
4. The size with the smallest differences wins. Too tight counts double, because you can wear something a bit loose but not something too small.
5. If your size is sold out, you get the next one that is still close. If nothing is close, it says so.

All of that is in [`src/fit/fit.ts`](src/fit/fit.ts), one file with no imports that you can copy into your own shop:

```ts
import { chartFromMedium, rankSizes } from './fit'

const chart = chartFromMedium({ chest: 55, shoulders: 43, sleeve: 61 }, ['S', 'M', 'L'])
const [best] = rankSizes({ chest: 56, shoulders: 43.5, sleeve: 62 }, chart)

best.size // 'L'
best.fit // 'good'
```

The measurements and tolerances in the demo are made up to be realistic. Use your own numbers for a real shop.

## What else is in it

- Shop page with category, size, sort and "fits me" filters that stay in the URL
- Search across names, colours and fabrics
- Bag and saved items, kept in local storage
- Checkout form with an order confirmation
- A small journal

## Run it

You need Node 22.22 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run build` | type check and build into `dist` |
| `npm run preview` | serve the build locally |
| `npm test` | run the fit, cart and filter tests |
| `npm run lint` | run eslint |

## Put it online

On Netlify, import the repo and deploy. The settings are in `netlify.toml`.

On another host, run `npm run build`, serve the `dist` folder and point all paths to `index.html`, otherwise refreshing a product page gives a 404.

## Where things are

```
src/
  fit/         size comparison, units
  data/        products and journal articles
  store/       cart logic, saved items
  lib/         filters, price formatting
  components/  header, footer, cards, bag
  pages/       one file per page
```

To add a product, put a photo in `src/assets/products` and add an entry to `src/data/products.ts`. Give it the measurements of size M and the other sizes are worked out from that. Free shipping and the shipping price are at the top of `src/store/cart.ts`.

## Contributing

Contributions are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to get started, and [ROADMAP.md](ROADMAP.md) has a list of ideas to pick from.

## Photos

All photos are from [Unsplash](https://unsplash.com/license). [CREDITS.md](CREDITS.md) names the photographers we have on record. Replace the photos if you use this for a real shop.

## License

The code is [MIT](LICENSE). The photos are not covered by it, they stay under the Unsplash license.
