import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';

const ogImagePath = '/images/og-image-20261001.png';

// Dismiss cookie banner for all smoke tests so it doesn't overlay page elements
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("cookie_consent", "denied"));
});

// All routes that must load without errors
const routes = ['/', '/en/', '/ueber-mich/', '/datenschutz/', '/impressum/'];

// Anchor sections on the homepage
const sections = ['leistungen', 'projekte', 'ueber-mich', 'kontakt'];

// All images expected on homepage with their src patterns
const expectedImages: { path: string; description: string; page?: string }[] = [
  { path: "michael-hero.webp", description: "Hero portrait" },
  { path: "schaeferhof-desktop.webp", description: "Schäferhof mockup" },
  { path: "limburg-lahn.jpg", description: "Limburg from the Old Lahn Bridge", page: "/ueber-mich/" },
];

// ── Page load ────────────────────────────────────────────────

for (const route of routes) {
  test(`${route} loads with status 200`, async ({ page }) => {
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
  });
}

// ── No console errors ────────────────────────────────────────

for (const route of routes) {
  test(`${route} has no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.goto(route, { waitUntil: 'networkidle' });
    expect(errors).toEqual([]);
  });
}

// ── Homepage sections exist ──────────────────────────────────

for (const id of sections) {
  test(`homepage section #${id} is present`, async ({ page }) => {
    await page.goto('/');
    const section = page.locator(`#${id}`);
    await expect(section).toBeAttached();
  });
}

// ── Navigation links ─────────────────────────────────────────

test('header navigation links point to valid anchors', async ({ page }) => {
  await page.goto('/');
  const navLinks = page.locator('nav a[href^="#"], header a[href^="#"]');
  const count = await navLinks.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const href = await navLinks.nth(i).getAttribute('href');
    if (href && href !== '#') {
      const anchor = href.replace('#', '');
      await expect(page.locator(`#${anchor}`)).toBeAttached();
    }
  }
});

test('footer contains legal links', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer a[href*="impressum"]')).toBeAttached();
  await expect(page.locator('footer a[href*="datenschutz"]')).toBeAttached();
});

// ── Images: all present and loaded ──────────────────────────

