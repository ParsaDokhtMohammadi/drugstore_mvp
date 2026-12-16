import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Link } from "react-router-dom";
import "@fontsource-variable/estedad";
import "./index.css";
import App, { Home } from "./App";
import { Catalog, Detail } from "./Catalog";
import {
  Guard,
  Login,
  Cart,
  Account,
  Profile,
  Orders,
  Transactions,
  Order,
} from "./Shopping";
import { Empty } from "./ui";
import { products } from "./data";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Catalog /> },
      { path: "products/:slug", element: <Detail /> },
      { path: "favorites", element: <Catalog favorites /> },
      { path: "login", element: <Login /> },
      { path: "cart", element: <Cart /> },
      {
        element: <Guard />,
        children: [
          { path: "checkout", element: <Cart checkout /> },
          { path: "order-success/:id", element: <Order success /> },
          {
            path: "account",
            element: <Account />,
            children: [
              { index: true, element: <Profile /> },
              { path: "orders", element: <Orders /> },
              { path: "transactions", element: <Transactions /> },
              { path: "orders/:id", element: <Order /> },
            ],
          },
        ],
      },
      {
        path: "about",
        element: (
          <div className="panel max-w-3xl mx-auto">
            <h1>درباره نارون</h1>
            <p>
              در نارون می‌توانید محصولات مراقبت از پوست، مو و بهداشت روزانه را
              بر اساس برند، قیمت و بسته‌بندی مقایسه کنید. محصولات مورد علاقه‌تان
              را ذخیره کنید یا سبد خریدتان را بسازید.
            </p>
            <Link className="btn mt-6" to="/products">
              دیدن محصولات
            </Link>
          </div>
        ),
      },
      {
        path: "contact",
        element: (
          <div className="panel max-w-3xl mx-auto">
            <h1>تماس با ما</h1>
            <p>
              برای پرسش درباره نارون یا ارائه بازخورد، با توسعه‌دهنده فروشگاه در
              گیت‌هاب در ارتباط باشید.
            </p>
            <a
              className="btn mt-6"
              href="https://github.com/ParsaDokhtMohammadi"
            >
              پروفایل توسعه‌دهنده در گیت‌هاب
            </a>
          </div>
        ),
      },
      { path: "*", element: <Empty title="صفحه پیدا نشد" /> },
    ],
  },
]);
const titles: Record<string, string> = {
  "": "خانه",
  products: "محصولات",
  account: "حساب من",
  login: "ورود",
  checkout: "تکمیل سفارش",
  cart: "سبد خرید",
  favorites: "علاقه‌مندی‌ها",
  about: "درباره ما",
  contact: "تماس با ما",
  "order-success": "ثبت سفارش",
};
function title() {
  const [, path, slug] = router.state.location.pathname.split("/");
  document.title =
    (path === "products" && slug
      ? products.find((p) => p.slug === slug)?.name || "محصول پیدا نشد"
      : slug === "transactions"
        ? "تراکنش‌ها"
        : slug === "orders"
          ? "سفارش‌ها"
          : titles[path] || "صفحه پیدا نشد") + " | داروخانه نارون";
}
title();
router.subscribe(title);
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
