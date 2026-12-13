# OwnWise Academy - "Reading Room" palette

**Direction:** an academic library, not a brokerage terminal. Warm paper, oxford blue,
forest green, burgundy and brass. No neon, no pure black page, no pure white page, no
red/green candlestick shouting.

The implementation is in **`src/index.css`**. Colours are declared once as CSS custom
properties (`--ow-*`) and exposed to Tailwind through `@theme inline`, so a component can use
`bg-paper`, `text-ink`, `border-rule`, `bg-oxford`, `text-forest` and so on.

---

## 1. Core palette

### Surfaces

| Token | Hex | Use | Contrast note |
|---|---|---|---|
| `--ow-paper` | `#FCFAF5` | Page canvas (warm paper) | Reference background for all ratios below |
| `--ow-surface` | `#FFFDFA` | Reading panels and cards | Slightly lighter than canvas |
| `--ow-subtle` | `#F6F1E6` | Table headers, muted blocks | Muted text on this: 6.38:1 |
| `--ow-rule` | `#E2DACA` | Hairline borders | Decorative only |
| `--ow-rule-strong` | `#CEC4AF` | Emphasised rules, scrollbars | Decorative only |

### Text

| Token | Hex | Use | Contrast on paper | Verdict |
|---|---|---|---|---|
| `--ow-ink` | `#23262B` | Headings and body | **14.55:1** | AAA |
| `--ow-ink-soft` | `#3A3D42` | Secondary body | **10.45:1** | AAA |
| `--ow-muted` | `#5C574C` | Captions, metadata | **6.89:1** | AA / AAA large |
| `--ow-faint` | `#6F6A5C` | Small meta labels | **5.17:1** | AA |

### Institutional blues

| Token | Hex | Use | Contrast on paper |
|---|---|---|---|
| `--ow-oxford` | `#15243D` | Header, footer, mastheads | **14.89:1** |
| `--ow-oxford-deep` | `#0E1A2E` | Utility strip, footer base | 16.9:1 |
| `--ow-navy` | `#1D3557` | Wing II accent, links | **11.85:1** |

### Academic accents

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--ow-forest` | `#2F5D46` | Primary accent on paper, links, buttons | **7.25:1** on paper; 7.45:1 white on forest |
| `--ow-forest-deep` | `#244836` | Hover, emphasised accent text | **9.80:1** on paper |
| `--ow-burgundy` | `#6E2B38` | Serious warnings, Wing VII | **9.75:1** on paper |
| `--ow-brass` | `#C2A05A` | Institutional accent on oxford, rules | **6.27:1** on oxford. **Do not use for small text on paper** (2.6:1) |
| `--ow-brass-light` | `#D8BE8A` | Accent text on oxford | **8.62:1** on oxford |
| `--ow-brass-ink` | `#7E5F22` | Brass-family text on paper | **5.68:1** on paper |

### Tinted states

| Token | Hex | Text token on tint | Contrast |
|---|---|---|---|
| `--ow-sage` | `#E7EFE7` | `--ow-sage-ink` `#2E6B4F` | **5.37:1** |
| `--ow-rose` | `#F6E9E7` | `--ow-burgundy` `#6E2B38` | **8.58:1** |
| `--ow-brass-tint` | `#F6EFDD` | `--ow-brass-ink` `#7E5F22` | **5.16:1** |
| `--ow-slate-tint` | `#E8EEF4` | `--ow-slate-ink` `#31597F` | **6.27:1** |

---

## 2. Data and chart palette

| Token | Hex | Meaning | Contrast on paper |
|---|---|---|---|
| `--ow-up` | `#3F6B52` | Positive change, gains, "up" series | **5.86:1** |
| `--ow-down` | `#8C4A52` | Negative change, losses, "down" series | **6.26:1** |
| `--ow-flat` | `#6F6A5C` | Benchmark, unchanged, neutral | 5.17:1 |
| `--ow-grid` | `#E4DDD0` | Chart grid lines and axes | Decorative |

**Applying it to financial diagrams**

- Candles: outlined body in `--ow-up` / `--ow-down` with a subtle fill at 18% opacity. Do not
  use saturated red and green side by side.
- Volume: `--ow-rule-strong` bars, with the current period in `--ow-navy`.
- Forecast or illustrative series: dashed stroke in `--ow-brass`, never a solid line that
  could be mistaken for recorded data.
- Reference or benchmark series: `--ow-flat`.
- Always pair colour with shape or label: up triangles, down triangles, explicit `+` / `-`
  signs, or the words "gain" and "loss". Roughly 1 in 12 men has a colour-vision deficiency,
  and red/green is the most common confusion pair.
- Grid lines stay low-contrast; the data must be the strongest element on the chart.
- Never state performance in colour alone, and never animate a number as if it were a live feed.

---

## 3. Ready-to-use CSS custom properties

