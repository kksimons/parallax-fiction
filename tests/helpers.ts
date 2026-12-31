import type { Page, Locator } from '@playwright/test';

const INPUT = 'input[placeholder="type a command..."]';
const OUTPUT = '.text-output';

export class GamePage {
	readonly page: Page;
	readonly input: Locator;
	readonly output: Locator;

	constructor(page: Page) {
		this.page = page;
		this.input = page.locator(INPUT);
		this.output = page.locator(OUTPUT);
	}

	async goto() {
		await this.page.goto('/');
		await this.page.addInitScript(() => {
			window.confirm = () => true;
		});
		await this.input.waitFor({ state: 'visible' });
	}

	async reset() {
		await this.page.evaluate(() => {
			localStorage.removeItem('parallax_save_v1');
		});
		await this.page.reload();
		await this.input.waitFor({ state: 'visible' });
	}

	async command(text: string) {
		await this.input.fill(text);
		await this.input.press('Enter');
		await this.page.waitForTimeout(100);
	}

	async getOutputText(): Promise<string> {
		return (await this.output.textContent()) ?? '';
	}

	async getLastLines(count = 5): Promise<string[]> {
		const lines = await this.output.locator('div.line').allTextContents();
		return lines.slice(-count);
	}

	async waitForOutput(text: string, timeout = 10000): Promise<void> {
		await this.page.waitForFunction(
			(needle: string) => {
				const el = document.querySelector('.text-output');
				return el?.textContent?.includes(needle) ?? false;
			},
			text,
			{ timeout }
		);
	}

	async roomLabel(): Promise<string> {
		return (await this.page.locator('.chapter-label').textContent()) ?? '';
	}

	async inventory(): Promise<string[]> {
		const badges = await this.page.locator('.inv-badge').allTextContents();
		return badges;
	}

	async inventoryText(): Promise<string> {
		return (await this.page.locator('.inv-strip').textContent()) ?? '';
	}

	async hasText(text: string): Promise<boolean> {
		const output = await this.getOutputText();
		return output.includes(text);
	}

	async getState(): Promise<Record<string, unknown>> {
		return this.page.evaluate(() => {
			const raw = localStorage.getItem('parallax_save_v1');
			return raw ? JSON.parse(raw) : {};
		});
	}

	async getFlag(key: string): Promise<boolean | number | string | undefined> {
		const state = await this.getState();
		return (state.flags as Record<string, boolean | number | string>)?.[key];
	}

	async getCurrentRoom(): Promise<string> {
		const state = await this.getState();
		return state.currentRoom as string;
	}

	async verbButtons(): Promise<string[]> {
		return this.page.locator('button.verb').allTextContents();
	}

	async clickVerb(verb: string) {
		await this.page.locator(`button.verb`, { hasText: verb }).click();
	}
}
