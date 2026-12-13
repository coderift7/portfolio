import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { declineConsent, installApiMocks, installNetworkGate } from "./helpers/network-gate";

const paths = ["/", "/fuer-fitness/", "/website-check/", "/website-check/danke/"] as const;
const englishPath = (path: string) => "/en" + path;

test.beforeEach(async ({ context }) => {
  await declineConsent(context);
  await installNetworkGate(context);
});

test("each language has its own document, canonical address and language switch", async ({ page }) => {
  for (const de of paths) {
    const en = englishPath(de);
    await page.goto(de + "?utm_source=local-test#main");
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://hoeger.dev" + de);
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", "https://hoeger.dev" + en);

    const switchToEnglish = page.getByRole("link", { name: "English", exact: true });
    await expect(switchToEnglish).toHaveAttribute("href", en + "?utm_source=local-test#main");
    await switchToEnglish.click();
    await expect(page).toHaveURL(en + "?utm_source=local-test#main");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://hoeger.dev" + en);
    await expect(page.getByRole("link", { name: "Deutsch", exact: true })).toHaveAttribute("href", de + "?utm_source=local-test#main");
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
});

test("the English homepage separates the product links from their social accounts", async ({ page }) => {
  await page.goto("/en/");
  const products = page.locator("#produkte");
  for (const [site, profile] of [
    ["trainerfinden.de", "trainerfinden"],
    ["kinevato.com", "kinevato"],
    ["gymatlas.de", "gymatlas.de"],
    ["athlevato.com", "athlevato"],
  ]) {
    await expect(products.locator(`a[href="https://${site}/en/index.html"]`)).toBeVisible();
    await expect(products.getByRole("link", { name: "Instagram @" + profile })).toHaveAttribute("href", `https://www.instagram.com/${profile}/`);
  }
  await expect(page.locator(".hero img[src*='limburg-lahn']")).toHaveCount(0);
  const about = page.locator("#ueber-mich");
  await expect(about.getByRole("img", { name: /from the Old Lahn Bridge/ })).toHaveCount(1);
  await expect(about.getByRole("link", { name: "CC BY-SA 3.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/3.0/");
});

test("the About link opens the section and keeps it visible in both languages", async ({ page }) => {
  await page.goto("/#ueber-mich");
  const heading = page.locator("#about-heading");
  const intro = page.locator("#ueber-mich");
  const portrait = intro.getByRole("img", { name: "Michael Höger", exact: true });
  await expect(portrait).toHaveAttribute("src", await page.locator(".person .headshot").getAttribute("src") ?? "");
  const size = await portrait.boundingBox();
  const heroSize = await page.locator(".person .headshot").boundingBox();
  expect(size!.width).toBeGreaterThan(heroSize!.width);
  expect(size!.width).toBeCloseTo(size!.height, 0);
  await expect(heading).toBeInViewport();
  await expect(intro).toContainText("Hallo, ich bin Michael und habe im Jahre 1974 in Koblenz das Licht der Welt erblickt.");
  await expect(intro).toContainText("mit meiner Frau Lina in Limburg an der Lahn");
  await expect(intro.getByRole("img", { name: "Lina und Michael in den Dünen" })).toBeVisible();
  await expect(intro).toContainText("Krafttraining und Cardio");
  await expect(intro).toContainText("Q und Doc");
  await expect(intro).toContainText("im Nebengewerbe");
  const english = page.getByRole("link", { name: "English", exact: true });
  await expect(english).toHaveAttribute("href", "/en/#ueber-mich");
  await english.click();
  await expect(page).toHaveURL("/en/#ueber-mich");
  await expect(heading).toBeInViewport();
  await expect(intro).toContainText("Koblenz, Germany, in 1974");
  await expect(intro).toContainText("with my wife, Lina.");
  await expect(intro.getByRole("img", { name: "Lina and Michael together in the dunes" })).toBeVisible();
  await expect(intro).toContainText("Strength training and cardio");
  await expect(intro).toContainText("Q and Doc");
  await expect(intro).toContainText("part-time business building websites and apps");
  await page.reload();
  await expect(heading).toBeInViewport();
});

test("the inline Kinevato logo opens the matching language by mouse and keyboard", async ({ page }) => {
  for (const en of [false, true]) {
    await page.goto(en ? "/en/#ueber-mich" : "/#ueber-mich");
    const sentence = page.locator("#ueber-mich .about-training p:last-child");
    const target = en ? "https://kinevato.com/en/index.html" : "https://kinevato.com/";
    const link = sentence.getByRole("link", { name: "Kinevato", exact: true });
    await expect(link).toHaveAttribute("href", target);
    await expect(link).toHaveAttribute("rel", "noreferrer");
    await expect(page.locator(`#produkte a[href="${target}"]`)).toHaveCount(1);
    const wordmark = link.getByRole("img", { name: "Kinevato", exact: true });
    await wordmark.scrollIntoViewIfNeeded();
    await expect(wordmark).toHaveAttribute("src", "/images/portfolio/kinevato-logo.webp");
    await expect(wordmark).toHaveCSS("display", "inline-block");
    await expect(sentence).not.toContainText("Kinevato");
    await expect(sentence).toContainText(en ? "to make it easier" : "auch anderen leichter machen.");
    // Keep the navigation test offline.
    await page.route(target, (route) => route.fulfill({ contentType: "text/html", body: "<title>Kinevato</title>" }));
    if (en) {
      await link.focus();
      await expect(link).toBeFocused();
      await link.press("Enter");
    } else {
      await wordmark.click();
    }
    await expect(page).toHaveURL(target);
  }
});

test("the assistant portraits follow the Star Trek story in both languages", async ({ page }) => {
  for (const en of [false, true]) {
    await page.goto(en ? "/en/#q-und-doc" : "/#q-und-doc");
    const pair = page.locator("#q-und-doc");
    await expect(pair.locator("strong")).toHaveText(en ? ["Codex aka Q", "Claude Code aka Doc"] : ["Codex alias Q", "Claude Code alias Doc"]);
    await expect(pair.locator("small")).toContainText(en ? "AI-generated" : "KI-generierte");
    await expect(pair.locator("xpath=preceding-sibling::p[1]")).toContainText(en ? "know why." : "auch, warum.");
    await expect(pair.locator("xpath=following-sibling::p[1]")).toContainText(en ? "part-time business" : "Nebengewerbe");
    await pair.scrollIntoViewIfNeeded();
    const portraits = pair.getByRole("img");
    await expect(portraits).toHaveCount(2);
    await expect(portraits.first()).toHaveCSS("object-position", "0% 50%");
    await expect(portraits.last()).toHaveCSS("object-position", "100% 50%");
  }
});

test("the walk collage follows the personal story with provenance in both languages", async ({ page }) => {
  for (const en of [false, true]) {
    await page.goto(en ? "/en/#lieblingsorte" : "/#lieblingsorte");
    const walks = page.locator("#lieblingsorte");
    await expect(walks.locator("p")).toContainText(en ? "banks of the Lahn in Balduinstein." : "Am liebsten gehe ich in Balduinstein am Ufer der Lahn entlang.");
    const photos = walks.getByRole("img");
    await expect(photos).toHaveCount(5);
    await expect(walks.getByRole("link", { name: "CC BY 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by/4.0/");
    await expect(walks.locator("figcaption strong")).toContainText(/Balduinstein.*Herthasee/);
    await expect(walks.locator("figcaption")).toContainText("Whgler");
    await walks.scrollIntoViewIfNeeded();
    await photos.evaluateAll((items) => Promise.all(items.map((img) => (img as HTMLImageElement).decode())));
  }
});

test("the family postcard links to the original scan in both languages", async ({ page }) => {
  for (const en of [false, true]) {
    await page.goto(en ? "/en/" : "/");
    const music = page.locator("#ueber-mich .about-music");
    await expect(music).toContainText("Musikverein Polch");
    await expect(music).toContainText(en ? "circa 1910" : "um 1910");
    await expect(music).toContainText(en ? "Restored and colourised with AI" : "Mit KI restauriert und koloriert");
    const photo = music.locator("figure").getByRole("img");
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveAttribute("src", "/images/portfolio/orchester-hoeger-farbe.webp");
    await expect.poll(() => photo.evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBe(996);
    const original = music.getByRole("link", { name: en ? "View original" : "Original ansehen" });
    await expect(original).toHaveAttribute("href", "/images/portfolio/orchester-hoeger.jpg");
    await expect(original).toHaveAttribute("target", "_blank");
    await expect(original).toHaveAttribute("rel", /noopener/);
  }
});

test("the gallery opens on the viewport’s visible screenshot", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Body Process vergrößern" }).click();
  const gallery = page.getByRole("dialog", { name: "Arbeitsprobe vergrößert" });
  const mobile = page.viewportSize()!.width <= 720;
  const initialView = mobile ? "Handy" : "Desktop";
  await expect(gallery.getByRole("button", { name: initialView, exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(gallery.getByRole("img", { name: mobile ? "Body Process auf dem Handy, Justin Scheu-Doms" : /Einstieg ins Coaching/ })).toBeVisible();
});

test("new pages and the legacy header leave fixed pricing out of navigation", async ({ page }) => {
  for (const route of ["/", "/en/", "/fuer-fitness/", "/en/fuer-fitness/", "/website-check/", "/en/website-check/", "/website-check/danke/", "/en/website-check/danke/"]) {
    await page.goto(route);
    await expect(page.locator('a[href="/preise/"]')).toHaveCount(0);
  }
  const response = await page.goto("/preise/");
  expect(response?.status()).toBe(200);
  await expect(page.locator('header a[href="/preise/"]')).toHaveCount(0);
});

test("legacy skip links point to the main landmark", async ({ page }) => {
  for (const path of ["/farbpsychologie/", "/404.html"]) {
    await page.goto(path);
    await expect(page.locator('a[href="#main"]').first()).toBeAttached();
    await expect(page.locator("main#main")).toHaveCount(1);
  }
});

test("the contact screenshot is view-only and closing the gallery restores focus", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Erstgespräch anfragen", exact: true }).click();
  const opener = page.getByRole("button", { name: "Gewählte Handyansicht vergrößern" });
  await opener.focus();
  await page.keyboard.press("Enter");
  const gallery = page.getByRole("dialog", { name: "Arbeitsprobe vergrößert" });
  await expect(gallery).toBeVisible();
  await expect(gallery.getByRole("img", { name: /Leeres Body-Process-Kontaktformular/ })).toBeVisible();
  await expect(gallery).toContainText("Abbildung ohne Funktion");
  await expect(gallery.locator("input, textarea, form")).toHaveCount(0);
  await gallery.getByRole("button", { name: "Desktop", exact: true }).click();
  await expect(gallery.getByRole("img", { name: /Einstieg ins Coaching/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(gallery).toBeHidden();
  await expect(opener).toBeFocused();
});

for (const [lang, route, post, video, send, close, success, prompt] of [
  ["de", "/", "Fertige Social-Media-Beiträge", "Kurze Videoclips", "Anfrage senden", "Ohne Senden schließen", "Nachricht gesendet!", "Was soll Ihr Video zeigen?"],
  ["en", "/en/", "Ready-to-publish social media posts", "Short video clips", "Send enquiry", "Close without sending", "Message sent", "What should your video show?"],
] as const) {
  test(`${lang}: service enquiries close without sending and retain their topic on backend submission`, async ({ page }) => {
    const contactRequests: unknown[] = [];
    await page.route("**/api/contact", async (route) => {
      contactRequests.push(route.request().postDataJSON());
      await route.fulfill({ json: { success: true } });
    });
    await page.goto(route + "#leistungen");
    await page.getByRole("button", { name: post, exact: true }).click();
    let dialog = page.getByRole("dialog", { name: post });
    await expect(dialog).toBeVisible();
    await dialog.locator("textarea").fill("Unsaved text");
    await dialog.getByRole("button", { name: close }).click();
    await expect(dialog).toBeHidden();
    expect(contactRequests).toEqual([]);

    await page.getByRole("button", { name: video, exact: true }).click();
    dialog = page.getByRole("dialog", { name: video });
    await expect(dialog.locator("textarea")).toHaveValue("");
    await expect(dialog.locator("textarea")).toHaveAccessibleName(new RegExp(prompt.replace("?", "\\?")));
    await dialog.locator("textarea").fill("A twenty-second event video");
    await dialog.locator('input[name="name"]').fill("Local Test");
    await dialog.locator('input[name="email"]').fill("test@example.com");
    await dialog.locator('input[name="website"]').fill("example.com");
    await dialog.getByRole("button", { name: send }).click();
    expect(contactRequests).toEqual([]);
    await dialog.locator("#privacy-contact").check();
    await dialog.getByRole("button", { name: send }).click();
    await expect(dialog.getByRole("status")).toContainText(success);
    expect(contactRequests).toEqual([{
      name: "Local Test",
      email: "test@example.com",
      subject: video,
      message: "A twenty-second event video\n\nWebsite: example.com",
      _gotcha: "",
    }]);
  });
}

test("English check shows success only after a real-path mocked acknowledgement", async ({ page }) => {
  const request = await installApiMocks(page);
  await page.goto("/en/website-check/");
  const form = page.getByRole("form", { name: "Your website" });
  await expect(form.locator('input[name="url"]')).toHaveValue("");
  await expect(form.locator('input[name="email"]')).toHaveValue("");
  await form.getByLabel("Website address").fill("example.com");
  await form.getByLabel("Email for the report").fill("test@example.com");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Request a free website check" }).click();
  await expect(page).toHaveURL("/en/website-check/danke/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your report is being prepared.");
  await page.getByRole("link", { name: "Deutsch", exact: true }).click();
  await expect(page).toHaveURL("/website-check/danke/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ihr Report wird erstellt!");
  expect(request.check.map((entry) => entry.body)).toEqual([
    { url: "https://example.com", email: "test@example.com", name: "", tier: "b", honeypot: "" },
  ]);
  expect(request.impulse).toEqual([]);
});

test("the English home and enquiry dialog pass automated accessibility checks", async ({ page }) => {
  await page.goto("/en/");
  const audit = async () => {
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
  };
  await audit();
  await page.getByRole("button", { name: "Open the enquiry form" }).click();
  await audit();
});

test.describe("JavaScript disabled", () => {
  test.use({ javaScriptEnabled: false });

  test("the check cannot submit and a direct email link is available", async ({ page }) => {
    await page.goto("/en/website-check/");
    const form = page.getByRole("form", { name: "Your website" });
    await expect(form.locator('input[name="email"]')).toBeDisabled();
    await expect(form.getByRole("button", { name: "Request a free website check" })).toBeDisabled();
    await expect(form.getByRole("link", { name: "michael@hoeger.dev" })).toHaveAttribute("href", "mailto:michael@hoeger.dev");
  });
});

test("About link in navigation, website check and trainer page under services", async ({ page }) => {
  for (const prefix of ["/", "/en/"]) {
    await page.goto(prefix + "website-check/");
    const menu = page.locator("button[aria-controls='portfolio-nav']");
    const open = async () => { if (await menu.isVisible()) await menu.click() };
    await open();
    const nav = page.locator("#portfolio-nav");
    await expect(nav.locator('a[href*="website-check"], a[href*="fuer-fitness"]')).toHaveCount(0);
    await nav.getByRole("link", { name: prefix === "/" ? "Über mich" : "About me" }).click();
    await expect(page).toHaveURL(prefix + "#ueber-mich");
    await expect(page.locator("#about-heading")).toBeInViewport();
    await open();
    await expect(nav.locator('a[href*="fuer-fitness"]')).toHaveCount(0);
    await nav.locator('a[href="#leistungen"]').click();
    await expect(page.locator(`#leistungen a[href="${prefix}fuer-fitness/"]`)).toBeVisible();
    await page.locator('#leistungen a[href="#website-check"]').click();
    await expect(page.locator("#website-check")).toBeInViewport();
  }
});

test("paired previews show both current devices and link to the right demo", async ({ page }) => {
  for (const en of [false, true]) {
    await page.goto(en ? "/en/" : "/");
    for (const [demo, asset] of [["hantel", "hantel"], ["cafe", "cafe-morgenlicht"]]) {
      const link = page.locator(`#projekte a[href^="/demo/${demo}/"]`);
      await expect(link).toHaveAttribute("href", `/demo/${demo}/${en && demo === "hantel" ? "?lang=en" : ""}`);
      await expect(link).toHaveAccessibleName(`${en ? "Open demo" : "Demo öffnen"} ${demo === "hantel" ? "HEBELWERK – Personal Trainer" : "Café Morgenlicht"} (${en ? "Laptop and mobile" : "Laptop und Handy"})`);
      await expect(link).toHaveAttribute("target", "_blank");
      await link.scrollIntoViewIfNeeded();
      const screens = link.locator("img");
      await expect(screens).toHaveCount(2);
      for (const [i, view] of ["desktop", "mobile"].entries()) {
        const image = screens.nth(i);
        await expect(image).toBeVisible();
        await expect(image).toHaveAttribute("src", new RegExp(`/${asset}-${view}[.][^/]+[.]webp$`));
        await image.evaluate((img: HTMLImageElement) => img.decode());
      }
      const [laptop, phone] = await screens.evaluateAll((images) => images.map((img) => {
        const { left, right, width, height } = img.getBoundingClientRect();
        return { left, right, width, height };
      }));
      expect(laptop.right).toBeLessThan(phone.left);
      expect(laptop.width / laptop.height).toBeCloseTo(1.6, 1);
      expect(phone.width / phone.height).toBeCloseTo(390 / 844, 1);
      expect(phone.right).toBeLessThanOrEqual(page.viewportSize()!.width);
    }
  }
});