```css
:root {
  /* Surfaces */
  --ow-paper: #fcfaf5;
  --ow-surface: #fffdfa;
  --ow-subtle: #f6f1e6;
  --ow-rule: #e2daca;
  --ow-rule-strong: #cec4af;

  /* Text */
  --ow-ink: #23262b;
  --ow-ink-soft: #3a3d42;
  --ow-muted: #5c574c;
  --ow-faint: #6f6a5c;

  /* Blues */
  --ow-oxford: #15243d;
  --ow-oxford-deep: #0e1a2e;
  --ow-navy: #1d3557;

  /* Accents */
  --ow-forest: #2f5d46;
  --ow-forest-deep: #244836;
  --ow-burgundy: #6e2b38;
  --ow-brass: #c2a05a;
  --ow-brass-light: #d8be8a;
  --ow-brass-ink: #7e5f22;

  /* Accent roles */
  --ow-accent: var(--ow-forest);
  --ow-accent-strong: var(--ow-forest-deep);
  --ow-accent-on-dark: var(--ow-brass-light);

  /* States */
  --ow-sage: #e7efe7;
  --ow-sage-ink: #2e6b4f;
  --ow-rose: #f6e9e7;
  --ow-slate-tint: #e8eef4;
  --ow-slate-ink: #31597f;

  /* Charts */
  --ow-up: #3f6b52;
  --ow-down: #8c4a52;
  --ow-flat: #6f6a5c;
  --ow-grid: #e4ddd0;

  --ow-focus: #2f5d46;
}
```

### Tailwind v4 theme mapping

```css
@theme inline {
  --color-paper: var(--ow-paper);
  --color-surface: var(--ow-surface);
  --color-subtle: var(--ow-subtle);
  --color-rule: var(--ow-rule);
  --color-ink: var(--ow-ink);
  --color-ink-soft: var(--ow-ink-soft);
  --color-muted: var(--ow-muted);
  --color-faint: var(--ow-faint);
  --color-oxford: var(--ow-oxford);
  --color-oxford-deep: var(--ow-oxford-deep);
  --color-navy: var(--ow-navy);
  --color-forest: var(--ow-forest);
  --color-burgundy: var(--ow-burgundy);
  --color-brass: var(--ow-brass);
  --color-brass-ink: var(--ow-brass-ink);
  --color-accent: var(--ow-accent);
  --color-accent-strong: var(--ow-accent-strong);
  --color-up: var(--ow-up);
  --color-down: var(--ow-down);
}
```

Usage: `bg-paper`, `text-ink`, `border-rule`, `bg-oxford`, `text-brass`,
`text-accent hover:text-accent-strong`, `text-up`, `text-down`.

---

## 4. Dark study mode

`src/index.css` includes a complete `[data-theme="dark"]` remapping of the same variables:
deep oxford backgrounds (`#131E33`, `#1A2740`), warm off-white text (`#EDE9DF`) and lighter
accents so that saturation does not increase at night.

Measured dark-mode contrast:

| Pair | Ratio | Verdict |
|---|---|---|
| Ink `#EDE9DF` on paper `#131E33` | **13.73:1** | AAA |
| Muted `#B7B2A4` on paper | **7.86:1** | AAA |
| Faint `#9A9587` on paper | **5.57:1** | AA |
| Forest link `#8FC2A9` on paper | **8.29:1** | AAA |
| Brass `#D9BE85` on paper | **9.24:1** | AAA |
| Burgundy `#D89AA5` on paper | **7.20:1** | AAA |

Because all semantic utilities resolve through `var(--ow-*)`, adding `data-theme="dark"`
to the `<html>` element re-themes every component built on tokens. Components that still
use fixed hex values must be migrated before dark mode is enabled site-wide.

---

## 5. Accessibility rules for this palette

1. Body text uses `--ow-ink` or `--ow-ink-soft`; never brass on paper for small text.
2. On oxford surfaces, accent text uses `--ow-brass-light`, not forest. The `.on-dark`
   context class in `src/index.css` handles this automatically for `text-accent`.
3. Focus rings are 3px `--ow-focus` with a 2px offset; visible on paper and on oxford.
4. Colour is never the only carrier of meaning: gains and losses carry arrows and signs.
5. Reduced motion is respected globally (`prefers-reduced-motion`).
6. Long-form text is capped at a comfortable measure (64-75 characters) and 16px base size.
7. Charts provide a text alternative and accessible table equivalent.
8. Every interactive target is at least 24 by 24 CSS pixels, and 44px on primary actions.

## 6. What was removed

Neon teal `#0FB9A5`, neon bright green `#4ED9A8`, harsh red `#A3231F` and `#FF8C87`,
pure black `#000000`, near-black panels `#111820`, cream-green `#F6F5F1` and the high-contrast
gold `#F2C14E`. Emphasis now comes from serif typography, rules, numerals and whitespace
rather than saturated colour.
