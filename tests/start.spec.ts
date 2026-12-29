import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { declineConsent, installNetworkGate } from "./helpers/network-gate";

const versions = [
  { path: "/", trade: "Werkstatt", business: "Betrieb", fallback: "Ihr Café", write: "Anfrage schreiben", title: "Eine neue Website gestalten", slogan: "LÄUFT", send: "Anfrage senden", success: "Nachricht gesendet!" },
  { path: "/en/", trade: "Garage", business: "Business", fallback: "Your Café", write: "Write to me", title: "Design a new website", slogan: "BACK", send: "Send enquiry", success: "Message sent" },
] as const;

const withoutWebGL = (page: Page) => page.addInitScript(() => {
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
    return type.startsWith("webgl") ? null : Reflect.apply(original, this, [type, ...rest]);
  } as typeof original;
});

test.beforeEach(async ({ context }) => {
  await declineConsent(context);
  await installNetworkGate(context);
});

for (const v of versions) {
  test(`${v.path}: name and trade reach the example, WhatsApp and the enquiry`, async ({ page }) => {
    const sent: unknown[] = [];
    await page.route("**/api/contact", async (route) => {
      sent.push(route.request().postDataJSON());
      await route.fulfill({ json: { success: true } });
    });
    await page.goto(v.path);
    const example = page.locator(".szene.s1");
    await expect(example.locator(".wer")).toHaveText(v.fallback);
    await page.locator("#name").fill("Muster & Söhne");
    await page.locator("#branchen").getByText(v.trade, { exact: true }).click();
    await expect(page.getByRole("radio", { name: v.trade, exact: true })).toBeChecked();
    await expect(example.locator(".wer")).toHaveText("Muster & Söhne");
    await expect(example.locator(".satz")).toContainText(v.slogan);
    await expect(page.locator("#stand")).toContainText("Muster & Söhne");

    const line = `${v.business}: Muster & Söhne (${v.trade})`;
    const whatsapp = await page.getByRole("link", { name: "WhatsApp", exact: true }).getAttribute("href");
    expect(new URL(whatsapp!).searchParams.get("text")).toContain(line);

    await page.getByRole("button", { name: v.write, exact: true }).click();
    const dialog = page.getByRole("dialog", { name: v.title });
    await expect(dialog.locator("textarea")).toHaveValue(new RegExp(line.replace(/[()]/g, "\\$&")));
    await dialog.locator('input[name="name"]').fill("Local Test");
    await dialog.locator('input[name="email"]').fill("test@example.com");
    await dialog.locator("#privacy-contact").check();
    // The suggested text alone is not an enquiry yet, and neither are spaces.
    const text = dialog.locator("textarea");
    await dialog.getByRole("button", { name: v.send }).click();
    await expect.poll(() => text.evaluate((el: HTMLTextAreaElement) => el.validity.customError)).toBe(true);
    const suggestion = await text.inputValue();
    await text.fill("   ");
    await dialog.getByRole("button", { name: v.send }).click();
    await expect.poll(() => text.evaluate((el: HTMLTextAreaElement) => el.validity.customError)).toBe(true);
    expect(sent).toEqual([]);
    await text.fill(suggestion + "Termine buchen");
    // A name made of spaces would arrive as an empty contact.
    const contact = dialog.locator("#contact-name");
    const entered = await contact.inputValue();
    await contact.fill("   ");
    await dialog.getByRole("button", { name: v.send }).click();
    await expect.poll(() => contact.evaluate((el: HTMLInputElement) => el.validity.customError)).toBe(true);
    expect(sent).toEqual([]);
    await contact.fill(entered);
    await dialog.getByRole("button", { name: v.send }).click();
    await expect(dialog.getByRole("status")).toContainText(v.success);
    expect(sent).toEqual([expect.objectContaining({ name: "Local Test", subject: v.title, message: expect.stringMatching(/Muster & Söhne[^]*Termine buchen$/) })]);
  });

  test(`${v.path}: the stage works without WebGL and without console noise`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => { if (message.type() === "error") problems.push(message.text()); });
    page.on("pageerror", (error) => problems.push(error.message));
    await withoutWebGL(page);
    await page.goto(v.path, { waitUntil: "networkidle" });
    await expect(page.locator(".ding img")).toBeVisible();
    await expect(page.locator("#stage")).not.toHaveClass(/live/);
    await page.locator("#branchen").getByText(v.trade, { exact: true }).click();
    const picture = page.locator(".ding img");
    await expect(picture).toHaveAttribute("src", "/images/start/werkstatt.webp");
    await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBe(560);
    expect(problems).toEqual([]);
  });

  test(`${v.path}: every service answers the cost question without a fixed package price`, async ({ page }) => {
    await page.goto(v.path);
    const costs = page.locator("#leistungen");
    await expect(costs).toContainText("70");
    // Decision of 5 December 2026. Change this test together with SHOW_PRICES.
    await expect(page.locator("main")).not.toContainText(/1[.,]890|3[.,]490|5[.,]990/);
    await expect(costs.getByRole("button")).toHaveCount(7);
  });

  test(`${v.path}: passes the accessibility audit and fits a narrow phone`, async ({ page }) => {
    await page.goto(v.path);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
    await page.setViewportSize({ width: 320, height: 640 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}

/** Lets the 3D stage run on the software renderer of a CI machine. */
const withStage = (page: Page) => page.addInitScript(() => {
  const context = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, options?: Record<string, unknown>) {
    return Reflect.apply(context, this, [type, options && { ...options, failIfMajorPerformanceCaveat: false }]);
  } as typeof context;
  const parameter = WebGL2RenderingContext.prototype.getParameter;
  WebGL2RenderingContext.prototype.getParameter = function (this: WebGL2RenderingContext, key: number) {
    return key === 0x9246 || key === 0x1f01 ? "Test GPU" : Reflect.apply(parameter, this, [key]);
  };
});

async function openStage(page: Page) {
  await page.goto("/");
  const available = await page.evaluate(() => Boolean(document.createElement("canvas").getContext("webgl2")));
  test.skip(!available, "this browser build has no WebGL 2, so the flat page is correct");
  await expect(page.locator("#stage")).toHaveClass(/live/, { timeout: 20_000 });
}

/** The object without the header, whose logo has its own motion and pause button. */
async function stagePicture(page: Page) {
  const box = (await page.locator(".ding").boundingBox())!;
  return () => page.screenshot({ clip: { x: box.x + 10, y: box.y + 10, width: box.width - 20, height: box.height - 20 } });
}

/**
 * Largest colour difference (0..255) between two screenshots. The browser may round
 * single pixels by one step between two identical frames, so comparing bytes is too strict.
 */
async function difference(page: Page, a: Buffer, b: Buffer) {
  return page.evaluate(async (files) => {
    const [first, second] = await Promise.all(files.map(async (file) => {
      const image = await createImageBitmap(new Blob([Uint8Array.from(atob(file), (c) => c.charCodeAt(0))], { type: "image/png" }));
      const context = new OffscreenCanvas(image.width, image.height).getContext("2d")!;
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, image.width, image.height).data;
    }));
    if (first.length !== second.length) return 255;
    let largest = 0;
    for (let i = 0; i < first.length; i++) largest = Math.max(largest, Math.abs(first[i] - second[i]));
    return largest;
  }, [a.toString("base64"), b.toString("base64")]);
}

test("the 3D stage comes to rest by itself, then only turns by dragging and reacts to a click", async ({ page }) => {
  test.slow();
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") problems.push(message.text()); });
  await withStage(page);
  await openStage(page);
  const selected = page.locator("#branchen input:checked");
  const trade = await selected.inputValue();
  // Without a pause button nothing may move on its own for more than five seconds.
  await page.waitForTimeout(5000);
  const picture = await stagePicture(page);
  const rest = await picture();
  await page.waitForTimeout(4000);
  expect(await difference(page, rest, await picture())).toBeLessThanOrEqual(2);
  await expect(selected).toHaveValue(trade);
  const box = (await page.locator(".ding").boundingBox())!;
  const x = box.x + box.width * 0.7, y = box.y + box.height * 0.5;
  const moves = () => expect.poll(async () => difference(page, rest, await picture()), { timeout: 10_000, intervals: [100] }).toBeGreaterThan(16);
  const rests = () => expect.poll(async () => {
    const before = await picture();
    await page.waitForTimeout(1000);
    return difference(page, before, await picture());
  }, { timeout: 30_000 }).toBeLessThanOrEqual(2);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 60, y, { steps: 6 });
  await page.mouse.up();
  await moves();
  await rests();
  await page.mouse.click(x, y);
  await moves();
  await rests();
  expect(problems).toEqual([]);
});

