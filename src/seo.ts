import { categories, products } from "./data.ts";

const brand = "داروخانه نارون";
const description =
  "محصولات مراقبت از پوست، مو، بدن و بهداشت روزانه را در نارون پیدا و مقایسه کنید.";
const publicPages: Record<string, [string, string]> = {
  "/": [brand, description],
  "/products": [
    "همه محصولات",
    "محصولات مراقبت و بهداشت نارون را بر اساس دسته، برند، قیمت و موجودی مرور کنید.",
  ],
  "/about": [
    "درباره نارون",
    "با فروشگاه نارون و مجموعه محصولات مراقبت و بهداشت روزانه آشنا شوید.",
  ],
  "/contact": [
    "تماس با ما",
    "برای پرسش درباره نارون یا ارائه بازخورد با توسعه‌دهنده فروشگاه در ارتباط باشید.",
  ],
};
const privatePages: Record<string, [string, string]> = {
  "/favorites": ["علاقه‌مندی‌ها", "محصولات ذخیره‌شده را در نارون مرور کنید."],
  "/cart": ["سبد خرید", "محصولات، تعداد و جمع سبد خرید نارون را بررسی کنید."],
  "/login": ["ورود به حساب کاربری", "به حساب کاربری نارون وارد شوید."],
  "/checkout": ["تکمیل سفارش", "روش دریافت و پرداخت سفارش را انتخاب کنید."],
  "/account": ["حساب من", "پروفایل و نشانی ارسال خود را در نارون مدیریت کنید."],
  "/account/orders": [
    "سفارش‌های من",
    "سوابق سفارش‌ها را در حساب کاربری نارون ببینید.",
  ],
  "/account/transactions": [
    "تراکنش‌ها",
    "سوابق تراکنش‌ها را در حساب کاربری نارون ببینید.",
  ],
};
export const sitemapPages = [
  ...Object.keys(publicPages),
  ...products.map((p) => "/products/" + p.slug),
];
export const staticPages = [...sitemapPages, ...Object.keys(privatePages)];

export function getSeo(pathname: string, origin?: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const product = products.find((p) => path === "/products/" + p.slug);
  const isPublic = Boolean(product || publicPages[path]);
  const order = /^\/account\/orders\/[^/]+$/.test(path);
  const confirmation = /^\/order-success\/[^/]+$/.test(path);
  const [name, summary] = product
    ? [
        product.name,
        `${product.name}، ${product.variants[0].label} از دسته ${categories[product.cat]}. مشخصات و بسته‌بندی‌ها را در نارون ببینید.`,
      ]
    : (publicPages[path] ??
      privatePages[path] ??
      (order
        ? ["جزئیات سفارش", "جزئیات سفارش را در حساب کاربری نارون ببینید."]
        : confirmation
          ? ["تأیید سفارش", "خلاصه سفارش ثبت‌شده در نارون را ببینید."]
          : ["صفحه پیدا نشد", description]));
  const title = path === "/" ? name : name + " | " + brand;
  const imagePath = product
    ? `/social/product-${product.i}.jpg`
    : "/social/narvan.jpg";
  const image = origin ? new URL(imagePath, origin).href : imagePath;
  const imageAlt = product?.name ?? "محصولات مراقبت از پوست در فروشگاه نارون";
  const publicUrl = origin && isPublic ? new URL(path, origin).href : undefined;
  const tags = [
    { name: "description", content: summary },
    { name: "robots", content: isPublic ? "index, follow" : "noindex, follow" },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "fa_IR" },
    { property: "og:site_name", content: brand },
    { property: "og:title", content: title },
    { property: "og:description", content: summary },
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: product ? "540" : "1200" },
    { property: "og:image:height", content: product ? "540" : "630" },
    { property: "og:image:alt", content: imageAlt },
    {
      name: "twitter:card",
      content: product ? "summary" : "summary_large_image",
    },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: summary },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: imageAlt },
  ];
  if (publicUrl) tags.push({ property: "og:url", content: publicUrl });
  else if (origin)
    tags.push({
      property: "og:url",
      content: new URL(
        order
          ? "/account/orders"
          : confirmation
            ? "/checkout"
            : privatePages[path]
              ? path
              : "/",
        origin,
      ).href,
    });
  return { title, tags, canonical: publicUrl };
}
