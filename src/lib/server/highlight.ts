import { createCssVariablesTheme, createHighlighter, type Highlighter } from 'shiki';

/**
 * Colours come from CSS variables (`--shiki-*`), mapped onto the design
 * palette in `src/lib/styles/theme.css`.
 */
const theme = createCssVariablesTheme({ name: 'storybook', variablePrefix: '--shiki-' });

let highlighter: Promise<Highlighter> | undefined;

/** Highlights TypeScript source to an HTML `<pre>` block. Runs on the server/at prerender only. */
export async function highlight(code: string): Promise<string> {
	highlighter ??= createHighlighter({ themes: [theme], langs: ['typescript'] });
	return (await highlighter).codeToHtml(code, { lang: 'typescript', theme: 'storybook' });
}

/** Extracts the full text of `export function <name>` from a module's source. */
export function extractFunction(source: string, name: string): string {
	const start = source.indexOf(`export function ${name}`);
	if (start === -1) throw new Error(`Function ${name} not found`);
	const end = source.indexOf('\n}\n', start);
	return source.slice(start, end + 2);
}
