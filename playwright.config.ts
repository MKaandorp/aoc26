import { defineConfig } from '@playwright/test';
import process from 'node:process';

export default defineConfig({
	webServer: { command: 'pnpm build && pnpm preview', port: 4173 },
	testMatch: '**/*.e2e.{ts,js}',
	// In CI, also write an HTML report that the workflow uploads when tests fail.
	reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list'
});
