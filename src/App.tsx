import { useState, useRef } from "react";
import {
  Link,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import {
  MotionConfig,
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ShoppingBag,
  Menu,
  Search,
  Heart,
  UserRound,
  LayoutGrid,
  Phone,
  ArrowLeft,
  Leaf,
} from "lucide-react";
import { Store, useShop } from "./store";
import { restore, storageKey, type State } from "./model";
import { categories, num, products } from "./data";
import { Drawer, Grid, Reveal } from "./ui";
const catalog = "/products";
function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-[#104d40]">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="currentColor">
        <path d="M20 42C5 40 1 32 2 17Q21 19 20 42M24 42Q22 19 42 17Q43 39 24 42M22 26Q8 14 22 1Q36 14 22 26" />
      </svg>
      <span className="grid text-xs">
        داروخانه<b className="text-3xl font-black">نارون</b>
      </span>
    </Link>
  );
}
function Header() {
  const { s } = useShop(),
    go = useNavigate(),
    [params] = useSearchParams();
  const links = (
    <>
      <Link className="flex gap-2 font-bold" to={catalog}>
        <LayoutGrid />
        همه محصولات
      </Link>
      {categories.map((c, i) => (
        <Link key={c} to={catalog + "?cat=" + i}>
          {c}
        </Link>
      ))}
      <Link className="md:mr-auto flex gap-2" to="/contact">
        <Phone />
        تماس با ما
      </Link>
    </>
  );
  const count = Object.values(s.cart).reduce((a, b) => a + b, 0);
  return (
    <header className="border-b">
      <div className="wrap flex items-center flex-wrap gap-3 md:gap-6 py-4">
        <div className="md:hidden">
          <Drawer title="فهرست" icon={<Menu />}>
            {links}
          </Drawer>
        </div>
        <Logo />
        <form
          key={params.get("q")}
          role="search"
          className="flex items-center bg-[#f5f6f4] rounded-xl grow max-md:w-full max-md:order-last md:max-w-xl md:mr-5"
          onSubmit={(e) => {
            e.preventDefault();
            go(
              "/products?q=" +
                encodeURIComponent(
                  String(new FormData(e.currentTarget).get("q")).trim(),
                ),
            );
          }}
        >
          <button aria-label="جستجو">
            <Search />
          </button>
          <input
            className="grow h-12"
            type="search"
            name="q"
            defaultValue={params.get("q") || ""}
            aria-label="جستجوی محصول"
            placeholder="جستجو در محصولات و برندها..."
          />
        </form>
        <div className="mr-auto flex items-center gap-1">
          <Link
            className="icon md:border md:px-4 md:rounded-xl"
            to="/account"
            aria-label="حساب کاربری"
          >
            <UserRound />
            <span className="hidden lg:block max-w-28 truncate">
              {s.auth ? s.name : "ورود | ثبت نام"}
            </span>
          </Link>
          <Link className="icon" to="/favorites" aria-label="علاقه‌مندی‌ها">
            <Heart />
          </Link>
          <Link className="icon relative" to="/cart" aria-label="سبد خرید">
            <ShoppingBag />
            <motion.span
              key={count}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              className="absolute top-0 right-0 bg-[#104d40] text-white rounded-full text-xs w-5 leading-5 text-center"
            >
              {num(count)}
            </motion.span>
          </Link>
        </div>
      </div>
      <nav className="wrap hidden md:flex gap-5 lg:gap-9 pb-4">{links}</nav>
    </header>
  );
}
export function Home() {
  return (
    <>
      <Reveal className="hero">
        <img
          src="/images/hero.webp"
          alt="مجموعه مراقبت پوست ویرا"
          width="1942"
          height="809"
        />
        <div className="copy">
          <Reveal delay={0.06}>
            <span className="inline-flex gap-2 items-center">
              <Leaf />
              کالکشن مراقبت پوست ویرا
            </span>
          </Reveal>
          <Reveal delay={0.12}>
            <h1>طراوتی از دل طبیعت</h1>
            <p>از شوینده تا سرم و کرم؛ روتین روزانه‌ات را بساز.</p>
          </Reveal>
          <Reveal delay={0.18}>
            <Link className="btn mt-6" to="/products?cat=0">
              مشاهده مجموعه <ArrowLeft />
            </Link>
          </Reveal>
        </div>
      </Reveal>
      <section>
        <div className="row mb-5">
          <h2>دسته‌بندی محصولات</h2>
          <Link to={catalog}>مشاهده همه ←</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 lg:gap-5">
          {categories.map((c, i) => (
            <Reveal key={c} delay={i * 0.05} className="last:max-md:col-span-2">
              <Link
                className="category"
                style={{
                  background: [
                    "#e4f0e2",
                    "#f4e9ec",
                    "#f9efdb",
                    "#e4f3f5",
                    "#fbe9df",
                  ][i],
                }}
                to={"/products?cat=" + i}
              >
                <img
                  src={products[[1, 5, 10, 16, 20][i]].img}
                  alt=""
                  width="90"
                  height="90"
                />
                {c}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      {["منتخب نارون", "محبوب‌ترین‌ها"].map((t, i) => (
        <section key={t}>
          <h2 className="mb-6">{t}</h2>
          <Grid
            list={(i ? [2, 8, 11, 15] : [0, 7, 4, 23]).map((j) => products[j])}
          />
          {!i && (
            <Link
              className="row mt-12 bg-[#f7ece6] rounded-2xl px-6 md:px-14 py-5"
              to="/products?cat=1"
            >
              <div>
                <h2>مراقبت مو با نولیا</h2>
                <p className="mt-3">شامپو، ماسک و روغن مو ←</p>
              </div>
              <img
                className="mix-blend-multiply"
                src="/images/7.webp"
                width="150"
                height="150"
                alt="ماسک مو"
                loading="lazy"
              />
            </Link>
          )}
        </section>
      ))}
    </>
  );
}
export default function App() {
  const [s, update] = useState(restore),
    [msg, show] = useState(""),
    timer = useRef(0),
    { pathname } = useLocation(),
    reduce = useReducedMotion();
  function notify(m: string) {
    show(m);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(""), 2200);
  }
  function save(patch: Partial<State>, message?: string) {
    const next = { ...s, ...patch };
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      update(next);
      if (message) notify(message);
      return true;
    } catch {
      notify("ذخیره‌سازی مرورگر در دسترس نیست");
      return false;
    }
  }
  return (
    <Store.Provider value={{ s, save, notify }}>
      <MotionConfig reducedMotion="user">
        <Header />
        <motion.main
          className="wrap py-6"
          key={pathname}
          initial={reduce ? false : { opacity: 0.4, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32 }}
        >
          <Outlet />
        </motion.main>
        <footer className="bg-[#edf4ed] mt-8 md:mt-12 py-6 md:py-10">
          <div className="wrap flex gap-4 md:gap-6 flex-wrap items-center">
            <Logo />
            <Link to="/about">درباره ما</Link>
            <Link to="/contact">تماس با ما</Link>
            <Link to="/account/orders">سفارش‌ها</Link>

            <a
              className="md:mr-auto"
              href="https://github.com/ParsaDokhtMohammadi"
            >
              <bdi lang="en">Developed by Parsa Dokht Mohammadi</bdi>
            </a>
          </div>
          <p className="wrap mt-5 border-t pt-4 text-xs">
            این وب‌سایت صرفاً نمونه نمایشی است و فروش واقعی ندارد.
          </p>
        </footer>
        <AnimatePresence>
          {msg && (
            <motion.div
              role="status"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              exit={{ opacity: 0 }}
              className="fixed bottom-6 inset-x-0 mx-auto w-fit btn pointer-events-none"
            >
              {msg}
            </motion.div>
          )}
        </AnimatePresence>
        <ScrollRestoration />
      </MotionConfig>
    </Store.Provider>
  );
}