/** Scrolls to the middle of a scene and waits until it is fully shown. */
async function showScene(page: Page, i: number) {
  await page.evaluate((index) => {
    const stage = document.querySelector<HTMLElement>("#stage")!, vh = document.querySelector(".fest")!.clientHeight, length = vh * 0.95;
    scrollTo({ top: scrollY + stage.getBoundingClientRect().top + stage.offsetHeight - vh - 3 * length + (index + 0.5) * length, behavior: "instant" });
  }, i);
  await expect(page.locator(`.szene.s${i + 1}`)).toHaveCSS("opacity", "1");
}

test("every scene fits the screen beside its object, for every trade", async ({ page }) => {
  test.slow();
  await withoutWebGL(page);
  for (const path of ["/", "/en/"]) {
    await page.goto(path);
    for (const trade of ["cafe", "baeckerei", "friseur", "schreiner", "werkstatt", "gasthaus"]) {
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.locator(`#branchen label:has(input[value=${trade}])`).click();
      for (const i of [0, 1, 2]) {
        await showScene(page, i);
        if (i === 2) await page.locator(".s3 .knopf").click();
        const { gap, below, right } = await page.evaluate((index) => {
          const parts = [...document.querySelectorAll(`.szene.s${index + 1} > *`)].map((el) => el.getBoundingClientRect()).filter((r) => r.height);
          const thing = document.querySelector(".ding")!.getBoundingClientRect();
          return { gap: parts[0].top - thing.bottom, below: innerHeight - Math.max(...parts.map((r) => r.bottom)), right: innerWidth - Math.max(...parts.map((r) => r.right)) };
        }, i);
        const where = `${path} ${trade} scene ${i + 1}`;
        if (page.viewportSize()!.width < 860) expect(gap, where).toBeGreaterThan(-24);
        expect(below, where).toBeGreaterThanOrEqual(0);
        expect(right, where).toBeGreaterThanOrEqual(0);
      }
    }
  }
});

