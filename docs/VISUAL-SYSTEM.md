# OwnWise Academy - editorial visual system

The library should feel like a privately printed prospectus and a well-kept reading
room, not a retail trading app. Every visual decision below serves that idea.

## 1. Art direction

| Principle | Implementation |
|---|---|
| Warm paper, not white | Page canvas `#FCFAF5`, cards `#FFFDFA`, subtle panels `#F6F1E6` |
| Oxford ink for authority | Header, footer, mastheads and immersive sections in `#15243D` to `#0E1A2E` |
| Brass as the only "gold" | `#C2A05A` fills and rules; `#D8BE8A` for accent text on dark; `#7E5F22` for bronze text on paper |
| Forest for instruction | Primary links and actions in `#2F5D46`, never fluorescent |
| Burgundy for consequence | Investor-protection and destructive states in `#6E2B38` |
| Serif for voice | Newsreader for display and pull quotes; Plus Jakarta Sans for interface and body; JetBrains Mono for folios, figures and labels |
| Rules instead of boxes | Hairline `#E2DACA` rules, folio numerals and margin notes rather than heavy shadows |
| Photography as plates | Fine-art library imagery framed with an inset hairline and a printed caption (`Plate I`, `Plate II`) |

## 2. Commissioned imagery

Four plates were generated for this build and are stored in `public/images/`. They are
brand-owned assets, not stock photography, and they carry no third-party licence
obligation.

| File | Plate | Used on | Final size |
|---|---|---|---|
| `library-hero.jpg` | The library at dusk | Homepage hero, library masthead, Wing IV preview | 224 KB, 1920 px |
| `archive-desk.jpg` | The archive desk | Homepage exhibition, archives masthead, wing previews | 184 KB, 1400 px |
| `reading-room.jpg` | The reading room | Homepage organisations section, wing previews | 174 KB, 1400 px |
| `engraving.jpg` | The encyclopaedic plate | Reference masthead, instruments card, wing previews | 254 KB, 1200 px |

Total image weight: **833 KB**. The hero is loaded eagerly with high fetch priority; all
other plates are lazily loaded. Every plate sits beneath an oxford gradient, so the design
remains legible and intentional even if an image is slow or blocked.

## 3. Bespoke vector graphics

No icon font, no chart library, no stock illustration. All vectors live in
`src/components/Ornaments.tsx` and inherit the palette tokens.

- **Crest** - shield, open book, ascending rule and knowledge point. Used in the hero,
  library mastheads, footer and as a watermark behind the manifesto.
- **ArchColonnade** - a classical arcade pattern used as a low-opacity section watermark.
- **ContourField** - engraved topographic lines behind the exhibition section.
- **RuleOrnament** - a hairline rule with a centred lozenge, the academy's section divider.
- **EngravedChart** - a hand-drawn equity curve with a brass benchmark line that draws
  itself once on entry (`stroke-dasharray` animation).
- **StudyCandles** - muted candlesticks in forest and burgundy, outlined and staggered in.
  Deliberately not a live trading chart.
- **AllocationRing** - an illustrative asset-mix ring with a paper centre.
- **WarningSeal** - a letterpress-style seal reading "Question the promise", used in the
  investor-protection section.
- **Grain** and **Motes** - paper grain and slow-drifting motes that give dark surfaces
  depth without distracting from text.
- **ChapterMark** - a folio numeral with a hairline and a small-caps label.

## 4. Motion inventory

All motion is decorative, runs on the compositor where possible, and is disabled by
`prefers-reduced-motion`.

| Effect | Where | Duration / easing |
|---|---|---|
| Ken Burns drift | Hero plate | 34 s, alternate, ease-in-out |
| Staggered hero copy | Hero kicker to meta row | 1.1 s, 80-480 ms delays, cubic-bezier(0.22,1,0.36,1) |
| Pointer spotlight | Hero | Follows pointer, radial brass glow at 16% |
| Paper motes | Hero | 14-23 s float loops, staggered |
| Wing marquee | Below hero | 44 s linear, paused on hover |
| Scroll reveal | Every section | 0.9-1 s, blur(6px) to 0, 22 px rise, optional delay |
| Counters | Hero slip, prospectus | 1.7 s ease-out-expo |
| Plate preview | Wing index hover / focus | 380-520 ms fade and scale, subtitle recedes to 32% |
| Card lift | Instrument triptych, tilt | 520 ms, 4 degree maximum tilt |
| Chart draw | Reference card | 2.4 s stroke-dashoffset |
| Candle stagger | Chart card | 90 ms per candle |
| Reading progress | Global, fixed | 2 px brass-to-forest gradient, 120 ms linear |
| Page entrance | Router main element | 620 ms rise and fade |
| Scroll cue | Hero bottom rail | 2.6 s looping brass filament |

Hover-only plate previews are hidden below the `lg` breakpoint, where they would obscure
text. Focus-visible states trigger the same preview, so the interaction is keyboard
accessible.

## 5. Accessibility guardrails

- Reveals are one-way: content never returns to `opacity: 0` after being read, so a
  scroll-back never hides a paragraph.
- Reduced motion sets every reveal to final state and stops all loops.
- Colour is never the only signal: gains and losses carry arrows and signs, and the
  warning seal carries words.
- Small text on oxford uses paper at 65% or higher, which clears 4.5:1. Brass is never
  used for small text on paper.
- Focus rings are 3 px forest with a 2 px offset, visible on both light and dark surfaces.
- Plates carry meaningful alternative text when informative, and empty alt text when used
  purely as a decorative preview.

## 6. Performance budget

| Item | Budget | Actual |
|---|---|---|
| Single-file bundle (JS + CSS) | under 800 KB | 758 KB |
| Gzip transfer | under 250 KB | 216 KB |
| Images | under 900 KB total | 833 KB |
| Third-party scripts | 0 | 0 |
| Fonts | 3 families, subset by Google Fonts | 3 |

No animation library was added. The motion primitives in
`src/components/motion.tsx` are about 200 lines and use IntersectionObserver,
requestAnimationFrame and CSS only.
