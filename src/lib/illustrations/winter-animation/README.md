# Winter journey

A small animated SVG storybook scene. No runtime dependencies beyond Svelte 5 for the component.

## SvelteKit
Copy `WinterJourney.svelte` into `src/lib/illustrations/` and use it in a page:

```svelte
<script lang="ts">
    import WinterJourney from '$lib/illustrations/WinterJourney.svelte';
</script>

<WinterJourney />
```

The component uses the theme's `--color-paper`, `--color-ink`, `--color-muted`, `--color-border`, `--color-accent` and `--color-secondary` variables, with fallback colors. It includes a pause button and respects reduced-motion preferences.

## Other files
- `preview.html`: open directly in a modern browser; no server or build required.
- `winter-journey.svg`: standalone CSS-animated SVG, without a pause button. Can be used as an image; inline the Svelte component instead if you want controls.

The elf's walk, limb swing, scarf movement and falling snow use CSS keyframes. Edit `journey` for travel speed, `stride` for the walking motion, and `snow` for snowfall speed.
