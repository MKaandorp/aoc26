export const prerender = true;

// Emit `day/1/index.html` rather than `day/1.html`, so any static host (GitHub Pages
// included) serves the page instead of tripping over the `day/1/` data folder.
export const trailingSlash = 'always';
