import { test, expect } from '@playwright/test';

// These browser checks are for CI. Local visual review uses the CUA browser.
test.beforeEach(async ({ page }) => {
  await page.route('https://connect.facebook.net/**', route => route.abort());
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('the sales story places the team and process after pricing and proof immediately before the final consultation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  const chapters = page.locator('main > section');
  expect(await chapters.evaluateAll(items => items.map(item => item.id)))
    .toEqual(['intro', 'attempts', 'patent', 'consumer-response', 'brand-positioning', 'product-consultation', 'pricing', 'expertise', 'process', 'deliverables', 'examples', 'eligibility', 'faq', 'results', 'apply']);
  expect(await page.locator('[data-sales-step]').evaluateAll(items => items.map(item => item.getAttribute('data-sales-step'))))
    .toEqual(['1', '2']);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('every primary heading and its inline emphasis stays pure white', async ({ page }) => {
  await page.goto('/');
  const headings = page.locator('h1, h2');
  expect(await headings.count()).toBeGreaterThan(1);
  const coloredText = await headings.evaluateAll(items => items.flatMap(heading =>
    [heading, ...heading.querySelectorAll('*')]
      .filter(element => (element.textContent ?? '').trim() && getComputedStyle(element).color !== 'rgb(255, 255, 255)')
      .map(element => ({ text: element.textContent, color: getComputedStyle(element).color }))));
  expect(coloredText).toEqual([]);
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('600 16px Pretendard'))).toBe(true);
});

test('the intro retains four concern bubbles and the patent section contains one showcase', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#intro .motion-stage')).toHaveCount(0);
  await expect(page.locator('.hero-copy + .concerns')).toHaveCount(1);
  await expect(page.locator('#intro .concern')).toHaveCount(4);
  await expect(page.locator('.patent-showcase')).toHaveCount(1);
  await expect(page.locator('#patent .patent-showcase')).toHaveCount(1);
  await expect(page.locator('#patent .motion-stage')).toHaveCount(0);
});

test('actual link CTR, package totals, and consultation destinations retain the supplied values', async ({ page }) => {
  await page.goto('/');
  const proof = page.locator('#results');
  await expect(proof).toContainText('실제 광고 링크 클릭률');
  await expect(proof.locator('.chart-row--before .motion-count__accessible')).toHaveText('3.41%');
  await expect(proof.locator('.chart-row--after .motion-count__accessible')).toHaveText('16.10%');
  await expect(proof.locator('.results-multiplier .motion-count__accessible')).toHaveText('4.72');
  await expect(proof.locator('.results-multiplier small')).toHaveText('배');
  await proof.locator('summary').click();
  await expect(proof.getByRole('button', { name: /실제 광고 링크 클릭률.*크게 보기/ })).toBeVisible();

  const pricing = page.locator('.pricing-grid');
  await expect(pricing.locator('article')).toHaveCount(2);
  await expect(pricing.locator('article').first()).toContainText('40만원');
  await expect(pricing.locator('article').first()).toContainText('특허출원 1건');
  await expect(pricing.locator('article').last()).toContainText('100만원');
  await expect(pricing.locator('article').last().locator('.price')).toHaveText('25만원');
  await expect(pricing.locator('article').last()).toContainText('특허출원 건당 금액');
  await expect(pricing.locator('article').last()).toContainText('4건 패키지');

  const consultations = page.locator('.consult-link');
  expect(await consultations.count()).toBeGreaterThan(0);
  for (const link of await consultations.all()) {
    await expect(link).toHaveAttribute('href', 'https://tally.so/r/ZjZ98a');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toHaveAttribute('data-consult-placement', /\S+/);
  }
  await expect(page.getByRole('link', { name: 'marketing@lawmun.com' })).toHaveAttribute('href', 'mailto:marketing@lawmun.com');
});

test('local consultation clicks report interest rather than a submitted lead', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => typeof window.fbq)).toBe('undefined');
  await page.evaluate(() => {
    const events: unknown[][] = [];
    Object.assign(window, { consultationEvents: events });
    window.fbq = (...args: unknown[]) => { events.push(args); };
    document.addEventListener('click', event => event.preventDefault(), true);
  });
  await page.locator('#hero-cta .consult-link').click();
  expect(await page.evaluate(() => (window as unknown as { consultationEvents: unknown[][] }).consultationEvents))
    .toEqual([['trackCustom', 'ConsultClick', { placement: 'hero' }]]);
});

test('phone, tablet, and desktop layouts avoid overflow and keep both packages side by side', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const overflow = await page.locator('.pricing-card, .process-list li, .faq-list, .hero-copy, .future-card').evaluateAll(elements =>
      elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.className));
    expect(overflow).toEqual([]);
    const packagePositions = await page.locator('.pricing-grid > .pricing-card').evaluateAll(cards => cards.map(card => {
      const { top, left, right } = card.getBoundingClientRect();
      return { top, left, right };
    }));
    expect(packagePositions).toHaveLength(2);
    expect(Math.abs(packagePositions[1].top - packagePositions[0].top)).toBeLessThanOrEqual(1);
    expect(packagePositions[1].left).toBeGreaterThanOrEqual(packagePositions[0].right);
  }
});
