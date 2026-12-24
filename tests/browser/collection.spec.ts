import { expect, test } from "@playwright/test";
import english from "../../src/i18n/strings_en.json" with { type: "json" };

test("all four galleries support keyboard exploration, evidence and reset", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1024, height: 680 });
  await page.goto("/?ea");
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  const press = async (name: string) => button(name).press("Enter");
  const slider = page.getByRole("slider");
  for (const [key, title] of Object.entries(english.screens)) {
    await press(`${title} Screen`);
    await press("All experiments");
    const first = english.experiments[key as keyof typeof english.screens];
    await press(first.title);
    const labels = new Set<string>();
    for (let i = 0; i < 10; i++) {
      await expect(slider).toHaveCount(1);
      await slider.press("End");
      await slider.press("Home");
      await press("Reveal");
      await expect(button("Hide evidence")).toHaveCount(1);
      await press("Explain");
      await expect(button("Close explanation")).toHaveCount(1);
      const heading = await page.getByRole("article").ariaSnapshot();
      labels.add(heading);
      await press("Next");
    }
    expect(labels.size).toBe(10);
    await press("Reset All");
    await expect(page.getByRole("slider", { name: first.setting })).toHaveCount(1);
    await expect(button("Reveal")).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test("checker shadow gives matching sample codes in the rendered board", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 680 });
  await page.goto("/");
  const press = async (name: string) => page.getByRole("button", { name, exact: true }).press("Enter");
  await press("Light and Color Screen");
  await press("All experiments");
  await press("Checker shadow");
  await expect(page.getByRole("slider", { name: "Light tiles" })).toHaveCount(1);
  // Decode the displayed pixels independently of the model. Avoid both letter glyphs.
  const png = await page.screenshot();
  const samples = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const c = canvas.getContext("2d");
    if (!c) {
      throw new Error("Canvas unavailable");
    }
    c.drawImage(image, 0, 0);
    return [
      [237, 346],
      [402, 321],
    ].map(([x = 0, y = 0]) => Array.from(c.getImageData(x, y, 1, 1).data));
  }, png.toString("base64"));
  expect(samples).toEqual([
    [110, 110, 110, 255],
    [110, 110, 110, 255],
  ]);
});

test("short trials can be stopped and skipped without starting playback", async ({ page }) => {
  await page.goto("/?ea");
  const button = (name: string | RegExp) => page.getByRole("button", { name, exact: typeof name === "string" });
  const press = async (name: string | RegExp) => button(name).press("Enter");
  await press("Preferences");
  await page.getByRole("tab", { name: "Overview" }).press("ArrowRight");
  await page.getByRole("checkbox", { name: english.preferences.shortTrials }).press("Space");
  await press("Close");
  await press("Motion and Adaptation Screen");
  await press("All experiments");
  await press("Waterfall");
  await press("Start · 5 s");
  await press(/^Stop/);
  await expect(button("Preview")).toHaveCount(1);
  await press("Preview");
  await press("Test only");
  await expect(button("Start · 5 s")).toHaveCount(1);
  await press("Start · 5 s");
  await press("Next");
  await press("Previous");
  await expect(button("Start · 5 s")).toHaveCount(1);
});
