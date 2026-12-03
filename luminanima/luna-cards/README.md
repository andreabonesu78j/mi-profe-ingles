# Madame Luna: the 78 cards

- `img/NN-slug.webp`: 78 card fronts, 700 × 1200 px (ratio 7/12), ids 0–77 as in `luna_cards`
  (0–21 major arcana, 22–35 Bastos, 36–49 Copas, 50–63 Espadas, 64–77 Oros).
- `img/reverso.webp`: the card back ("A · Mandala lunar"). Symmetric under a 180° turn, so a face-down
  card never shows whether it will come out reversed.
- `cards.json`: id, slug, Spanish name, arcana, suit, number and file for each card; the plugin imports it
  into `luna_cards` and the WordPress media library.
- `mazo-completo.jpg`: overview of the whole deck.

Artwork: Pamela Colman Smith, 1909 deck scans from Wikimedia Commons (public domain; in the EU since 2022).
Our own work on top: the gold frame, Spanish names, Roman numerals, a warm colour grade and the back.
Don't use the modern recoloured editions; their colouring is still protected.

`tools/`: how the deck was made (crop and grade the scans, generate the back, render each card with Playwright).
