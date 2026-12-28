import { expect, test } from "@playwright/test";
import { declineConsent, installNetworkGate } from "./helpers/network-gate";

test("the header logo respects reduced motion and can be stopped in both languages", async ({ page, context }) => {
  await declineConsent(context);
  await installNetworkGate(context);
  for (const [path, home, stop] of [
    ["/", "/", "Logoanimation anhalten"],
    ["/en/", "/en/", "Stop logo animation"],
    ["/preise/", "/", "Logoanimation anhalten"],
  ]) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(path);
    const brand = page.locator("header .brand");
    const logo = brand.locator("img");
    const toggle = brand.getByRole("button");
    await expect(brand.getByRole("link")).toHaveAttribute("href", home);
    await expect(logo).toHaveJSProperty("naturalWidth", 320);
    await expect(logo).toHaveAttribute("src", "/images/hoeger-sechseck.gif");
    await expect(toggle).toHaveAccessibleName(stop);
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(logo).toHaveAttribute("src", "/images/hoeger-sechseck.png");
    await toggle.click();
    await expect(logo).toHaveAttribute("src", "/images/hoeger-sechseck.gif");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(toggle).toBeHidden();
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain("hoeger-sechseck.png");
  }
});