test("on phones the object stays between the lead and the name field", async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 860, "side by side on wide screens");
  for (const [width, height] of [[390, 664], [375, 553], [430, 932]]) {
    await page.setViewportSize({ width, height });
    for (const path of ["/", "/en/"]) {
      await page.goto(path);
      const { above, below } = await page.evaluate(() => {
        const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect(), thing = box(".ding i");
        return { above: thing.top - box(".unter").bottom, below: box("#name").top - thing.bottom };
      });
      expect(above, `${path} ${width}x${height}`).toBeGreaterThanOrEqual(0);
      expect(below, `${path} ${width}x${height}`).toBeGreaterThanOrEqual(0);
    }
  }
});

test("the scenes can be used by touch and keyboard and pass the accessibility audit", async ({ page }) => {
  test.slow();
  await page.goto("/");
  await page.locator("#name").fill("Muster & Söhne");
  for (const i of [0, 1, 2]) {
    await showScene(page, i);
    if (i === 1) {
      await page.locator(".s2").getByRole("button", { name: "Mehr" }).click();
      await expect(page.locator(".s2 output")).toHaveText("Tisch für 5, heute um 15 Uhr");
    }
    if (i === 2) {
      await page.locator(".s3 .knopf").click();
      await expect(page.locator(".post")).toContainText("Neue Anfrage für Muster & Söhne");
      await expect(page.locator(".post")).toContainText("Tisch für 5");
      await page.waitForTimeout(600);
    }
    const { violations } = await new AxeBuilder({ page }).include("#stage").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
  }
});

