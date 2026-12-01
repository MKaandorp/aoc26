# Design guide

## Design philosophy

The website is a cozy, minimal, illustrated storybook that teaches algorithmic thinking through narrative and interactive illustrations.

It should feel handcrafted, calm, approachable and timeless. It is a reading experience, not a software dashboard.

## Visual identity

- Background: warm paper (#FAF8F3).
- Foreground: soft black ink (#292824).
- Secondary text: pencil gray (#85827A).
- Dividers: oat (#E8E3D9).
- Primary accent: muted pine green (#647C69).
- Secondary accent: dusty terracotta (#B67C65).

Use monochrome styling wherever possible. Accent colors should communicate meaning, such as selected objects, successful results or important algorithm states.

## Typography

- Literata for headings and narrative text.
- DM Sans for navigation and interface controls.
- IBM Plex Mono for code and numerical data.
- Generous line spacing and clear typographic hierarchy.
- Avoid excessive bold text.

## Layout

- Single-column, reading-first layout.
- Maximum reading width of 680px.
- Illustrations may extend beyond the reading column.
- Generous whitespace between sections.
- Minimal navigation and unobtrusive controls.
- Responsive on desktop and mobile.

## Illustrations

- Prefer inline SVG.
- Use simple black line drawings with consistent stroke widths.
- Use slightly organic shapes where appropriate.
- Avoid photorealism, complex textures, shadows and gradients.
- Prefer recognizable physical objects over abstract diagrams.
- Illustrations must support the narrative or explain a concept.

## Interactivity

- Integrate interactions directly into illustrations.
- Use animation to communicate changes in algorithm state.
- Keep interactions intuitive and discoverable.
- Prefer simple transitions over elaborate animations.
- Provide accessible controls and respect reduced-motion preferences.
- Use actual TypeScript solution functions to drive visualizations.

## Chapter structure

Each chapter should naturally progress through:

1. An illustrated introduction.
2. The problem and its context.
3. An illustrative example.
4. An interactive explanation of the solution.
5. The underlying algorithm.
6. A short conclusion.

The structure should guide the reader without making every chapter look identical.

## Avoid

- Dashboard-style layouts.
- Excessive cards and containers.
- Bright colors and gradients.
- Glassmorphism.
- Large rounded corners.
- Stock photography.
- Decorative icons.
- Unnecessary animations.
- Generic chart components when a meaningful illustration would work better.

When in doubt, remove visual elements rather than add them.
