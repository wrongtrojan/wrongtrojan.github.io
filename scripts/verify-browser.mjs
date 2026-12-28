import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));

await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.getByRole('heading', { level: 1, name: '木马' }).waitFor();
if (!await page.getByRole('heading', { level: 1, name: '木马' }).isVisible()) throw new Error('Homepage profile missing');
if (!await page.getByRole('heading', { level: 2, name: '笔记' }).isVisible()) throw new Error('Notes section missing');
if (!await page.getByRole('heading', { level: 2, name: '创作' }).isVisible()) throw new Error('Create section missing');
if (!await page.getByRole('heading', { level: 3, name: '计算机科学' }).isVisible()) throw new Error('CS column missing');
if (!await page.getByRole('heading', { level: 3, name: '数学' }).isVisible()) throw new Error('Math column missing');
if (!await page.locator('.note-topic').filter({ hasText: '数据结构与算法' }).isVisible()) throw new Error('Note categories missing');
if (await page.locator('.note-topic').count() < 9) throw new Error('Expected note category cards');
if (await page.getByRole('heading', { level: 2, name: '最近笔记' }).count()) throw new Error('Recent notes section should be removed');
if (await page.locator('[data-splash]').count()) throw new Error('Splash should be removed');
if (!await page.locator('[data-theme-toggle]').count()) throw new Error('Theme switcher missing');

const initialTheme = await page.locator('html').getAttribute('data-theme');
await page.locator('[data-theme-toggle]').click();
const toggledTheme = await page.locator('html').getAttribute('data-theme');
if (toggledTheme === initialTheme) throw new Error('Theme did not toggle');
await page.reload({ waitUntil: 'networkidle' });
if (await page.locator('html').getAttribute('data-theme') !== toggledTheme) throw new Error('Theme choice was not persisted');
await page.locator('[data-theme-toggle]').click();

await page.locator('[data-search-open]').click();
await page.locator('.search-dialog[open]').waitFor();
await page.locator('[data-search-close]').click();

await page.goto('http://localhost:4321/note/', { waitUntil: 'networkidle' });
if (!await page.locator('.article-card').filter({ hasText: '计算机科学' }).isVisible()) throw new Error('Note directory missing');
await page.locator('.article-card').filter({ hasText: '计算机科学' }).click();
await page.waitForURL('**/note/computerscience/');
if (!await page.locator('.article-card').filter({ hasText: '深入理解计算机系统' }).isVisible()) throw new Error('Nested directory missing');

await page.goto('http://localhost:4321/note/mathematics/analysis/一元函数的微积分/', { waitUntil: 'networkidle' });
if (!await page.getByRole('heading', { level: 1, name: '一元函数的微积分' }).isVisible()) throw new Error('Migrated title missing');
if (await page.locator('.katex').count() === 0) throw new Error('KaTeX output missing');

await page.goto('http://localhost:4321/note/computerscience/csapp/cpu/', { waitUntil: 'networkidle' });
if (!await page.getByRole('heading', { level: 1, name: 'CPU(RISC-V)' }).isVisible()) throw new Error('CPU note missing');

await page.goto('http://localhost:4321/note/computerscience/dsaa/二叉树/', { waitUntil: 'networkidle' });
if (!await page.getByRole('heading', { level: 1, name: '二叉树' }).isVisible()) throw new Error('DSAA directory missing');

await page.goto('http://localhost:4321/create/手术/', { waitUntil: 'networkidle' });
if (!await page.getByRole('heading', { level: 1, name: '手术' }).isVisible()) throw new Error('Novel page missing');

await page.goto('http://localhost:4321/create/', { waitUntil: 'networkidle' });
if (!await page.locator('.article-card').filter({ hasText: '朝圣之旅' }).isVisible()) throw new Error('Create listing missing');
await page.locator('.article-card').filter({ hasText: '朝圣之旅' }).click();
await page.waitForURL((url) => decodeURIComponent(url.pathname).includes('/create/朝圣之旅/'));
if (await page.locator('.article-card').count() < 5) throw new Error('Series listing missing');

await page.setViewportSize({ width: 390, height: 844 });
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.locator('[data-menu]').click();
if (!await page.locator('[data-menu-panel]').isVisible()) throw new Error('Mobile menu did not open');
await page.locator('[data-menu-panel] a[href="/create/"]').click();
await page.waitForURL('**/create/');

const relevantErrors = errors.filter((message) => !message.includes('giscus') && !message.includes('Failed to fetch'));
if (relevantErrors.length) throw new Error(`Browser errors: ${relevantErrors.join(' | ')}`);
await mkdir('.screenshots', { recursive: true });
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.screenshot({ path: '.screenshots/home-desktop.png', fullPage: true });
await page.locator('[data-theme-toggle]').click();
await page.screenshot({ path: '.screenshots/home-desktop-light.png', fullPage: true });
await page.setViewportSize({ width: 900, height: 1100 });
await page.goto('http://localhost:4321/note/mathematics/analysis/一元函数的微积分/', { waitUntil: 'networkidle' });
await page.screenshot({ path: '.screenshots/article-tablet.png', fullPage: false });
await page.setViewportSize({ width: 390, height: 844 });
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.screenshot({ path: '.screenshots/home-mobile.png', fullPage: false });
console.log('Browser verification passed: homepage, indexes, desktop, mobile, theme toggle, search, content, math, and hierarchy.');
await browser.close();
