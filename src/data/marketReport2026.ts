// Verified UtahRealEstate.com / UREMLS Single Family Residential figures
// as of December 29, 2026. Do not invent, round, or substitute numbers.

export const DATA_AS_OF = "December 29, 2026";
export const DATA_SOURCE =
  "UtahRealEstate.com / UREMLS Single Family Residential exports as of December 29, 2026";

export const combined = {
  fullYear: {
    sales: 659,
    medianSoldPrice: 388900,
    medianDom: 59,
    soldToList: 98.7,
    soldToOriginalList: 96.2,
    priceCuts: 42.9,
  },
  q4: {
    sales: 125,
    medianSoldPrice: 389000,
    medianDom: 80,
    soldToList: 98.7,
    soldToOriginalList: 94.5,
    priceCuts: 50.4,
  },
  active: {
    listings: 331,
    underContract: 44,
    medianListPrice: 469000,
    medianDom: 109,
  },
  monthsOfSupply: {
    twelveMonth: 6.0,
    q4: 7.9,
  },
} as const;

export const seasonalShift = {
  springSummer: {
    label: "Spring/Summer",
    period: "March–August 2026",
    sales: 389,
    medianDom: 48,
    soldToOriginalList: 96.9,
    priceCuts: 39.3,
  },
  fallWinter: {
    label: "Fall/Winter",
    period: "September–December 2026",
    sales: 177,
    medianDom: 72,
    soldToOriginalList: 95.3,
    priceCuts: 46.9,
  },
  decemberSoldToOriginalList: 91.8,
} as const;

export const monthlyTrend = [
  { month: "Jan", sales: 50, medianSoldPrice: 342500, medianDom: 92, soldToOriginalList: 93.2, priceCuts: 56.0 },
  { month: "Feb", sales: 43, medianSoldPrice: 359000, medianDom: 80, soldToOriginalList: 95.5, priceCuts: 44.2 },
  { month: "Mar", sales: 69, medianSoldPrice: 413000, medianDom: 45, soldToOriginalList: 96.7, priceCuts: 40.6 },
  { month: "Apr", sales: 75, medianSoldPrice: 350000, medianDom: 43, soldToOriginalList: 97.9, priceCuts: 38.7 },
  { month: "May", sales: 66, medianSoldPrice: 400000, medianDom: 43, soldToOriginalList: 97.4, priceCuts: 31.8 },
  { month: "Jun", sales: 51, medianSoldPrice: 385000, medianDom: 76, soldToOriginalList: 96.3, priceCuts: 49.0 },
  { month: "Jul", sales: 64, medianSoldPrice: 372500, medianDom: 63, soldToOriginalList: 96.2, priceCuts: 42.2 },
  { month: "Aug", sales: 64, medianSoldPrice: 407500, medianDom: 52, soldToOriginalList: 97.3, priceCuts: 35.9 },
  { month: "Sep", sales: 52, medianSoldPrice: 405900, medianDom: 66, soldToOriginalList: 96.4, priceCuts: 38.5 },
  { month: "Oct", sales: 60, medianSoldPrice: 382500, medianDom: 85, soldToOriginalList: 95.5, priceCuts: 53.3 },
  { month: "Nov", sales: 40, medianSoldPrice: 375000, medianDom: 81, soldToOriginalList: 95.1, priceCuts: 42.5 },
  { month: "Dec", sales: 25, medianSoldPrice: 412000, medianDom: 62, soldToOriginalList: 91.8, priceCuts: 56.0 },
] as const;

