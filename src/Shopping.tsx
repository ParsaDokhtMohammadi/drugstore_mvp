import { useState, useRef, type FormEvent } from "react";
import { motion } from "motion/react";
import { Trash2, CheckCircle } from "lucide-react";
import {
  Link,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { money, num, pickup } from "./data";
import {
  lines,
  total,
  purchase,
  digits,
  type Recipient,
  paymentMethods,
  validAddress,
  validName,
  type PaymentMethod,
} from "./model";
import { CheckoutAddress } from "./CheckoutAddress";
import { readDestination } from "./iran-geography/locations";
import { useShop } from "./store";
import { Empty, Quantity } from "./ui";
export function Guard() {
  const { s } = useShop(),
    loc = useLocation();
  return s.auth ? (
    <Outlet />
  ) : (
    <Navigate replace to="/login" state={{ from: loc.pathname + loc.search }} />
  );
}
export function Login() {
  const { s, save } = useShop(),
    loc = useLocation();
  const [otp, next] = useState(false),
    [input, write] = useState("09000000000"),
    [error, warn] = useState("");
  if (s.auth) return <Navigate replace to={loc.state?.from || "/account"} />;
  return (
    <form
      className="panel max-w-md mx-auto grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!otp) {
          if (!/^09\d{9}$/.test(digits(input)))
            return warn("شماره باید ۱۱ رقم و با ۰۹ شروع شود");
          next(true);
          write("");
          warn("");
        } else if (digits(input) !== "12345") warn("کد تأیید درست نیست");
        else save({ auth: true }, "خوش آمدید");
      }}
    >
      <h1>ورود به حساب کاربری</h1>
      <p>
        {otp
          ? "کد ورود ۱۲۳۴۵ است. برای این پیش‌نمایش پیامکی ارسال نمی‌شود."
          : "برای ورود، از شماره‌ای که در این فرم وارد شده استفاده کنید."}
      </p>
      <label>
        {otp ? "کد تأیید" : "شماره موبایل"}
        <input
          className="field mt-2"
          dir="ltr"
          autoComplete="off"
          inputMode="numeric"
          value={input}
          onChange={(e) => write(e.target.value)}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="btn">{otp ? "تأیید و ورود" : "دریافت کد ورود"}</button>
      {otp && (
        <button
          type="button"
          onClick={() => {
            next(false);
            write("09000000000");
            warn("");
          }}
        >
          تغییر شماره
        </button>
      )}
    </form>
  );
}
function Summary({
  rows,
  editable = false,
}: {
  rows: ReturnType<typeof lines>;
  editable?: boolean;
}) {
  const { s, set } = useShop();
  return (
    <div>
      {rows.map((v) => (
        <motion.div
          layout
          key={v.key}
          className="flex items-center flex-wrap gap-4 py-4 border-b"
        >
          <img width="74" height="74" alt={v.name} src={v.img} />
          <div>
            <b>{v.name}</b>
            <p>
              {v.label} × {num(v.q)}
            </p>
          </div>
          {editable && (
            <div className="flex">
              <Quantity
                q={v.q}
                max={s.stock[v.key]}
                set={(q) => set(v.key, q)}
              />
              <button aria-label="حذف" onClick={() => set(v.key, 0)}>
                <Trash2 />
              </button>
            </div>
          )}
          <b className="mr-auto">{money(v.price * v.q)}</b>
        </motion.div>
      ))}
      <div className="row py-6 font-bold">
        جمع کل <span>{money(total(rows))}</span>
      </div>
    </div>
  );
}
const paymentOptions = [
  {
    id: "zarinpal",
    label: "پرداخت آنلاین",
    description: "پرداخت با کارت بانکی",
  },
  { id: "snapp", label: "پرداخت اعتباری", description: "با اعتبار اسنپ‌پی" },
  { id: "torob", label: "خرید اقساطی", description: "با اعتبار ترب‌پی" },
] as const;

