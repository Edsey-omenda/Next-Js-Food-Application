const fractions = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
const weighed = new Set(["g", "ml", "kg", "l"]);

/** Turns an amount into what a cook would write: 1.5 becomes 1½, 333.3 g becomes 335 g. */
export function formatAmount(amount, unit = "") {
  if (amount === null || amount === undefined) return "";
  if (weighed.has(unit)) {
    if (amount >= 1000 && (unit === "g" || unit === "ml"))
      return `${+(amount / 1000).toFixed(2)} ${unit === "g" ? "kg" : "l"}`;
    if (unit === "g" || unit === "ml")
      return `${amount >= 100 ? Math.round(amount / 5) * 5 : Math.max(1, Math.round(amount))} ${unit}`;
    return `${+amount.toFixed(2)} ${unit}`;
  }
  const rounded = Math.max(0.25, Math.round(amount * 4) / 4);
  const whole = Math.floor(rounded);
  const number = `${whole || ""}${fractions[rounded - whole] ?? ""}`;
  return unit ? `${number} ${unit}` : number;
}

const plurals = {
  "burger bun": "burger buns",
  carrot: "carrots",
  egg: "eggs",
  "green chili": "green chilies",
  lemon: "lemons",
  onion: "onions",
  "red onion": "red onions",
  "spring onion": "spring onions",
  tomato: "tomatoes",
  "veal cutlet": "veal cutlets",
};

/** "onion" for one, "onions" for more. */
export const formatName = (amount, unit, name) =>
  !unit && amount > 1 ? (plurals[name] ?? name) : name;

const singular = Object.fromEntries(
  Object.entries(plurals).map(([one, many]) => [many, one])
);
/** So "2 onions" typed by hand joins the onions already on the list. */
export const singularName = (name) => singular[name.toLowerCase()] ?? name;

const line =
  /^(\d+(?:[.,]\d+)?|\d+\/[1-9]\d*)\s*(g|kg|ml|l|tsp|tbsp|cups?|cloves?|slices?|handfuls?)?\s+(.+)$/i;

/** Reads "200 g flour" as [200, "g", "flour"]. Anything else is kept as plain text. */
export function parseIngredient(text) {
  const match = text.trim().match(line);
  if (!match) return [null, "", text.trim()];
  const [top, bottom] = match[1].replace(",", ".").split("/").map(Number);
  return [bottom ? top / bottom : top, (match[2] ?? "").toLowerCase(), match[3]];
}

export const ingredientText = ([amount, unit, name]) =>
  [amount === null ? "" : +amount.toFixed(2), unit, formatName(amount, unit, name)]
    .filter(Boolean).join(" ");

export const formatMinutes = (minutes) =>
  minutes < 60
    ? `${minutes} min`
    : `${Math.floor(minutes / 60)} hr${minutes % 60 ? ` ${minutes % 60} min` : ""}`;
