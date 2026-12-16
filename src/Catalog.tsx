import { Link, useParams, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { brands, categories, money, num, products } from "./data";
import { useShop } from "./store";
import { Grid, Drawer, Empty, Quantity, HeartButton } from "./ui";
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\s‌-]/g, "");
export function Catalog({ favorites = false }: { favorites?: boolean }) {
  const { s } = useShop(),
    [params, change] = useSearchParams();
  const get = (k: string) => params.get(k) || "";
  function edit(k: string, v: string) {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    change(next, { preventScrollReset: true });
  }
  function displayed(p: (typeof products)[number]) {
    return p.variants.find((v) => s.stock[v.key]) || p.variants[0];
  }
  const list = products.filter(
    (p) =>
      (!favorites || s.favorites.includes(p.i)) &&
      (!get("cat") || String(p.cat) === get("cat")) &&
      (!get("brand") || p.brand === get("brand")) &&
      normalize(p.name + p.en + p.slug).includes(normalize(get("q"))) &&
      (!get("stock") || s.stock[displayed(p).key]) &&
      displayed(p).price <= Number(get("price") || Infinity),
  );
  if (get("sort"))
    list.sort(
      (a, b) =>
        (displayed(a).price - displayed(b).price) *
        (get("sort") === "low" ? 1 : -1),
    );
  if (favorites)
    return list.length ? (
      <>
        <h1>علاقه‌مندی‌ها</h1>
        <Grid list={list} />
      </>
    ) : (
      <Empty title="هنوز محصولی ذخیره نکرده‌اید" />
    );
  const filters = (
    <>
      <select
        aria-label="دسته"
        value={get("cat")}
        onChange={(e) => edit("cat", e.target.value)}
      >
        <option value="">همه دسته‌ها</option>
        {categories.map((c, i) => (
          <option value={i} key={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        aria-label="برند"
        value={get("brand")}
        onChange={(e) => edit("brand", e.target.value)}
      >
        <option value="">همه برندها</option>
        {brands.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <select
        aria-label="قیمت"
        value={get("price")}
        onChange={(e) => edit("price", e.target.value)}
      >
        <option value="">هر قیمت</option>
        {[150000, 300000, 500000].map((n) => (
          <option value={n} key={n}>
            تا {money(n)}
          </option>
        ))}
      </select>
      <label className="flex items-center gap-2 whitespace-nowrap">
        <input
          type="checkbox"
          checked={!!get("stock")}
          onChange={(e) => edit("stock", e.target.checked ? "1" : "")}
        />
        فقط موجود
      </label>
    </>
  );
  return (
    <>
      <h1 className="break-words">
        {get("q")
          ? "جستجو برای «" + get("q") + "»"
          : categories[Number(params.get("cat") ?? -1)] || "همه محصولات"}{" "}
        <small>({num(list.length)})</small>
      </h1>
      <div className="flex gap-4 mb-8 items-center justify-between">
        <div className="hidden lg:grid lg:grid-cols-[repeat(3,minmax(0,1fr))_auto_auto] gap-4 grow">
          {filters}
          <button className="soft whitespace-nowrap" onClick={() => change({})}>
            حذف فیلترها
          </button>
        </div>
        <div className="lg:hidden">
          <Drawer
            title="فیلترها"
            icon={
              <>
                <SlidersHorizontal />
                فیلترها
              </>
            }
          >
            {filters}
            <div className="grid gap-3 border-t pt-5">
              <button className="btn">نمایش {num(list.length)} محصول</button>
              <button className="soft" onClick={() => change({})}>
                حذف فیلترها
              </button>
            </div>
          </Drawer>
        </div>
        <select
          className="max-w-40"
          aria-label="ترتیب"
          value={get("sort")}
          onChange={(e) => edit("sort", e.target.value)}
        >
          <option value="">پیشنهاد نارون</option>
          <option value="low">ارزان‌ترین</option>
          <option value="high">گران‌ترین</option>
        </select>
      </div>
      {list.length ? <Grid list={list} /> : <Empty title="محصولی پیدا نشد" />}
    </>
  );
}
export function Detail() {
  const { slug } = useParams(),
    p = products.find((x) => x.slug === slug),
    { s, set } = useShop();
  const [index, pick] = useState(
      p?.variants[0] && s.stock[p.variants[0].key] ? 0 : 1,
    ),
    [q, count] = useState(1),
    [zoom, focus] = useState(false);
  if (!p) return <Empty title="محصول پیدا نشد" />;
  const v = p.variants[index],
    inCart = s.cart[v.key] || 0,
    max = s.stock[v.key] - inCart;
  return (
    <>
      <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div>
          <div className="bg-[#f7f7f4] rounded-2xl overflow-hidden grid place-items-center h-72 md:h-96">
            <img
              alt={p.name}
              src={p.img}
              width="270"
              height="270"
              className={
                "mix-blend-multiply transition-transform " +
                (zoom ? "scale-[2]" : "")
              }
            />
          </div>
          <div className="flex gap-3 justify-center mt-3">
            {["نمای کامل", "جزئیات بسته‌بندی"].map((l, i) => (
              <button
                key={l}
                className={zoom === !!i ? "soft" : ""}
                onClick={() => focus(!!i)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-5">
          <div className="row">
            <Link to={"/products?cat=" + p.cat}>{categories[p.cat]}</Link>
            <HeartButton i={p.i} />
          </div>
          <h1>{p.name}</h1>
          <p>
            {p.name} از مجموعه {categories[p.cat]} برند <bdi>{p.en}</bdi>، در
            بسته‌بندی تکی و دوتایی عرضه می‌شود.
          </p>
          <select
            aria-label="بسته‌بندی"
            value={index}
            onChange={(e) => {
              pick(+e.target.value);
              count(1);
            }}
          >
            {p.variants.map((v, i) => (
              <option value={i} key={v.key}>
                {v.label}
              </option>
            ))}
          </select>
          <div className="row">
            <b className="text-xl">{money(v.price)}</b>
            {s.stock[v.key] ? num(s.stock[v.key]) + " بسته موجود" : "ناموجود"}
          </div>
          <div className="flex flex-wrap gap-3">
            <Quantity q={q} max={max} set={count} />
            <button
              className="btn grow"
              disabled={q > max}
              onClick={() => {
                set(v.key, inCart + q);
                count(1);
              }}
            >
              افزودن به سبد خرید
            </button>
          </div>
          {!!inCart && <Link to="/cart">{num(inCart)} بسته در سبد خرید ←</Link>}
        </div>
      </div>
      <section>
        <h2 className="mb-6">محصولات مرتبط</h2>
        <Grid list={products.filter((x) => x.cat === p.cat && x !== p)} />
      </section>
    </>
  );
}
