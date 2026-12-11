import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://connect.facebook.net/**', route => route.abort());
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('all concern bubbles appear on entry without scrolling and stay readable when revisited', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const conversation = page.locator('.concerns');
  const steps = conversation.locator('.concern-step');
  await expect(steps).toHaveCount(4);
  for (const bubble of await conversation.locator('.concern').all()) {
    await expect(bubble).toHaveCSS('opacity', '1');
  }
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  const borders = await conversation.locator('.concern').evaluateAll(elements => elements.map(element => ({
    box: getComputedStyle(element).borderTopColor,
    tail: getComputedStyle(element, '::after').borderRightColor,
  })));
  for (const border of borders) {
    expect(border.box).toMatch(/^rgba?\(0, 255, 75/);
    expect(border.tail).toBe(border.box);
  }

  const boxes = await steps.evaluateAll(elements => elements.map(element => {
    const { left, top } = element.getBoundingClientRect();
    return { left, top };
  }));
  expect(boxes[0].left).toBeLessThan(boxes[1].left);
  expect(boxes[2].left).toBeLessThan(boxes[3].left);
  expect(boxes.every((box, index) => index === 0 || box.top > boxes[index - 1].top)).toBe(true);

  await steps.last().scrollIntoViewIfNeeded();
  await steps.first().scrollIntoViewIfNeeded();
  for (const bubble of await conversation.locator('.concern').all()) {
    await expect(bubble).toHaveCSS('opacity', '1');
  }
});

test('reduced motion makes all concern bubbles readable immediately and after a preference change', async ({ page }) => {
  await page.goto('/');
  const bubbles = page.locator('.concerns .concern');
  await expect(bubbles).toHaveCount(4);
  for (const bubble of await bubbles.all()) {
    await expect(bubble).toHaveCSS('animation-name', 'none');
    await expect(bubble).toHaveCSS('opacity', '1');
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(bubbles.first()).toHaveCSS('animation-name', /concern-enter/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const bubble of await bubbles.all()) {
    await expect(bubble).toHaveCSS('animation-name', 'none');
    await expect(bubble).toHaveCSS('opacity', '1');
    await expect(bubble).toHaveCSS('transform', 'none');
  }
});

test('the creative rail pauses on request and resumes after the visitor leaves its controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const rail = page.getByRole('region', { name: '지금까지 시도한 마케팅 방법' });
  const track = rail.locator('.motion-rail__track');
  await rail.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(track).toHaveCSS('animation-play-state', 'running');
  const initialTransform = await track.evaluate(element => getComputedStyle(element).transform);
  await expect.poll(() => track.evaluate(element => getComputedStyle(element).transform)).not.toBe(initialTransform);

  await rail.getByRole('button', { name: '지금까지 시도한 마케팅 방법 자동 이동 일시정지' }).click();
  const resume = rail.getByRole('button', { name: '지금까지 시도한 마케팅 방법 자동 이동 재생' });
  await expect(resume).toHaveAttribute('aria-pressed', 'true');
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  await resume.click();
  await expect(rail.getByRole('button')).toHaveAttribute('aria-pressed', 'false');
  // Keyboard focus intentionally pauses motion even after the user selects play.
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  await page.locator('#attempts .section-heading').click();
  await page.mouse.move(0, 0);
  await expect(track).toHaveCSS('animation-play-state', 'running');
  await rail.locator('.motion-rail__viewport').focus();
  await expect(track).toHaveCSS('animation-play-state', 'paused');
});

test('reduced motion leaves the creative examples available without autoplay', async ({ page }) => {
  await page.goto('/');
  const rail = page.getByRole('region', { name: '지금까지 시도한 마케팅 방법' });
  await rail.scrollIntoViewIfNeeded();
  await expect(rail.getByRole('button', { name: /자동 이동 꺼짐/ })).toBeDisabled();
  await expect(rail.locator('.motion-rail__track')).toHaveCSS('animation-name', 'none');
  await expect(rail.getByRole('img')).toHaveCount(3);
  const viewport = rail.locator('.motion-rail__viewport');
  await viewport.focus();
  await expect(viewport).toBeFocused();
});

