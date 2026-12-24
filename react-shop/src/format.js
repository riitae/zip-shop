export const money = (n) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", minimumFractionDigits: 0 }).format(n);

export const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
