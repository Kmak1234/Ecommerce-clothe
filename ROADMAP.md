# Roadmap

The goal is a clothing store where you know what fits before you order, and that anyone can turn into their own shop. These are ideas, not promises. Pick one, or open an issue with your own.

## Good first issues

- **Recently viewed**: show the last few products someone looked at, kept in local storage.
- **Drawings for measuring**: a small picture for each measurement on the My fit page.
- **More filters**: colour and price range on the shop page, kept in the URL like the others.
- **Share a saved list**: a link that opens your saved items on another device.
- **Discount codes**: a few demo codes in the bag, with tests.

## Bigger features

- **More than one garment**: save a slim coat and a roomy one, and choose which to compare with.
- **How you like it**: a tighter or looser setting that shifts the comparison.
- **Stretch**: let knitwear and elastane be a bit smaller than yours without calling it tight.
- **Learn from what you keep**: after an order, ask how it fits and use the answer next time.
- **Fit as a package**: publish `src/fit/fit.ts` on npm so other shops can use it.
- **Outfit builder**: put a top, a bottom and a coat side by side, then add the whole outfit to the bag.
- **Cost per wear**: say how often you would wear something and see what it costs each time.
- **Languages and currencies**: move the text into translation files and let people pick a currency.
- **Dark mode**: follow the system setting, with a switch in the footer.
- **Works offline**: make it installable and keep the catalogue available without a connection.

## Making it easy to reuse

- **One config file**: shop name, logo, colours and shipping rules in one place, so a new shop starts there.
- **Catalogue from a file**: load products from JSON or CSV, with clear errors when a row is wrong.
- **Swappable data source**: one small interface for products and orders, with optional adapters for Shopify, Medusa or a plain REST API.
- **Optional payments**: a Stripe test mode example that stays off by default.

## Quality

- **Browser tests**: cover the path from the shop page to the thank you page.
- **Accessibility checks**: run them on every pull request.
- **Smaller images**: serve AVIF or WebP in several sizes.