test('the customer example rail moves continuously, loops without a gap, and pauses on request', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  for (const label of ['고객사 실제 적용 사례']) {
    const rail = page.getByRole('region', { name: label, exact: true });
    const track = rail.locator('.motion-rail__track');
    await rail.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    await expect(track).toHaveCSS('animation-play-state', 'running');
    const start = await track.evaluate(element => getComputedStyle(element).transform);
    await expect.poll(() => track.evaluate(element => getComputedStyle(element).transform)).not.toBe(start);
    await expect.poll(() => rail.locator('img').evaluateAll(images => images.every(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0))).toBe(true);
    const loop = await track.evaluate(element => {
      const animation = element.getAnimations()[0];
      const timing = animation.effect!.getTiming();
      animation.pause();
      animation.currentTime = 0;
      const start = element.children[0].getBoundingClientRect().left;
      animation.currentTime = Number(timing.duration) - 1;
      const end = element.children[1].getBoundingClientRect().left;
      animation.play();
      return { gap: Math.abs(end - start), repeatsForever: timing.iterations === Infinity };
    });
    expect(loop.repeatsForever).toBe(true);
    expect(loop.gap).toBeLessThan(1);
    await rail.getByRole('button', { name: `${label} 자동 이동 일시정지` }).click();
    await expect(track).toHaveCSS('animation-play-state', 'paused');
    await expect(rail.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  }
});

test('reduced motion keeps every patent document accessible without autoplay', async ({ page }) => {
  await page.goto('/');
  for (const [label, count] of [['고객사 실제 적용 사례', 5]] as const) {
    const rail = page.getByRole('region', { name: label, exact: true });
    await rail.scrollIntoViewIfNeeded();
    await expect(rail.getByRole('button', { name: /자동 이동 꺼짐/ })).toBeDisabled();
    await expect(rail.getByRole('img')).toHaveCount(count);
    await expect(rail.locator('.motion-rail__track')).toHaveCSS('animation-name', 'none');
    const viewport = rail.locator('.motion-rail__viewport');
    await viewport.focus();
    await viewport.press('ArrowRight');
    await expect.poll(() => viewport.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
    for (const image of await rail.getByRole('img').all()) await expect(image).toHaveCSS('object-fit', 'contain');
  }
  await expect(page.locator('#deliverables .motion-rail')).toHaveCount(0);
  await expect(page.locator('#deliverables img')).toHaveCount(1);
  await expect(page.locator('#deliverables img')).toHaveAttribute('src', /certificate\.png$/);
});

test('example tabs expose the selected material and support arrow-key changes', async ({ page }) => {
  await page.goto('/');
  const detail = page.getByRole('tab', { name: '상세페이지 활용' });
  const video = page.getByRole('tab', { name: '광고 영상 활용' });
  await detail.focus();
  await detail.press('ArrowRight');
  await expect(video).toHaveAttribute('aria-selected', 'true');
  await expect(video).toBeFocused();
  await expect(page.getByRole('tabpanel').getByRole('img')).toHaveAttribute('src', /ad-example\.gif$/);
  await video.press('ArrowLeft');
  await expect(detail).toHaveAttribute('aria-selected', 'true');
  await expect(detail).toBeFocused();
  const panel = page.getByRole('tabpanel');
  const image = panel.getByRole('img');
  await expect(image).toHaveAttribute('src', /detail-example\.png$/);
  await expect(panel.getByRole('button', { name: /크게 보기/ })).toHaveCount(0);
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(element => (element as HTMLImageElement).naturalHeight)).toBeGreaterThan(0);
  const aspectDifference = await image.evaluate(element => {
    const image = element as HTMLImageElement;
    const box = image.getBoundingClientRect();
    return Math.abs(box.width / box.height - image.naturalWidth / image.naturalHeight);
  });
  expect(aspectDifference).toBeLessThan(0.01);
});

test('mobile menu closes with Escape, section navigation, and an outside click', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('.nav-toggle');
  const nav = page.getByRole('navigation', { name: '주요 메뉴' });
  await expect(nav).toBeHidden();
  await toggle.click();
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await nav.getByRole('link', { name: '패키지 안내', exact: true }).click();
  await expect(page).toHaveURL(/#pricing$/);
  await expect(nav).toBeHidden();
  await expect(page.locator('#pricing')).toBeInViewport();
  await toggle.click();
  await page.locator('#pricing .section-heading h2').click();
  await expect(nav).toBeHidden();
});

test('mobile consultation remains available mid-page and yields to the final CTA', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const sticky = page.locator('.sticky-consult');
  await expect(sticky).toHaveAttribute('aria-hidden', 'true');
  await page.locator('#process').scrollIntoViewIfNeeded();
  await expect(sticky).toHaveAttribute('aria-hidden', 'false');
  await expect(sticky.getByRole('link')).toBeInViewport();
  await page.locator('#apply').scrollIntoViewIfNeeded();
  await expect(sticky).toHaveAttribute('aria-hidden', 'true');
  await expect(sticky).toHaveAttribute('inert', '');
});
