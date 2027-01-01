# Madame Luna: components

Tokens: `tokens.json` → `tokens.css` (`--luna-*` custom properties). No Tailwind: the app is a small
Preact bundle inside WordPress, so components use the CSS variables directly, never raw hex.

Fonts: Cormorant Garamond (headings, card names) and Manrope (body). Both open-source (SIL OFL).
They are **self-hosted** in the plugin, not loaded from Google's servers: German courts have fined
sites for sending visitors' IP addresses to Google Fonts.

Icons: Lucide (ISC licence). Card art: the 1909 public-domain deck scans or our own illustrations.
Madame Luna's portrait: the user's own image, labelled "Imagen ilustrativa".

Global a11y rules: every control is reachable by keyboard, has a visible focus ring
(2px `focus`, 2px offset), and has a label. Animations respect `prefers-reduced-motion`. Body text is
never below 17px, because the app is used on phones in dim light.

---

```
Button
  variants  primary (gold), secondary (outline gold), ghost (text), danger
  sizes     md 44px, lg 52px (main actions on phones; at least 44px touch target)
  states    default, hover (accent-hover), active, focus-visible, disabled (40% opacity, no pointer), loading
  tokens    primary: bg accent, text on-accent, radius pill, text-sm/600
  a11y      real <button>; loading keeps the label for screen readers (aria-busy) and shows a spinner
  used on   S01 S02 S04 S05 S06 S08 S09 S10 S15 S16
```

```
TarotCard
  variants  back (face down), front upright, front reversed (image rotated 180°), thumbnail (64px wide)
  sizes     sm 96px, md 140px, lg 220px wide; ratio 7/12
  states    idle, hover lift (desktop), selected (gold ring + glow), flipping (rotateY 700ms), revealed, disabled
  tokens    radius card, shadow card, selected: 2px accent border + shadow glow
  a11y      a <button> while it can be picked ("Carta 4 de 78, boca abajo"); after the reveal, an <img>
            with alt "El Loco, invertida"; the flip has a 0ms version for reduced motion
  used on   S03 S06 S07 S08 S12 S13 S14
```

```
SpreadLayout
  variants  1 card, 3 in a row (past / present / future), 5 cross, 10 Celtic cross (scrolls sideways on phones)
  states    empty slots (dashed border with the position name), filling, filled
  tokens    background surface-velvet (the "tablecloth"), position labels text-muted xs
  a11y      an ordered list; each slot is announced "Posición 2, Presente: Tres de Copas"
  used on   S05 S07 S08
```

```
DeckFan
  variants  spread out face-down cards to choose from
  states    picking (counter "Elige 3 cartas · 1 de 3"), done (the rest fade), shuffling (animation)
  tokens    surface-velvet backdrop, candle glow on the selected cards
  a11y      a group of buttons; arrow keys move between cards; a live region announces the counter
  used on   S06
```

```
ReadingText
  variants  full reading, short (card of the day)
  states    waiting, done, error, refused
  layout    for each card: a thumbnail, the position, the card name in display font, its paragraph;
            then "Lo que dicen juntas", then "Un consejo de Madame Luna"
  tokens    text base on surface, headings xl display, max width 560px
  footer    "Lectura generada con inteligencia artificial · para reflexionar, no es una predicción"
  a11y      real headings (h2/h3) so screen readers can jump between cards
  used on   S03 S08 S12
```

```
WaitingScreen   (owner's rule: a slow reading is normal, never a refund)
  shows     from the first second: "Madame Luna está leyendo tus cartas.
            Puede tardar hasta 60 segundos. No cierres esta pantalla."
            a slow candle-flame animation, and every ~6 s a new line about one of the cards drawn
            ("El Tres de Copas habla de amistad y celebración…")
  states    waiting (0–60 s), still waiting (> 60 s: "Casi está… tu lectura se guardará en tu
            historial aunque cierres la app"), done → fades into ReadingText, failed (after the
            automatic retries) → "No pudimos completar la lectura. Te hemos devuelto tu crédito."
  a11y      role="status", aria-live="polite"; no flashing; reduced motion shows a static candle
  used on   S08
```

```
TopicChip
  variants  general, amor, trabajo, dinero, espiritual
  states    default (outline), selected (gold fill), focus-visible
  tokens    radius pill, text-sm/600, border border-input
  a11y      radio group (only one topic)
  used on   S01 S04
```

```
TextArea  (the question)
  states    empty (placeholder "Escribe tu pregunta con calma…"), filled, too long (> 600 characters: counter turns warning),
            error, disabled
  tokens    bg surface, border border-input, focus ring focus, radius md
  a11y      a <label> above it, the counter linked with aria-describedby
  used on   S04 S12
```

```
UnlockOptions
  variants  ad ("Mira 1 anuncio corto y recibe tu lectura gratis" / "2 anuncios"), credit ("Usar 1 crédito · te quedan 4"),
            subscription ("Incluida en tu plan")
  states    available, used this month ("Tu lectura gratis vuelve el 3 de enero"), no ad available, loading
  rule      price or cost shown before any tap; nothing is charged on this screen
  a11y      radio cards with the full text in the label
  used on   S09 S16
```

```
RewardedAdPrompt
  shows     what the user gets, how many ads, and two buttons: "Sí, ver anuncio" and "Ahora no"
  states    asking, ad 1 of 2, ad 2 of 2, granted, closed early ("No pasa nada, puedes intentarlo más tarde"), no ad
  rule      Google policy: the user opts in, can close the ad, and no "support us" wording
  used on   S10
```

```
PriceTable
  variants  credit packs (3 / 10 / 25), plan monthly / yearly
  states    default, best value badge (honest: shows the real price per reading), selected
  rule      shows the full price, what renews and when, and "Cancela con un clic cuando quieras"
  used on   S16
```

```
ListRow  (history)
  shows     date, question (one line), the cards as small thumbnails, a note icon if there is a note
  states    default, pressed, unread (new reading)
  used on   S11
```

```
EmptyState
  variants  no readings yet ("Tu diario está esperando tu primera pregunta"), no search results, no notes
  shows     a small moon illustration (ours) + one sentence + one button
  used on   S11 S12 S13
```

```
StreakBadge
  shows     a small flame and "5 días seguidos"
  states    0 (hidden), n, broken today (a kind line, no guilt)
  used on   S02 S03
```

```
Toast
  variants  success, error, info
  states    in, out (auto-dismiss 4 s, pause on hover/focus)
  a11y      role="status" (info/success) or "alert" (error)
  used on   all
```

```
Modal
  variants  confirm cancel subscription, delete account, ad overlay container
  a11y      focus trapped inside, Esc closes (not during a playing ad), focus returns to the opener
  used on   S10 S15
```

```
TabBar  (bottom navigation on phones)
  items     Hoy · Preguntar · Diario · Cartas · Cuenta
  states    current (gold icon + label), default (muted)
  a11y      <nav> with aria-current="page"
  used on   all main screens
```

```
Header
  shows     back button where needed, the title in display font, credit balance pill ("4 lecturas")
  used on   all
```
