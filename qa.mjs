import { chromium, expect } from "@playwright/test";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
mkdirSync("review", { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
await Promise.all(
  [390, 1440].map(async (width) => {
    const mobile = width === 390,
      p = await b.newPage({
        viewport: { width, height: mobile ? 844 : 900 },
        reducedMotion: mobile ? "reduce" : "no-preference",
      });
    p.setDefaultTimeout(4500);
    p.on("pageerror", console.error);
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text());
    });
    const go = (x) => p.goto("http://localhost:5173" + x),
      wait = (n) => p.waitForTimeout(n),
      click = (x) => p.getByText(x, { exact: true }).first().click(),
      label = (x) => p.getByLabel(x, { exact: true }).first();
    let shots = [];
    async function shot(name) {
      await wait(400);
      await p.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 650) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        scrollTo(0, 0);
      });
      await wait(540);
      if (
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth > innerWidth ||
            [...document.images].some((i) => !i.naturalWidth),
        )
      )
        console.log("overflow/image", width, name);
      let buf = await p.screenshot({
        path: "review/" + width + name + ".png",
        fullPage: true,
      });
      shots.push(
        await sharp(buf)
          .resize({ width: mobile ? 160 : 325, height: 460, fit: "inside" })
          .png()
          .toBuffer(),
      );
      console.log(width, name);
    }
    await go("/");
    await p.evaluate(() => localStorage.setItem("narvan.v1", "{"));
    await p.reload();
    await expect(p.locator(".hero")).toBeVisible();
    await shot("home");
    await p.keyboard.press("Tab");
    if (mobile) {
      await label("فهرست").click();
      await shot("menu");
      await p.keyboard.press("Escape");
      await wait(350);
      await label("فهرست").click();
      await click("همه محصولات");
      await wait(400);
    }
    await label("جستجوی محصول").fill("serum");
    await p.keyboard.press("Enter");
    await expect(p.locator("main .group")).toHaveCount(1);
    if (!mobile) await click("حذف فیلترها");
    await go("/products");
    await shot("catalog");
    if (mobile) {
      await label("فیلترها").click();
      await shot("filter");
    }
    const scope = mobile ? p.locator("dialog") : p.locator("main");
    await scope.locator("select").first().selectOption("0");
    await scope.locator("select").nth(2).selectOption("500000");
    await scope.locator("input").check();
    if (mobile) await scope.locator(".btn").click();
    await expect(p.locator("main .group")).toHaveCount(3);
    await p.locator("main .group").first().click();
    await shot("detail");
    await label("علاقه‌مندی").click();
    await label("بسته‌بندی").selectOption("1");
    await label("افزایش").click();
    await click("افزودن به سبد خرید");
    await label("سبد خرید").click();
    await p.reload();
    await label("کاهش").click();
    await expect(p.locator("main")).toContainText("۷۷۸٬۰۰۰");
    await shot("cart");
    await click("ادامه خرید و تسویه");
    await shot("login");
    await click("دریافت کد ورود");
    await p.locator("main input").fill("12345");
    await click("تأیید و ورود");
    await p.getByRole("radio", { name: "تحویل حضوری" }).check();
    await shot("checkout");
    await p.locator("main button.btn").evaluate((e) => {
      e.click();
      e.click();
    });
    await shot("success");
    await p.reload();
    await click("همه سفارش‌ها");
    await shot("orders");
    await p.locator('main a[href*="orders/"]').click();
    await shot("order");
    await click("حساب من");
    await shot("profile");
    await click("خروج");
    await expect(p.locator("main form")).toBeVisible();
    let s = await p.evaluate(() => JSON.parse(localStorage["narvan.v1"]));
    expect([
      s.auth,
      s.orders.length,
      s.stock.cleanser2,
      s.orders[0].rows[0].price,
      Object.keys(s.cart).length,
    ]).toEqual([false, 1, 5, 778000, 0]);
    for (let path of [
      "favorites",
      "contact",
      "about",
      "404",
      "cart",
      "products/floss",
    ]) {
      await go("/" + path);
      await shot(path === "cart" ? "empty" : path.replace("/", ""));
    }
    await expect(p.locator("main button.btn")).toBeDisabled();
    const w = mobile ? 165 : 330;
    await sharp({
      create: {
        width: w * 4,
        height: Math.ceil(shots.length / 4) * 465,
        channels: 3,
        background: "#ccc",
      },
    })
      .composite(
        shots.map((input, i) => ({
          input,
          left: (i % 4) * w,
          top: Math.floor(i / 4) * 465,
        })),
      )
      .jpeg()
      .toFile("review/sheet" + width + ".jpg");
  }),
);
await b.close();
