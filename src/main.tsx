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
import { getSeo } from "./seo";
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
function updateSeo() {
  const origin = new URL(
    import.meta.env.VITE_SITE_URL || window.location.origin,
  ).origin;
  const { title, tags, canonical } = getSeo(
    router.state.location.pathname,
    origin,
  );
  document.title = title;
  document.head.querySelectorAll("[data-seo]").forEach((tag) => tag.remove());
  for (const { name, property, content } of tags) {
    const tag = document.createElement("meta");
    tag.dataset.seo = "";
    if (name) tag.name = name;
    if (property) tag.setAttribute("property", property);
    tag.content = content;
    document.head.append(tag);
  }
  if (canonical) {
    const link = document.createElement("link");
    link.dataset.seo = "";
    link.rel = "canonical";
    link.href = canonical;
    document.head.append(link);
  }
}
updateSeo();
router.subscribe((state) => {
  if (state.navigation.state === "idle") updateSeo();
});
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