export function Cart({ checkout = false }: { checkout?: boolean }) {
  const { s, save, notify } = useShop(),
    go = useNavigate(),
    [delivery, setDelivery] = useState(true),
    [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("zarinpal"),
    lock = useRef(false),
    rows = lines(s.cart);
  if (!rows.length) return <Empty title="سبد خرید شما خالی است" />;
  function place(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    let address = pickup;
    let recipient: Recipient | undefined;
    if (delivery) {
      const fields = new FormData(event.currentTarget);
      const name = String(fields.get("recipient") ?? "").trim();
      const mobile = digits(String(fields.get("mobile") ?? "").trim());
      const destination = readDestination(fields);
      address = String(fields.get("street") ?? "").trim();
      if (!validName(name))
        return notify("نام و نام خانوادگی گیرنده را وارد کنید");
      if (!/^09\d{9}$/.test(mobile))
        return notify("شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود");
      if (!destination) return notify("استان و شهر را انتخاب کنید");
      if (!validAddress(address))
        return notify("نشانی ارسال را کامل وارد کنید");
      recipient = { name, mobile, ...destination };
    }
    const next = purchase(s, address, paymentMethod, recipient);
    if (!next) return notify("سبد خرید را بررسی کنید");
    lock.current = true;
    if (save(next))
      go("/order-success/" + next.orders[0].id, { replace: true });
    else lock.current = false;
  }
  if (!checkout)
    return (
      <div className="max-w-4xl mx-auto">
        <h1>سبد خرید</h1>
        <div className="panel">
          <Summary rows={rows} editable />
          <Link className="btn" to="/checkout">
            ادامه خرید و تسویه
          </Link>
        </div>
      </div>
    );
  return (
    <div className="max-w-4xl mx-auto">
      <h1>تکمیل سفارش</h1>
      <form className="panel grid gap-6" onSubmit={place}>
        <fieldset className="checkout-options">
          <legend>روش دریافت</legend>
          <label>
            <input
              type="radio"
              name="fulfillment"
              checked={delivery}
              onChange={() => setDelivery(true)}
            />{" "}
            ارسال به نشانی
          </label>
          <label>
            <input
              type="radio"
              name="fulfillment"
              checked={!delivery}
              onChange={() => setDelivery(false)}
            />{" "}
            تحویل حضوری
          </label>
        </fieldset>
        <CheckoutAddress
          name={s.name}
          address={s.deliveryAddress}
          enabled={delivery}
        />
        <fieldset className="payment-options">
          <legend>روش پرداخت</legend>
          <div className="payment-list">
            {paymentOptions.map(({ id, label, description }) => (
              <label className="payment-option" key={id}>
                <input
                  type="radio"
                  name="payment"
                  aria-labelledby={`payment-title-${id} payment-provider-${id}`}
                  aria-describedby={`payment-description-${id}`}
                  checked={paymentMethod === id}
                  onChange={() => setPaymentMethod(id)}
                />
                <span className="payment-copy">
                  <strong id={`payment-title-${id}`}>{label}</strong>
                  <span id={`payment-description-${id}`}>{description}</span>
                </span>
                <span
                  className={`payment-provider payment-provider--${id}`}
                  id={`payment-provider-${id}`}
                >
                  {paymentMethods[id]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <Summary rows={rows} />
        <div className="grid gap-2 justify-items-start">
          <button className="btn" aria-describedby="payment-note">
            پرداخت و ثبت سفارش
          </button>
          <p id="payment-note" className="text-sm">
            پرداخت فقط شبیه‌سازی می‌شود و مبلغی کسر نخواهد شد.
          </p>
        </div>
      </form>
    </div>
  );
}
export function Account() {
  const { save } = useShop();
  return (
    <div className="grid md:grid-cols-[210px_1fr] gap-5">
      <aside className="flex flex-wrap md:flex-col items-start gap-5 md:pt-5">
        <Link to="/account">حساب من</Link>
        <Link to="/account/orders">سفارش‌های من</Link>
        <Link to="/account/transactions">تراکنش‌ها</Link>
        <button
          onClick={() => {
            save({ auth: false }, "از حساب خارج شدید");
          }}
        >
          خروج
        </button>
      </aside>
      <div className="panel">
        <Outlet />
      </div>
    </div>
  );
}
export function Profile() {
  const { s, save, notify } = useShop();
  const [name, setName] = useState(s.name);
  const [address, setAddress] = useState(s.deliveryAddress);
  return (
    <>
      <h1>سلام، {s.name}</h1>
      <form
        className="grid gap-5 max-w-lg"
        onSubmit={(event) => {
          event.preventDefault();
          const deliveryAddress = address.trim();
          if (
            !validName(name) ||
            (deliveryAddress && !validAddress(deliveryAddress))
          ) {
            return notify("نام و نشانی را بررسی کنید");
          }
          save({ name: name.trim(), deliveryAddress }, "پروفایل ذخیره شد");
        }}
      >
        <p>
          از نام و نشانی ساختگی استفاده کنید. نشانی ذخیره‌شده در تسویه‌حساب
          پیشنهاد می‌شود.
        </p>
        <label className="grid gap-2">
          نام و نام خانوادگی
          <input
            className="field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={60}
            autoComplete="off"
          />
        </label>
        <label className="grid gap-2">
          نشانی ارسال (اختیاری)
          <textarea
            className="field py-2"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            minLength={5}
            maxLength={240}
            rows={3}
            autoComplete="off"
          />
        </label>
        <button className="btn justify-self-start">ذخیره پروفایل</button>
      </form>
    </>
  );
}
export function Transactions() {
  const { s } = useShop();
  return (
    <>
      <h1>تراکنش‌ها</h1>
      {!s.orders.length ? (
        <Empty title="هنوز تراکنشی ندارید" />
      ) : (
        <ul className="grid gap-3">
          {s.orders.map((order) => (
            <li className="border rounded-xl p-4 grid gap-2" key={order.id}>
              <div className="row flex-wrap">
                <b>{money(total(order.rows))}</b>
                <span>ثبت شد</span>
              </div>
              <p>
                {order.paymentMethod
                  ? paymentMethods[order.paymentMethod]
                  : "پرداخت نمایشی"}{" "}
                • {order.date}
              </p>
              <Link
                className="justify-self-start underline"
                to={"/account/orders/" + order.id}
              >
                سفارش {num(+order.id).replaceAll("٬", "")}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
export function Orders() {
  const { s } = useShop();
  return (
    <>
      <h1>سفارش‌های من</h1>
      {s.orders.length ? (
        s.orders.map((o) => (
          <Link className="row flex-wrap border-b py-5" key={o.id} to={o.id}>
            <b>سفارش {num(+o.id).replaceAll("٬", "")}</b>
            {o.date}
            <span>{money(total(o.rows))} ←</span>
          </Link>
        ))
      ) : (
        <Empty title="هنوز سفارشی ندارید" />
      )}
    </>
  );
}
export function Order({ success = false }: { success?: boolean }) {
  const { s } = useShop(),
    { id } = useParams(),
    o = s.orders.find((x) => x.id === id);
  if (!o) return <Empty title="سفارش پیدا نشد" />;
  return (
    <div className="max-w-3xl mx-auto">
      <CheckCircle />
      <h1>{success ? "سفارش ثبت شد" : "جزئیات سفارش"}</h1>
      <p>
        شماره {num(+o.id).replaceAll("٬", "")} • {o.date} • ثبت شده
      </p>
      {success && <p>مبلغی کسر نشده است.</p>}
      {o.recipient && (
        <div>
          <p>
            گیرنده: {o.recipient.name} •{" "}
            <bdi dir="ltr">
              {digits(o.recipient.mobile).replace(/\d/g, (digit) =>
                num(Number(digit)),
              )}
            </bdi>
          </p>
          <p>
            {o.recipient.province}، {o.recipient.city}
          </p>
        </div>
      )}
      <p className="break-words">{o.address}</p>
      {o.paymentMethod && <p>روش پرداخت: {paymentMethods[o.paymentMethod]}</p>}
      <Summary rows={o.rows} />
      <Link className="soft" to="/account/orders">
        همه سفارش‌ها
      </Link>
    </div>
  );
}