test("a name typed while the page is still starting is kept", async ({ page }) => {
  test.slow();
  await page.addInitScript(() => {
    // Types as soon as the field exists, before any of the page's own scripts can react.
    new MutationObserver((_, observer) => {
      const field = document.querySelector<HTMLInputElement>("#name");
      if (!field) return;
      observer.disconnect();
      field.value = "Muster & Söhne";
      field.dispatchEvent(new Event("input", { bubbles: true }));
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto("/");
  await expect(page.locator(".s1 .wer")).toHaveText("Muster & Söhne");
  await expect(page.locator("#name")).toHaveValue("Muster & Söhne");
});

test("scrolling on right after choosing a trade is not undone", async ({ page }) => {
  await page.goto("/");
  // The first drawn frame sets the opacity, so the page is ready to react.
  await expect(page.locator(".held")).toHaveAttribute("style", /opacity/);
  const [before, after] = await page.evaluate(async () => {
    document.querySelector<HTMLInputElement>("#branchen input[value=friseur]")!.focus({ preventScroll: true });
    scrollTo({ top: innerHeight * 2, behavior: "instant" });
    const start = scrollY;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    return [start, scrollY];
  });
  expect(before).toBeGreaterThan(0);
  expect(after).toBe(before);
});

test("the enquiry names only what the visitor entered", async ({ page }) => {
  test.slow();
  await withStage(page);
  await openStage(page);
  // The example starts with a café. That is not the visitor's choice and must never reach the message.
  await expect(page.getByRole("radio", { name: "Café" })).toBeChecked();
  await page.getByRole("button", { name: "Anfrage schreiben" }).click();
  const dialog = page.getByRole("dialog", { name: "Eine neue Website gestalten" });
  await expect(dialog.locator("textarea")).toHaveValue("");
  await page.keyboard.press("Escape");
  await page.locator("#name").fill("Metzgerei Schmidt");
  await page.getByRole("button", { name: "Angebot anfragen" }).click();
  await expect(dialog.locator("textarea")).toHaveValue(/Angebot[^]*Betrieb: Metzgerei Schmidt\n/);
  await expect(dialog.locator("textarea")).not.toHaveValue(/Café/);
  await page.keyboard.press("Escape");
  // Going back to the form by keyboard brings it into view again.
  await page.locator("#name").focus();
  await expect(page.locator("#name")).toBeInViewport();
  await expect(page.locator(".held")).toHaveCSS("opacity", "1");
  // The same when the field is already at the edge of the screen and the browser would not scroll at all.
  await page.evaluate(() => {
    const field = document.querySelector<HTMLInputElement>("#name")!;
    field.blur();
    scrollBy({ top: field.getBoundingClientRect().top - 90, behavior: "instant" });
  });
  await expect(page.locator(".held")).not.toHaveCSS("opacity", "1");
  await page.evaluate(() => document.querySelector<HTMLInputElement>("#name")!.focus({ preventScroll: true }));
  await expect(page.locator(".held")).toHaveCSS("opacity", "1");
  // Confirming the trade that is already selected counts as a choice.
  await page.locator("#branchen").getByText("Café", { exact: true }).click();
  await page.getByRole("button", { name: "Angebot anfragen" }).click();
  await expect(dialog.locator("textarea")).toHaveValue(/Metzgerei Schmidt \(Café\)/);
});

test("entries made before the page is ready are kept", async ({ page }) => {
  await page.route("**/_next/static/chunks/*.js", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    await route.continue();
  });
  await page.goto("/", { waitUntil: "commit" });
  await page.locator("#name").fill("Salon Eva");
  await page.locator("#branchen").getByText("Friseur", { exact: true }).click();
  // The contact text is written by React, so this also proves that the page has taken over.
  await expect(page.locator("#stand")).toContainText("Salon Eva", { timeout: 15_000 });
  await expect(page.locator("#name")).toHaveValue("Salon Eva");
  await expect(page.getByRole("radio", { name: "Friseur" })).toBeChecked();
  const whatsapp = await page.getByRole("link", { name: "WhatsApp", exact: true }).getAttribute("href");
  expect(new URL(whatsapp!).searchParams.get("text")).toContain("Salon Eva (Friseur)");
});

// Run against a build made with the same NEXT_PUBLIC_DRAFT_URL; empty in the normal build.
const draftUrl = process.env.NEXT_PUBLIC_DRAFT_URL ?? "";

test("the way into the automatic preview follows its switch", async ({ page }) => {
  for (const [path, button, href] of [["/", "Kostenlosen Entwurf anfordern", draftUrl], ["/en/", "Request my free draft", `${draftUrl}?lang=en`]] as const) {
    await page.goto(path);
    const entries = page.getByRole("link", { name: button });
    if (!draftUrl) {
      await expect(entries).toHaveCount(0);
      continue;
    }
    await expect(entries).toHaveCount(3);
    for (const entry of await entries.all()) await expect(entry).toHaveAttribute("href", href);
    await expect(page.locator("#ablauf ol")).toContainText(path === "/" ? "wird sie geprüft und von mir freigegeben. Ist ein Platz frei, haben Sie nach 24 Stunden" : "it’s checked and I approve it. If a place is free, you’ll have your private link and password after 24 hours");
    // No leftover promise of a personal check before the preview.
    await expect(page.locator("#ablauf")).not.toContainText(/prüfe zuerst|ob ich eine Vorschau|quick look|whether I can build/);
  }
});

test("the free preview is promised only after a project check", async ({ page }) => {
  test.skip(Boolean(draftUrl), "the automatic preview has its own promise");
  for (const [path, condition, whole] of [["/", "Ich prüfe zuerst kurz, ob Ihr Projekt passt.", "komplette Website"], ["/en/", "First I’ll take a quick look at whether your project is a good fit.", "complete website"]] as const) {
    await page.goto(path);
    const steps = page.locator("#ablauf");
    await expect(steps.locator("ol")).toContainText(whole);
    const answer = steps.locator("details").last();
    await answer.locator("summary").click();
    await expect(answer).toContainText(condition);
    await expect(answer).toContainText(whole);
  }
});

test("old section links lead to the About page", async ({ page }) => {
  for (const prefix of ["/", "/en/"]) for (const hash of ["#q-und-doc", "#lieblingsorte"]) {
    await page.goto("about:blank");
    await page.goto(prefix + hash);
    await expect(page).toHaveURL(`${prefix}ueber-mich/${hash}`);
    await expect(page.locator(hash)).toBeInViewport();
  }
});

test("the German homepage links every product and names those in development", async ({ page }) => {
  await page.goto("/");
  const products = page.locator("#produkte");
  for (const site of ["trainerfinden.de", "kinevato.com", "gymatlas.de", "athlevato.com"]) {
    await expect(products.locator(`a[href="https://${site}/"]`)).toHaveCount(1);
  }
  await expect(products.getByText(/in Entwicklung/)).toHaveCount(2);
});

test("reduced motion keeps the chosen trade on stage", async ({ page }) => {
  test.slow();
  await withStage(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openStage(page);
  await page.waitForTimeout(10_000);
  await expect(page.getByRole("radio", { name: "Café" })).toBeChecked();
});

test("the homepage leads to the whole story and back", async ({ page }) => {
  for (const prefix of ["/", "/en/"]) {
    await page.goto(prefix);
    await page.locator(`#ueber-mich a[href="${prefix}ueber-mich/"]`).click();
    await expect(page).toHaveURL(prefix + "ueber-mich/");
    await expect(page.locator("h1")).toHaveText(prefix === "/" ? "Über mich" : "About me");
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
    await page.locator("header .brand a").click();
    await expect(page).toHaveURL(prefix);
  }
});
