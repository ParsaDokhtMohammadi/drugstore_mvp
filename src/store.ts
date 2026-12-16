import { createContext, useContext } from "react";
import { initial, type State } from "./model";
export const Store = createContext({
  s: initial,
  save: (() => true) as (patch: Partial<State>, message?: string) => boolean,
  notify: (() => {}) as (message: string) => void,
});
export function useShop() {
  const ctx = useContext(Store),
    { s, save, notify } = ctx;
  function set(key: string, q: number) {
    if (q > s.stock[key]) return notify("موجودی کافی نیست");
    const cart = { ...s.cart };
    if (q > 0) cart[key] = q;
    else delete cart[key];
    save({ cart }, q > (s.cart[key] || 0) ? "به سبد خرید اضافه شد" : undefined);
  }
  return { ...ctx, set };
}
