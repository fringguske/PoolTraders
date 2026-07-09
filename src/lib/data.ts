export type DealStatus = "Open" | "Almost Complete" | "In Review" | "Closed";

export type Deal = {
  id: string;
  product: string;
  category: string;
  country: string;
  moq: number;
  joined: number;
  progress: number;
  closingDate: string;
  status: DealStatus;
  priceEstimate: string;
  expectedShipping: string;
  imageTone: "blue" | "green" | "amber" | "slate";
};

export const marketplaceStats = [
  { label: "Active Group Buys", value: "127" },
  { label: "Orders Processed", value: "KES 58M" },
  { label: "Registered Buyers", value: "4,800" },
  { label: "Successful Imports", value: "92%" }
];

export const featuredDeals: Deal[] = [
  {
    id: "iphone-accessories",
    product: "iPhone Accessories",
    category: "Electronics",
    country: "China",
    moq: 500,
    joined: 384,
    progress: 76,
    closingDate: "12 days left",
    status: "Open",
    priceEstimate: "KES 420-760/unit",
    expectedShipping: "24-31 days",
    imageTone: "blue"
  },
  {
    id: "cooking-oil",
    product: "Cooking Oil",
    category: "Food Supply",
    country: "Malaysia",
    moq: 1000,
    joined: 812,
    progress: 81,
    closingDate: "5 days",
    status: "Open",
    priceEstimate: "KES 1,820/carton",
    expectedShipping: "18-24 days",
    imageTone: "amber"
  },
  {
    id: "solar-panels",
    product: "Solar Panels",
    category: "Energy",
    country: "China",
    moq: 200,
    joined: 198,
    progress: 99,
    closingDate: "Today",
    status: "Almost Complete",
    priceEstimate: "KES 9,600/panel",
    expectedShipping: "32-40 days",
    imageTone: "green"
  }
];

export const deals: Deal[] = [
  ...featuredDeals,
  {
    id: "restaurant-pos",
    product: "Restaurant POS Terminals",
    category: "Business Equipment",
    country: "Taiwan",
    moq: 150,
    joined: 92,
    progress: 61,
    closingDate: "18 days left",
    status: "Open",
    priceEstimate: "KES 18,500/unit",
    expectedShipping: "21-28 days",
    imageTone: "slate"
  },
  {
    id: "medical-gloves",
    product: "Nitrile Medical Gloves",
    category: "Healthcare",
    country: "Thailand",
    moq: 2400,
    joined: 1760,
    progress: 73,
    closingDate: "9 days left",
    status: "Open",
    priceEstimate: "KES 860/box",
    expectedShipping: "20-27 days",
    imageTone: "blue"
  },
  {
    id: "ceramic-tiles",
    product: "Commercial Ceramic Tiles",
    category: "Construction",
    country: "India",
    moq: 900,
    joined: 438,
    progress: 49,
    closingDate: "23 days left",
    status: "In Review",
    priceEstimate: "KES 1,120/sqm",
    expectedShipping: "36-45 days",
    imageTone: "amber"
  },
  {
    id: "school-laptops",
    product: "Education Laptops",
    category: "Electronics",
    country: "Vietnam",
    moq: 300,
    joined: 214,
    progress: 71,
    closingDate: "14 days left",
    status: "Open",
    priceEstimate: "KES 31,800/unit",
    expectedShipping: "25-33 days",
    imageTone: "slate"
  },
  {
    id: "water-pumps",
    product: "Irrigation Water Pumps",
    category: "Agriculture",
    country: "Turkey",
    moq: 120,
    joined: 86,
    progress: 72,
    closingDate: "11 days left",
    status: "Open",
    priceEstimate: "KES 14,400/unit",
    expectedShipping: "29-38 days",
    imageTone: "green"
  },
  {
    id: "hotel-linen",
    product: "Hotel Linen Sets",
    category: "Hospitality",
    country: "Pakistan",
    moq: 600,
    joined: 372,
    progress: 62,
    closingDate: "16 days left",
    status: "Open",
    priceEstimate: "KES 2,150/set",
    expectedShipping: "22-30 days",
    imageTone: "blue"
  }
];

export const dashboardOrders = [
  { id: "PO-1048", product: "Solar Panels", quantity: 24, status: "MOQ reached", value: "KES 230,400", eta: "Aug 18, 2026" },
  { id: "PO-1042", product: "Medical Gloves", quantity: 180, status: "Collecting", value: "KES 154,800", eta: "Sep 02, 2026" },
  { id: "PO-1039", product: "Hotel Linen Sets", quantity: 40, status: "Inspection", value: "KES 86,000", eta: "Aug 27, 2026" },
  { id: "PO-1033", product: "Cooking Oil", quantity: 72, status: "In transit", value: "KES 131,040", eta: "Jul 31, 2026" }
];

export const notifications = [
  "Solar Panels group buy reached 99% of MOQ.",
  "Supplier audit completed for Hotel Linen Sets.",
  "New customs estimate added to Cooking Oil order."
];
