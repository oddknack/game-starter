# Visual contract

The input demo uses these defaults. When building the first screen, record the character silhouette, camera, lighting, materials, interaction area and reference paths here. Update [tokens.css](src/styles/tokens.css) in the same change.

| Element | Demo convention |
| --- | --- |
| Layout | Center the action in portrait orientation and respect safe insets on all sides. |
| Color | Use `--paper` for surfaces, `--ink` for text and outlines, and `--accent` for actions and lit lamps. |
| Controls | Use an 18px corner radius, 16px gap, 52px minimum height, 4px pressed offset and visible keyboard focus. |
| Feedback | Pair filled and empty lamps with a text counter. Render labels and numbers in code. |

Reuse components and tokens across the menu, game and results screens. Compare matching states on small displays, in grayscale, on light and dark backgrounds and with long translations.