for (const img of expectedImages) {
  test(`image loaded: ${img.description}`, async ({ page }) => {
    await page.goto(img.page ?? '/', { waitUntil: 'networkidle' });
    const imgEl = page.locator(`img[src*="${img.path}"]:visible`).first();
    await expect(imgEl).toBeAttached();

    // Scroll into view to trigger lazy loading
    await imgEl.scrollIntoViewIfNeeded();

    // Verify image actually loaded (naturalWidth > 0)
    await expect.poll(() => imgEl.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  });
}

// ── Mobile: Hero portrait visible ────────────────────────────
// This is the exact bug from 03.04.2026 — hero was hidden on mobile

test('hero example and portrait are visible on mobile', async ({ page, browserName }) => {
  test.skip(browserName === 'chromium' && test.info().project.name === 'desktop-chrome', 'mobile-only test');
  test.skip(browserName === 'webkit' && test.info().project.name === 'desktop-safari', 'mobile-only test');

  await page.goto('/', { waitUntil: 'networkidle' });
  // The new hero shows an example page instead of the portrait: flat at first, in 3D where possible.
  const example = page.locator('.ding');
  await expect(example).toBeVisible();
  const box = (await example.boundingBox())!;
  expect(box.y).toBeGreaterThan(0);
  expect(box.y + box.height).toBeLessThanOrEqual(page.viewportSize()!.height);
  await expect(page.locator('img[src*="michael-hero"]').first()).toBeVisible();
});

test("the Body Process stage shows the intended screenshot on each viewport", async ({ page }) => {
  await page.goto("/fuer-fitness/");
  const stage = page.locator(".stage");
  const isMobile = (page.viewportSize()?.width ?? 0) <= 720;
  await expect(stage.locator('img[src*="body-process-start.webp"]')).toBeVisible({ visible: isMobile });
  await expect(stage.locator('img[src*="body-process-workstation.webp"]')).toBeVisible({ visible: !isMobile });
});

test("customer work and both safely linked demos are still available", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#projekte");
  await expect(section.locator("h3")).toHaveText(["Auf’m Schäferhof", "HEBELWERK – Personal Trainer", "Café Morgenlicht"]);
  const demoLinks = section.getByRole("link", { name: /^Demo öffnen / });
  await expect(demoLinks).toHaveCount(2);
  for (const link of await demoLinks.all()) {
    await expect(link.locator(".demo-open")).toBeVisible();
    await expect(link.locator(".demo-open")).toContainText("Demo öffnen");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
  await expect(section.getByRole("link", { name: /HEBELWERK/ })).toHaveAttribute("href", "/demo/hantel/");
  await expect(section.getByRole("link", { name: /Café Morgenlicht/ })).toHaveAttribute("href", "/demo/cafe/");
  const clientLinks = [
    [page.locator(".hof"), "https://aufmschaeferhof.de"],
  ] as const;
  for (const [area, url] of clientLinks) {
    const link = area.getByRole("link", { name: /live ansehen/ });
    await expect(link).toHaveAttribute("href", url);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

test("Schäferhof live link can receive keyboard focus with a visible ring", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const link = page.locator(".hof").getByRole("link", { name: "Auf’m Schäferhof live ansehen" });
  await link.focus();
  await expect(link).toBeFocused();
  expect(await link.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none");
});

// ── Contact form ─────────────────────────────────────────────

test("contact form has required fields, validates and can be closed", async ({ page }) => {
  await page.goto("/ueber-mich/");
  const trigger = page.getByRole("button", { name: "Kontakt aufnehmen" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Projekt besprechen" });
  for (const field of ["contact-name", "contact-email", "contact-subject", "contact-message"]) {
    await expect(dialog.locator(`#${field}`)).toBeVisible();
  }
  await dialog.getByRole("button", { name: "Anfrage senden" }).click();
  expect(await dialog.locator("textarea").evaluate((el: HTMLTextAreaElement) => el.validity.valueMissing)).toBe(true);
  await expect(dialog.locator("#privacy-contact")).toHaveAttribute("required", "");
  await expect(dialog.getByRole("link", { name: /Datenschutzerklärung/ })).toHaveAttribute("href", "/datenschutz/");
  await dialog.getByRole("button", { name: "Ohne Senden schließen" }).click();
  await expect(dialog).toBeHidden();
});

// ── Meta tags & SEO ──────────────────────────────────────────

test('homepage has essential meta tags', async ({ page }) => {
  await page.goto('/');

  const title = await page.title();
  expect(title.length).toBeGreaterThan(0);

  const desc = page.locator('meta[name="description"]');
  await expect(desc).toHaveAttribute('content', /.+/);

  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /.+/);
});

test('OG and Twitter reference the approved corrected social preview', async ({ page, request }) => {
  await page.goto('/');
  const expectedUrl = `https://hoeger.dev${ogImagePath}`;
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', expectedUrl);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', expectedUrl);

  // Fetch from the local build, never the production URL in the metadata.
  const response = await request.get(ogImagePath);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^image\/png(?:;|$)/);
  const image = await response.body();
  expect([...image.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  expect(image.readUInt32BE(16)).toBe(1200);
  expect(image.readUInt32BE(20)).toBe(630);
  expect(createHash('sha256').update(image).digest('hex')).toBe(
    'acde4e858be83812187fe76b2a7935ea4c0c89bd8518e6d0fb3bfcd39b1fb618'
  );
});

test('legal pages have robots meta tag', async ({ page }) => {
  for (const route of ['/datenschutz/', '/impressum/']) {
    await page.goto(route);
    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveAttribute('content', /.+/);
  }
});

// ── Accessibility basics ─────────────────────────────────────

test('all images have alt attributes', async ({ page }) => {
  await page.goto('/');
  const images = page.locator('img');
  const count = await images.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const alt = await images.nth(i).getAttribute('alt');
    expect(alt, `Image ${i} missing alt attribute`).not.toBeNull();
  }
});

test('page has exactly one h1', async ({ page }) => {
  await page.goto('/');
  const h1s = page.locator('h1');
  expect(await h1s.count()).toBe(1);
});

// ── Framer Motion: no stuck invisible content ────────────────
// Server-rendered HTML has opacity:0 — JS must animate to visible

test('no elements stuck at opacity:0 after page load', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });

  // Scroll through to trigger all IntersectionObserver callbacks
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 300) {
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await page.waitForTimeout(200);
  }
  await page.waitForTimeout(1000);

  // Check that no section-level elements remain invisible
  for (const id of sections) {
    const section = page.locator(`#${id}`);
    const opacity = await section.evaluate((el) => {
      return getComputedStyle(el).opacity;
    });
    expect(Number(opacity), `Section #${id} should be visible`).toBeGreaterThan(0);
  }
});

// ── Performance basics ───────────────────────────────────────

test('homepage loads within 5 seconds', async ({ page }) => {
  const start = Date.now();
  await page.goto('/', { waitUntil: 'networkidle' });
  const duration = Date.now() - start;
  expect(duration).toBeLessThan(5000);
});

// ── Image HTTP responses ─────────────────────────────────────

test('all image URLs return 200', async ({ page }) => {
  const imagePaths = [
    '/images/michael-hero.webp',
    '/images/body-process-desktop.webp',
    '/images/body-process-mobile.webp',
    '/images/schaeferhof-desktop.webp',
    '/images/schaeferhof-mobile.webp',
    '/images/michael-working.webp',
    '/images/michael-casual.webp',
    ogImagePath,
  ];

  for (const path of imagePaths) {
    const res = await page.goto(path);
    expect(res?.status(), `${path} should return 200`).toBe(200);
  }
});
