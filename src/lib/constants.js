export const CROP_CATEGORIES = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];

export const CATEGORY_ICONS = {
  Fruit: "🥭",
  Vegetable: "🍅",
  "Rice & Grain": "🌾",
  Fish: "🐟",
  "Honey & Dairy": "🍯",
  Spice: "🫚",
};

export function dashboardPath(role) {
  if (role === "operator") return "/dashboard/operator";
  if (role === "admin") return "/dashboard/admin";
  return "/dashboard/user";
}
