export const categories = [
  "مراقبت پوست",
  "مراقبت مو",
  "بهداشت بدن",
  "دهان و دندان",
  "مراقبت روزانه",
];
export const brands = ["ویرا", "نولیا", "سولا", "اورین"];
const names =
  "ژل شستشوی صورت|سرم صورت|کرم مرطوب‌کننده|تونر گل رز|کرم ضد آفتاب|شامپو روزانه|نرم‌کننده مو|ماسک مو|روغن مو|اسپری مو|ژل دوش|کرم دست|لوسیون بدن|صابون|رول دئودورانت|خمیر دندان|دهان‌شویه|مسواک|نخ دندان|خمیر دندان نعنا|بالم لب|مایع دستشویی|پد پنبه‌ای|اسپری گلاب|نمک حمام".split(
    "|",
  );
const sizes = [
  200, 30, 50, 200, 50, 400, 400, 300, 100, 200, 500, 75, 400, 100, 50, 100,
  500, 1, 1, 100, 4, 500, 120, 100, 600,
];
export const num = (n: number) => n.toLocaleString("fa-IR");
export const money = (n: number) => num(n) + " تومان";
export const products =
  "cleanser serum moisturizer rose-toner sunscreen shampoo conditioner hair-mask hair-oil hair-spray shower-gel hand-cream body-lotion soap deodorant toothpaste mouthwash toothbrush floss mint-toothpaste lip-balm hand-wash cotton-pads rose-mist bath-salt"
    .split(" ")
    .map((slug, i) => {
      const cat = Math.floor(i / 5),
        b = (cat % 4) + (cat === 4 ? 1 : 0),
        brand = brands[b],
        unit = [13, 14, 15, 19, 20, 24].includes(i)
          ? " گرم"
          : [17, 18, 22].includes(i)
            ? " عدد"
            : " میلی‌لیتر";
      const price =
        [
          389, 645, 480, 275, 525, 320, 290, 430, 515, 310, 250, 149, 378, 98,
          195, 145, 220, 110, 85, 160, 132, 180, 120, 250, 395,
        ][i] * 1000;
      return {
        slug,
        i,
        cat,
        brand,
        en: ["Veyra", "Nolia", "Sola", "Orin"][b],
        name: names[i] + " " + brand,
        img: "/images/" + i + ".webp",
        variants: [1, 2].map((n) => ({
          key: slug + n,
          label: num(sizes[i]) + unit + (n === 2 ? " • بسته دو عددی" : ""),
          price: price * n,
          stock: i === 18 || i === 24 ? 0 : 12 / n,
        })),
      };
    });
export type Product = (typeof products)[number];
export const items = products.flatMap((p) =>
  p.variants.map((v) => ({ ...v, name: p.name, img: p.img, slug: p.slug })),
);
export const item = (key: string) => items.find((v) => v.key === key)!;
export const identities = ["نیلوفر", "آرمان", "بهار"];
export const addresses = [
  "تهران، خیابان نمونه، پلاک ۱",
  "تهران، میدان نمونه، پلاک ۲",
];
export const pickup = "تحویل حضوری از نارون";
