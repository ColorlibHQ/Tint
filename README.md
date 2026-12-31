<h1 align="center">Tint — free Shopify theme for makeup and skin care</h1>

<p align="center">
  An open-source Shopify theme for beauty shops, where customers choose by shade.<br>
  Theme blocks, one stylesheet, one ES module. No jQuery, no CSS framework, no third-party files.
</p>

<p align="center">
  <a href="https://preview.colorlib.com/theme/tint-shopify/"><strong>Live preview</strong></a> ·
  <a href="https://downloads.colorlib.com/theme/tint-shopify-theme.zip"><strong>Download the theme</strong></a> ·
  <a href="https://colorlib.com/wp/themes/tint-free-shopify-beauty-theme/"><strong>Theme page &amp; FAQ</strong></a>
</p>

<p align="center">
  <img src=".github/screenshots/hero.jpg" alt="Tint homepage: a raspberry lipstick on raspberry, with a strip of twelve shades under it">
</p>

## Preview

**[preview.colorlib.com/theme/tint-shopify](https://preview.colorlib.com/theme/tint-shopify/)**

The demo runs this repository's own Liquid, CSS and JavaScript in your browser, with a made-up shop standing in
for Shopify. Shades, the cart, filters, search, subscriptions and all three styles work. Checkout, payments and
customer accounts belong to Shopify, so the demo stops there. The product pictures were rendered for the demo
and are not part of the theme.

| | |
|---|---|
| <img src=".github/screenshots/shade-finder.jpg" width="420" alt="Shade map with 24 skin tones in three rows, cool, neutral and warm"> | <img src=".github/screenshots/product-page.jpg" width="420" alt="Product page with a row of shades, ingredients and a refill"> |
| **Shade map** — the whole range by depth and undertone | **Product page** — shades, ingredients, routine and refill |
| <img src=".github/screenshots/routine.jpg" width="420" alt="Four evening steps on a dark background"> | <img src=".github/screenshots/collection-page.jpg" width="420" alt="Collection page where every card has its own strip of shades"> |
| **Routine** — morning and evening, added to the cart together | **Collection** — shades on every card |
| <img src=".github/screenshots/style-dew.jpg" width="420" alt="Four morning steps in the Dew style, teal on ice blue with round corners"> | <img src=".github/screenshots/style-kohl.jpg" width="420" alt="Skin care collection in the Kohl style, plum black with a peach bar on top"> |
| **Dew** — teal and ice blue, round corners | **Kohl** — plum black and peach |

## What you get

- **A hero that takes the shade's color.** Customers pick a bar and the background, the product, the name and
  the price change together. White or black text is chosen for each shade, so it can always be read.
- **Shade map.** Every shade of a product, light to deep one way and undertone the other.
- **Shades on product cards.** Pick one, see it, add it, without leaving the page.
- **A gallery that follows the shade.** With twelve shades, customers see the pictures of the one they picked.
- **Undertone filter** on the product page for long ranges.
- **Routine builder.** Steps for morning and evening, one button to add them all.
- **Ingredients.** The amounts that matter in large type, the full list behind a tap.
- **Before and after** with a handle to drag, also by keyboard.
- **Refills, subscriptions and unit prices** on the product page. Subscriptions need an app that sells them.
- **Three complete styles**, Rouge, Dew and Kohl, with four color schemes each.
- Quick add, cart drawer, search as you type, filters, gift cards, local pickup, slideshow, video, testimonials,
  questions and answers, and about 15 more sections.

## Installing

Download [`tint-shopify-theme.zip`](https://downloads.colorlib.com/theme/tint-shopify-theme.zip) and upload it in
**Online Store → Themes → Add theme → Upload zip file**. Leave it zipped. Then click **Customize** to set your
logo, colors and menus, and **Publish** when you are happy.

### 1. Give your shades a color

In **Products → your product → Variants**, connect the option (Shade, Color…) to Shopify's color swatches and give
each value a color or an image. The hero, the cards, the shade map and the product page all read it from there.

### 2. Give each variant its picture

Add one photo to each variant. The theme shows it when that shade is chosen.

### 3. Add the details you have

Everything here is optional, and a part with no content stays hidden. Create the definitions in
**Settings → Custom data**.

| Variant metafield | Type | Used for |
|---|---|---|
| `custom.shade_note` | Single line text | A line about the shade: "A cool red with a little berry in it" |
| `custom.undertone` | Single line text | Rows of the shade map and the filter: Cool, Neutral, Warm |
| `custom.texture` | File (image) | A swipe or close-up, shown on hover and next to the photo |
| `custom.cutout` | File (image) | A picture with a clear background for the hero |

| Product metafield | Type | Used for |
|---|---|---|
| `custom.key_ingredients` | List of single line text | `10% Niacinamide: evens out the look of skin tone` |
| `custom.ingredients` | Multi-line text | The full ingredient list |
| `custom.how_to_use` | List of single line text | Numbered steps |
| `custom.skin_type`, `finish`, `coverage`, `size`, `period_after_opening` | Single line text | The facts table |
| `custom.free_from` | List of single line text | Short claims such as "Fragrance free" |
| `custom.texture` | File (image) | Second picture on the product card |
| `custom.refill` | Product | The refill offer |

### 4. Make the shade map and routine pages

Add a page, choose the template **shade-finder** or **routine**, then pick the products in the editor.

## Working on it

```bash
npm install -g @shopify/cli
shopify theme dev --store your-store.myshopify.com   # live preview
shopify theme check                                  # lint
shopify theme push                                   # upload
```

```
assets/      base.css, theme.js (custom elements)
blocks/      theme blocks: variant picker, ingredients, how to use, facts, purchase options, linked product…
config/      settings and the three styles
sections/    shade-hero, shade-finder, routine, actives, before-after and the usual ones
snippets/    shade-strip, shade-ink, product-gallery, product-card…
templates/   JSON templates, plus page.shade-finder and page.routine
```

- Shades are ordinary radio buttons inside the product form, so choosing one and adding it to the cart works
  without JavaScript.
- Carousels are CSS scroll-snap and drawers are native `<dialog>` elements.
- `shade-ink.liquid` works out the contrast of white and black on each shade and picks the better one.
- Motion stops for visitors who ask their device for less of it.

## Known gaps

- Only English ships. Both locale files are complete, so a new language means translating two files.
- Not yet run on a live store. It is tested by rendering its own Liquid files with sample products in a local
  preview.

## Contributing

Issues and pull requests are welcome. Please run `shopify theme check` before you open one.

## Licence

Free to use and modify on any number of Shopify stores, including client stores. The one thing we ask is that you
do not repackage and resell the theme itself.

Built by [Colorlib](https://colorlib.com). See also [Fashe](https://github.com/ColorlibHQ/Fashe) for fashion.
