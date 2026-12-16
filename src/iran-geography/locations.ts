import locations from "./locations.json";

const citiesByProvince: Readonly<Record<string, readonly string[]>> = locations;
const collator = new Intl.Collator("fa");
export const sortedProvinces = Object.keys(citiesByProvince).sort(
  collator.compare,
);

export function citiesForProvince(province: string) {
  return Object.hasOwn(citiesByProvince, province)
    ? [...citiesByProvince[province]].sort(collator.compare)
    : [];
}

export function readDestination(data: FormData) {
  const province = data.get("province");
  const city = data.get("city");
  if (
    typeof province === "string" &&
    typeof city === "string" &&
    citiesForProvince(province).includes(city)
  ) {
    return { province, city };
  }
}
