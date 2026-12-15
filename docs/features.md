# Features

The interface is in German; all texts live in the components and can be translated there.

## List

All Pokémon as small cards, grouped by generation. Each card shows sprite, number, name and its types as round icons.

- **Search** by German or English name or by number. It forgives typos: "Pikatchu" finds Pikachu.
- **Filter** by type and generation, combinable. Search and filter are kept in the URL (`/?q=glur`, `/?typ=fire,flying&gen=1`), so a filtered list can be shared or bookmarked.
- **Favorites:** the star on a card marks it; the star in the header shows only favorites.
- **Random:** the dice opens a random Pokémon.

## Card

Opening a Pokémon shows it as a trading card. The card follows the pointer or the tilt of the device, with a holo foil.

| Tab | Content |
| --- | --- |
| Info | Flavor text, weight compared to everyday things, size compared to a child, generation, habitat, abilities |
| Entwicklung | The evolution chain and how each step is reached (level, item, friendship …) |
| Werte | Base stats |
| Schwächen | How hard each type of attack hits this Pokémon |

The artwork materializes out of the sprite as a mosaic. The cry plays at the press of a button. Arrows (or the arrow keys) lead to the previous and next Pokémon.

![Evolution tab](screenshots/evolution.webp)

## Quizzes

![Quiz menu](screenshots/quiz-menu.webp)

Every quiz is a run of **ten questions**. A progress bar shows each answer as right or wrong. At the end the result shows the score, one to three stars and the record for that quiz, which is kept on the device.

| Quiz | Question |
| --- | --- |
| Wer ist das? | Which Pokémon is behind the silhouette? The cry is a hint. |
| Welcher Typ? | Which of four types does this Pokémon have? |
| Wer hat mehr? | Which of two Pokémon is heavier, taller, faster or stronger? |
| Typen-Duell | Which attack is very effective against this Pokémon, or which one has no effect? |

The quizzes ask about the Pokémon of the current filter, so a quiz can be limited to one generation or type. No Pokémon comes up twice in one run. Number keys pick an answer, the right arrow key continues.

## Favorites on another device

With only favorites shown (star in the header), the list offers "Auf anderes Gerät übertragen": a QR code and a link like `/?favoriten=6.p.46` (dex numbers in base 36). Opening the link asks before adding those favorites; existing ones are never removed.

## Offline and as an app

The app can be installed from the browser and works without a connection once loaded. When a new version is published, a notice offers to reload. See [development.md](development.md#offline--updates) for details.