export const counties = [
  {
    name: "Sanpete County",
    slug: "sanpete-county",
    href: "/areas/sanpete-county/",
    sales: 248,
    medianSoldPrice: 413500,
    siteBuiltModularMedian: 421500,
    siteBuiltModularSales: 232,
    medianDom: 72,
    active: 166,
    underContract: 12,
    medianActiveListPrice: 512500,
    medianActiveDom: 116,
    monthsSupply12: 8.0,
    monthsSupplyQ4: 10.2,
    marketLabel: "Buyer's Market",
    fallShift: {
      domFrom: 60,
      domTo: 84,
      q4Dom: 93,
      soldToOrigFrom: 96.8,
      soldToOrigTo: 94.0,
      priceCutsFrom: 39.3,
      priceCutsTo: 52.9,
    },
    takeaway:
      "Sanpete has the widest gap between asking and sold prices of the four counties: the median active list price is $512,500 against a 2026 median sold price of $413,500. Months of supply sit at 8.0 on the 12-month pace and 10.2 on the Q4 pace. From March–August to September–December, median days on market rose from 60 to 84 (93 in Q4), sold-to-original-list slipped from 96.8% to 94.0%, and price cuts before closing rose from 39.3% to 52.9%.",
  },
  {
    name: "Juab County",
    slug: "juab-county",
    href: "/areas/juab-county/",
    sales: 113,
    medianSoldPrice: 475000,
    siteBuiltModularMedian: 480000,
    siteBuiltModularSales: 109,
    medianDom: 58,
    active: 47,
    underContract: 5,
    medianActiveListPrice: 524900,
    medianActiveDom: 96,
    monthsSupply12: 5.0,
    monthsSupplyQ4: 7.8,
    marketLabel: "Shifted to Buyer's Market in Q4",
    fallShift: {
      domFrom: 51,
      domTo: 66,
      q4Dom: 94,
      soldToOrigFrom: 97.5,
      soldToOrigTo: 96.6,
      priceCutsFrom: null,
      priceCutsTo: null,
    },
    takeaway:
      "Juab posted the highest 2026 median sold price of the four counties at $475,000 across 113 sales. Months of supply are 5.0 at the 12-month pace and 7.8 at the Q4 pace, so Juab shifted to a buyer's market in Q4. Median days on market moved from 51 in March–August to 66 in September–December, and to 94 in Q4. Sold-to-original-list eased from 97.5% to 96.6%.",
  },
  {
    name: "Sevier County",
    slug: "sevier-county",
    href: "/areas/sevier-county/",
    sales: 217,
    medianSoldPrice: 346162,
    siteBuiltModularMedian: 355000,
    siteBuiltModularSales: 195,
    medianDom: 43,
    active: 82,
    underContract: 14,
    medianActiveListPrice: 399900,
    medianActiveDom: 96,
    monthsSupply12: 4.5,
    monthsSupplyQ4: 5.9,
    marketLabel: "Balanced / Tightest of the four counties",
    fallShift: {
      domFrom: 38,
      domTo: 43,
      q4Dom: null,
      soldToOrigFrom: 97.3,
      soldToOrigTo: 96.4,
      priceCutsFrom: 33.1,
      priceCutsTo: 42.9,
    },
    takeaway:
      "Sevier is the fastest-moving of the four counties, with a 43-day median days on market and 4.5 months of supply at the 12-month pace (5.9 at the Q4 pace). That is the tightest supply of the four and still balanced on the 12-month measure. From March–August to September–December, median days on market moved from 38 to 43, sold-to-original-list from 97.3% to 96.4%, and price cuts before closing from 33.1% to 42.9%.",
  },
  {
    name: "Millard County",
    slug: "millard-county",
    href: "/areas/millard-county/",
    sales: 81,
    medianSoldPrice: 310000,
    siteBuiltModularMedian: 329500,
    siteBuiltModularSales: 71,
    medianDom: 65,
    active: 36,
    underContract: 13,
    medianActiveListPrice: 367450,
    medianActiveDom: 99,
    monthsSupply12: 5.3,
    monthsSupplyQ4: 6.8,
    marketLabel: "Shifted to Buyer's Market in Q4",
    fallShift: {
      domFrom: 55,
      domTo: 100,
      q4Dom: null,
      soldToOrigFrom: 95.8,
      soldToOrigTo: 92.8,
      priceCutsFrom: 44.4,
      priceCutsTo: 50.0,
    },
    takeaway:
      "Millard had the lowest 2026 median sold price of the four counties at $310,000 across 81 sales. Months of supply are 5.3 at the 12-month pace and 6.8 at the Q4 pace, so Millard shifted to a buyer's market in Q4. Median days on market jumped from 55 in March–August to 100 in September–December, sold-to-original-list fell from 95.8% to 92.8%, and price cuts before closing rose from 44.4% to 50.0%.",
  },
] as const;

export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export function formatPct(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatMonths(value: number): string {
  return value.toFixed(1);
}
