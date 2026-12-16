import { items, item, identities } from "./data";
export const storageKey = "narvan.v1";
export type Basket = Record<string, number>;
export const lines = (cart: Basket) =>
  Object.entries(cart).map(([key, q]) => ({ ...item(key), q }));
export const total = (rows: ReturnType<typeof lines>) =>
  rows.reduce((s, v) => s + v.q * v.price, 0);
export const paymentMethods = {
  snapp: "اسنپ‌پی",
  torob: "ترب‌پی",
  zarinpal: "زرین‌پال",
} as const;
export type PaymentMethod = keyof typeof paymentMethods;
export function isPaymentMethod(value: unknown): value is PaymentMethod {
  return typeof value === "string" && Object.hasOwn(paymentMethods, value);
}
export function validAddress(value: unknown): value is string {
  return (
    typeof value === "string" && value.trim().length >= 5 && value.length <= 240
  );
}
export function validName(value: unknown): value is string {
  return (
    typeof value === "string" && value.trim().length > 0 && value.length <= 60
  );
}
export const digits = (value: string) =>
  value.replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) % 16));

export type Recipient = {
  name: string;
  mobile: string;
  province: string;
  city: string;
};

function validRecipient(recipient: Recipient) {
  return (
    validName(recipient.name) &&
    typeof recipient.mobile === "string" &&
    /^09\d{9}$/.test(recipient.mobile) &&
    validName(recipient.province) &&
    validName(recipient.city)
  );
}

type Order = {
  id: string;
  date: string;
  address: string;
  paymentMethod?: PaymentMethod;
  recipient?: Recipient;
  rows: ReturnType<typeof lines>;
};
export const initial = {
  auth: false,
  name: identities[0],
  deliveryAddress: "",
  favorites: [] as number[],
  orders: [] as Order[],
  cart: {} as Basket,
  stock: Object.fromEntries(items.map((v) => [v.key, v.stock])),
};
export type State = typeof initial;
export function valid(cart: Basket, stock: Basket) {
  return Object.entries(cart).every(
    ([k, q]) => item(k) && Number.isInteger(q) && q > 0 && q <= stock[k],
  );
}
export function restore(): State {
  try {
    const s: State = JSON.parse(localStorage.getItem(storageKey)!);
    if (
      typeof s.auth === "boolean" &&
      validName(s.name) &&
      Array.isArray(s.favorites) &&
      s.favorites.every((i) => Number.isInteger(i) && i >= 0 && i < 25) &&
      items.every(
        (v) =>
          Number.isInteger(s.stock[v.key]) &&
          s.stock[v.key] >= 0 &&
          s.stock[v.key] <= v.stock,
      ) &&
      typeof s.cart === "object" &&
      !Array.isArray(s.cart) &&
      valid(s.cart, s.stock) &&
      Array.isArray(s.orders) &&
      s.orders.every(
        (o) =>
          typeof o.id === "string" &&
          typeof o.date === "string" &&
          validAddress(o.address) &&
          (o.recipient === undefined || validRecipient(o.recipient)) &&
          (o.paymentMethod === undefined || isPaymentMethod(o.paymentMethod)) &&
          Array.isArray(o.rows) &&
          o.rows.length &&
          o.rows.every(
            (r) =>
              item(r.key) &&
              typeof r.name === "string" &&
              r.img === item(r.key).img &&
              typeof r.label === "string" &&
              r.q > 0 &&
              r.price > 0 &&
              Number.isInteger(r.price) &&
              Number.isInteger(r.q),
          ),
      )
    )
      return {
        ...s,
        deliveryAddress: validAddress(s.deliveryAddress)
          ? s.deliveryAddress
          : "",
      };
  } catch {
    return initial;
  }
  return initial;
}
export function purchase(
  s: State,
  address: string,
  paymentMethod: PaymentMethod,
  recipient?: Recipient,
) {
  const rows = lines(s.cart);
  if (
    !s.auth ||
    !rows.length ||
    !valid(s.cart, s.stock) ||
    !validAddress(address) ||
    (recipient !== undefined && !validRecipient(recipient)) ||
    !isPaymentMethod(paymentMethod)
  )
    return;
  const stock = { ...s.stock };
  rows.forEach((v) => (stock[v.key] -= v.q));
  const order = {
    id: String(Date.now()),
    date: new Date().toLocaleDateString("fa-IR"),
    address: address.trim(),
    paymentMethod,
    recipient,
    rows,
  };
  return { ...s, stock, cart: {}, orders: [order, ...s.orders] };
}
