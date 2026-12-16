import { useState } from "react";
import { citiesForProvince, sortedProvinces } from "./iran-geography/locations";

export function CheckoutAddress({
  name,
  address,
  enabled,
}: {
  name: string;
  address: string;
  enabled: boolean;
}) {
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const availableCities = citiesForProvince(province);
  return (
    <fieldset hidden={!enabled} disabled={!enabled}>
      <legend className="font-bold mb-3">مشخصات گیرنده</legend>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 min-w-0">
          نام و نام خانوادگی
          <input
            className="field"
            name="recipient"
            defaultValue={name}
            required
            maxLength={60}
            autoComplete="off"
          />
        </label>
        <label className="grid gap-2 min-w-0">
          شماره موبایل
          <input
            className="field text-left"
            name="mobile"
            type="tel"
            dir="ltr"
            inputMode="tel"
            placeholder="09000000000"
            autoComplete="off"
            required
            maxLength={11}
          />
        </label>
        <label className="grid gap-2 min-w-0">
          استان
          <select
            name="province"
            required
            value={province}
            onChange={(event) => {
              setProvince(event.target.value);
              setCity("");
            }}
          >
            <option value="">انتخاب استان</option>
            {sortedProvinces.map((entry) => (
              <option key={entry}>{entry}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 min-w-0">
          شهر
          <select
            name="city"
            required
            disabled={!province}
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            <option value="">
              {province ? "انتخاب شهر" : "ابتدا استان را انتخاب کنید"}
            </option>
            {availableCities.map((entry) => (
              <option key={entry}>{entry}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 sm:col-span-2">
          نشانی ارسال
          <textarea
            className="field py-2"
            name="street"
            defaultValue={address}
            required
            minLength={5}
            maxLength={240}
            rows={3}
            placeholder="خیابان، کوچه، پلاک و واحد"
            autoComplete="off"
          />
        </label>
      </div>
      <p className="mt-3 text-sm">
        برای این پیش‌نمایش، مشخصات و شماره موبایل نمونه وارد کنید.
      </p>
    </fieldset>
  );
}
