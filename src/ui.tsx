import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { X, Heart, Plus, Minus, ArrowLeft } from "lucide-react";
import { useShop } from "./store";
import { money, num, type Product } from "./data";
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "100px" }}
      transition={{ duration: 0.32, delay }}
    >
      {children}
    </motion.div>
  );
}
export function Drawer({
  title,
  icon,
  children,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    [open, toggle] = useState(false);
  useEffect(
    () => () => {
      document.body.style.overflow = "";
    },
    [],
  );
  return (
    <>
      <button
        aria-label={title}
        onClick={() => {
          ref.current?.showModal();
          toggle(true);
          document.body.style.overflow = "hidden";
        }}
      >
        {icon}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onCancel={(e) => {
          e.preventDefault();
          toggle(false);
        }}
        onClick={(e) => {
          if (e.target === ref.current) toggle(false);
        }}
      >
        <AnimatePresence
          onExitComplete={() => {
            ref.current?.close();
            document.body.style.overflow = "";
          }}
        >
          {open && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.22 }}
              className="p-6 bg-white min-h-full grid gap-5 content-start"
              onClick={(e) => {
                if ((e.target as Element).closest("a,button")) toggle(false);
              }}
            >
              <div className="row">
                <h2>{title}</h2>
                <button aria-label="بستن" autoFocus>
                  <X />
                </button>
              </div>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
export function Empty({ title }: { title: string }) {
  return (
    <div className="panel text-center py-16!">
      <h2>{title}</h2>
      <Link className="btn mt-6" to="/products">
        همه محصولات <ArrowLeft />
      </Link>
    </div>
  );
}
export function HeartButton({ i }: { i: number }) {
  const { s, save } = useShop(),
    active = s.favorites.includes(i);
  return (
    <button
      aria-pressed={active}
      aria-label="علاقه‌مندی"
      onClick={() =>
        save(
          {
            favorites: active
              ? s.favorites.filter((x) => x !== i)
              : [...s.favorites, i],
          },
          active ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد",
        )
      }
    >
      <Heart fill={active ? "currentColor" : "none"} />
    </button>
  );
}
export function Quantity({
  q,
  max,
  set,
}: {
  q: number;
  max: number;
  set: (n: number) => void;
}) {
  return (
    <div className="inline-flex items-center gap-2 border rounded-xl">
      <button
        aria-label="افزایش"
        disabled={q >= max}
        onClick={() => set(q + 1)}
      >
        <Plus />
      </button>
      <motion.b key={q} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
        {num(q)}
      </motion.b>
      <button aria-label="کاهش" disabled={q <= 1} onClick={() => set(q - 1)}>
        <Minus />
      </button>
    </div>
  );
}
export function Grid({ list }: { list: Product[] }) {
  const { s, set } = useShop();
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 lg:gap-x-6 gap-y-9">
      {list.map((p, i) => {
        const v = p.variants.find((v) => s.stock[v.key]) || p.variants[0],
          q = s.cart[v.key] || 0;
        return (
          <Reveal className="relative" key={p.i} delay={(i % 4) * 0.06}>
            <Link className="group block" to={"/products/" + p.slug}>
              <div className="bg-[#f7f7f4] rounded-2xl p-[14%] mb-4">
                <img
                  className="mix-blend-multiply transition-transform group-hover:scale-105 w-full"
                  src={p.img}
                  alt={p.name}
                  width="270"
                  height="270"
                  loading="lazy"
                />
              </div>
              <b>{p.name}</b>
              <p className="text-xs my-2">{v.label}</p>
            </Link>
            <div className="absolute top-0 right-0">
              <HeartButton i={p.i} />
            </div>
            <div className="row">
              <strong className="text-xs sm:text-base">
                {s.stock[v.key] ? money(v.price) : "ناموجود"}
              </strong>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="soft"
                aria-label={"افزودن " + p.name}
                disabled={q >= s.stock[v.key]}
                onClick={() => set(v.key, q + 1)}
              >
                <Plus />
              </motion.button>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
