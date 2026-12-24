# Ecommerce-clothe

An open source clothing store front end built with React, TypeScript, Vite and Tailwind. It runs entirely in the browser, so there is no backend to set up. The shop in the demo is called Cein.

It is a demo: checkout takes no payment and sends nothing anywhere.

## What it does

- Shop page with category, size and sort filters that stay in the URL
- Search across names, colours and fabrics
- Product pages with sizes and sold out states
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
| `npm test` | run the cart and filter tests |
| `npm run lint` | run eslint |

When you deploy it, point all paths to `index.html`, otherwise refreshing a product page gives a 404.

## Where things are

```
src/
  data/        products and journal articles
  store/       cart logic, saved items
  lib/         filters, price formatting
  components/  header, footer, cards, bag
  pages/       one file per page
```

To add a product, put a photo in `src/assets/products` and add an entry to `src/data/products.ts`. Free shipping and the shipping price are at the top of `src/store/cart.ts`.

## Contributing

Contributions are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to get started, and [ROADMAP.md](ROADMAP.md) has a list of ideas to pick from.

## Photos

All photos are from [Unsplash](https://unsplash.com/license). [CREDITS.md](CREDITS.md) names the photographers we have on record. Replace the photos if you use this for a real shop.

## License

The code is [MIT](LICENSE). The photos are not covered by it, they stay under the Unsplash license.
