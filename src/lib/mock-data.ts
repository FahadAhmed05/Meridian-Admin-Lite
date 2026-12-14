/**
 * Deterministic mock data layer.
 *
 * Every dataset is generated from a fixed seed with a small seeded PRNG, so
 * the demo renders identically on the server and in the browser and never
 * needs a backend. Data is generated once at module load.
 *
 * Lite is single-tenant: one fixed demo dataset (Northwind Traders).
 * There is no tenant switcher and no multi-tenant data in this version.
 * The full version adds the tenant switcher and per-tenant datasets.
 *
 * All people, companies and products below are fictional demo data.
 */

// ---------------------------------------------------------------------------
// Seeded PRNG (mulberry32)
// ---------------------------------------------------------------------------

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rand: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function range(rand: () => number, min: number, max: number): number {
  return min + rand() * (max - min);
}

// ---------------------------------------------------------------------------
// Tenants
// ---------------------------------------------------------------------------

export interface Tenant {
  id: string;
  name: string;
  plan: "Free" | "Pro" | "Team" | "Enterprise";
  /** Scales the demo figures for this tenant. */
  scale: number;
}

export const tenants: Tenant[] = [
  { id: "northwind", name: "Northwind Traders", plan: "Team", scale: 1 },
];

export const defaultTenant = tenants[0];

// ---------------------------------------------------------------------------
// Time series
// ---------------------------------------------------------------------------

export interface MonthPoint {
  month: string;
  revenue: number;
  expenses: number;
  orders: number;
  newUsers: number;
}

export interface DayPoint {
  date: string;
  visitors: number;
  signups: number;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function monthlySeries(tenantId: string): MonthPoint[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(11 + tenant.scale * 1000);
  let revenue = 1050000 * tenant.scale;
  return MONTHS.map((month, i) => {
    revenue = Math.max(450000 * tenant.scale, revenue * (1 + range(rand, -0.06, 0.14)));
    const expenses = revenue * range(rand, 0.52, 0.68);
    return {
      month,
      revenue: Math.round(revenue),
      expenses: Math.round(expenses),
      orders: Math.round(2400 * tenant.scale * (1 + i * 0.06) * range(rand, 0.85, 1.15)),
      newUsers: Math.round(210 * tenant.scale * (1 + i * 0.05) * range(rand, 0.8, 1.2)),
    };
  });
}

export function dailySeries(tenantId: string, days = 30): DayPoint[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(77 + tenant.scale * 1000);
  const out: DayPoint[] = [];
  const today = new Date(2026, 11, 12);
  let visitors = 2400 * tenant.scale;
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    visitors = Math.max(900 * tenant.scale, visitors * (1 + range(rand, -0.12, 0.16)));
    out.push({
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      visitors: Math.round(visitors),
      signups: Math.round(visitors * range(rand, 0.02, 0.05)),
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Traffic & channels
// ---------------------------------------------------------------------------

export interface Slice {
  name: string;
  value: number;
}

export function trafficSources(): Slice[] {
  return [
    { name: "Organic Search", value: 38 },
    { name: "Direct", value: 24 },
    { name: "Social", value: 18 },
    { name: "Referral", value: 12 },
    { name: "Paid Ads", value: 8 },
  ];
}

export function salesChannels(tenantId: string): Slice[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(31 + tenant.scale * 1000);
  const base = 15500000 * tenant.scale;
  return [
    { name: "Online Store", value: Math.round(base * 0.46) },
    { name: "Marketplace", value: Math.round(base * 0.27) },
    { name: "Retail", value: Math.round(base * 0.17) },
    { name: "Wholesale", value: Math.round(base * 0.1) },
  ].map((c) => ({ ...c, value: Math.round(c.value * range(rand, 0.9, 1.1)) }));
}

// ---------------------------------------------------------------------------
// E-commerce: orders, products, customers
// ---------------------------------------------------------------------------

export type OrderStatus = "Paid" | "Pending" | "Refunded" | "Failed";
export type PaymentMethod = "Visa" | "Mastercard" | "PayPal" | "Bank transfer";

export interface Order {
  id: string;
  customer: string;
  product: string;
  date: string;
  amount: number;
  status: OrderStatus;
  payment: PaymentMethod;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  sold: number;
  rating: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  country: string;
  orders: number;
  spent: number;
  status: "Active" | "Inactive";
}

const FIRST = [
  "Ava", "Liam", "Maya", "Noah", "Sofia", "Ethan", "Isla", "Lucas",
  "Amara", "Owen", "Nina", "Caleb", "Zoe", "Felix", "Ruby", "Omar",
  "Elena", "Marcus", "Priya", "Jonas", "Lena", "Diego", "Hana", "Victor",
] as const;

const LAST = [
  "Thompson", "Carter", "Bennett", "Garcia", "Kim", "Novak", "Silva",
  "Rossi", "Meier", "Costa", "Haddad", "Larsen", "Petrov", "Nguyen",
  "Ali", "Fischer", "Dubois", "Kaur", "Santos", "Weber", "Okafor",
  "Tanaka", "Muller", "Reyes",
] as const;

const COMPANIES = [
  "Northwind Traders", "Bluepeak Labs", "Harbor Retail", "Atlas Supply",
  "Cedar & Co", "Fernway Studio", "Pinnacle Foods", "Lumen Goods",
  "Vertex Outfitters", "Solace Home", "Driftwood Apparel", "Beacon Tech",
] as const;

const COUNTRIES = [
  "United States", "United Kingdom", "Germany", "Canada", "Australia",
  "Netherlands", "France", "United Arab Emirates", "Singapore", "Sweden",
] as const;

const PRODUCT_NAMES: Array<[string, string, number]> = [
  ["Aurora Wireless Headphones", "Audio", 129],
  ["Halo Smart Watch Series 5", "Wearables", 249],
  ["Nimbus Mechanical Keyboard", "Accessories", 89],
  ["Atlas 4K Action Camera", "Cameras", 199],
  ["Drift Ergonomic Chair", "Furniture", 329],
  ["Lumen Desk Lamp Pro", "Home", 59],
  ["Vertex Laptop Stand", "Accessories", 79],
  ["Solace Noise-Cancelling Earbuds", "Audio", 99],
  ["Beacon Portable Speaker", "Audio", 149],
  ["Pinnacle Fitness Tracker", "Wearables", 119],
  ["Cedar Standing Desk", "Furniture", 459],
  ["Fernway Backpack 20L", "Accessories", 69],
];

export function products(tenantId: string): Product[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(101 + tenant.scale * 1000);
  return PRODUCT_NAMES.map(([name, category, price], i) => ({
    id: `PRD-${1000 + i}`,
    name,
    sku: `SKU-${name.slice(0, 3).toUpperCase()}-${200 + i}`,
    category,
    price,
    stock: Math.round(range(rand, 0, 240)),
    sold: Math.round(range(rand, 120, 2400) * tenant.scale),
    rating: Math.round(range(rand, 38, 50)) / 10,
  }));
}

export function orders(tenantId: string, count = 48): Order[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(202 + tenant.scale * 1000);
  const statuses: OrderStatus[] = ["Paid", "Paid", "Paid", "Paid", "Pending", "Refunded", "Failed"];
  const payments: PaymentMethod[] = ["Visa", "Mastercard", "PayPal", "Bank transfer"];
  const base = new Date(2026, 11, 12);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(base);
    d.setDate(d.getDate() - Math.floor(range(rand, 0, 60)));
    return {
      id: `ORD-${4200 - i}`,
      customer: `${pick(rand, FIRST)} ${pick(rand, LAST)}`,
      product: pick(rand, PRODUCT_NAMES)[0],
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      amount: Math.round(range(rand, 29, 640) * (tenant.scale > 1 ? 1.4 : 1)),
      status: pick(rand, statuses),
      payment: pick(rand, payments),
    };
  });
}

export function customers(tenantId: string, count = 24): Customer[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(303 + tenant.scale * 1000);
  return Array.from({ length: count }, (_, i) => {
    const first = FIRST[i % FIRST.length];
    const last = LAST[(i * 3 + 1) % LAST.length];
    const ordersCount = Math.round(range(rand, 1, 38));
    return {
      id: `CUS-${3100 + i}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${pick(rand, COMPANIES)
        .toLowerCase()
        .replace(/[^a-z]+/g, "")}.com`,
      company: pick(rand, COMPANIES),
      country: pick(rand, COUNTRIES),
      orders: ordersCount,
      spent: Math.round(ordersCount * range(rand, 45, 190)),
      status: rand() > 0.18 ? "Active" : "Inactive",
    };
  });
}

// ---------------------------------------------------------------------------
// SaaS / CRM: users, plans, subscriptions
// ---------------------------------------------------------------------------

export type UserRole = "Admin" | "Manager" | "Viewer";
export type PlanName = "Free" | "Pro" | "Team" | "Enterprise";
export type UserStatus = "Active" | "Invited" | "Suspended";

export interface SaasUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plan: PlanName;
  status: UserStatus;
  lastActive: string;
  joined: string;
}

export interface PlanBreakdown {
  name: PlanName;
  users: number;
  mrr: number;
  color: string;
}

export function saasUsers(tenantId: string, count = 24): SaasUser[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(404 + tenant.scale * 1000);
  const roles: UserRole[] = ["Admin", "Manager", "Viewer", "Viewer", "Viewer"];
  const plans: PlanName[] = ["Free", "Pro", "Pro", "Team", "Team", "Enterprise"];
  const base = new Date(2026, 11, 12);
  return Array.from({ length: count }, (_, i) => {
    const first = FIRST[(i * 5 + 2) % FIRST.length];
    const last = LAST[(i * 7 + 3) % LAST.length];
    const joined = new Date(base);
    joined.setDate(joined.getDate() - Math.floor(range(rand, 5, 420)));
    const active = new Date(base);
    active.setDate(active.getDate() - Math.floor(range(rand, 0, 14)));
    return {
      id: `USR-${5100 + i}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${pick(rand, COMPANIES)
        .toLowerCase()
        .replace(/[^a-z]+/g, "")}.com`,
      role: pick(rand, roles),
      plan: pick(rand, plans),
      status: rand() > 0.12 ? "Active" : rand() > 0.5 ? "Invited" : "Suspended",
      lastActive: active.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      joined: joined.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };
  });
}

export function planBreakdown(tenantId: string): PlanBreakdown[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(505 + tenant.scale * 1000);
  const scale = tenant.scale;
  const rows: Array<[PlanName, number, number, string]> = [
    ["Free", Math.round(1240 * scale), 0, "var(--chart-3)"],
    ["Pro", Math.round(486 * scale), Math.round(486 * 19 * scale), "var(--chart-1)"],
    ["Team", Math.round(212 * scale), Math.round(212 * 49 * scale), "var(--chart-2)"],
    ["Enterprise", Math.round(38 * scale), Math.round(38 * 199 * scale), "var(--chart-4)"],
  ];
  return rows.map(([name, users, mrr, color]) => ({
    name,
    users: Math.round(users * range(rand, 0.95, 1.05)),
    mrr: Math.round(mrr * range(rand, 0.95, 1.05)),
    color,
  }));
}

// ---------------------------------------------------------------------------
// Billing: invoices
// ---------------------------------------------------------------------------

export interface Invoice {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "Paid" | "Due" | "Overdue";
}

export function invoices(tenantId: string, count = 6): Invoice[] {
  const tenant = tenants.find((t) => t.id === tenantId) ?? defaultTenant;
  const rand = mulberry32(606 + tenant.scale * 1000);
  const planPrice: Record<Tenant["plan"], number> = {
    Free: 0,
    Pro: 19,
    Team: 49,
    Enterprise: 199,
  };
  const base = new Date(2026, 11, 1);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(base);
    d.setMonth(d.getMonth() - i);
    const seats = Math.max(1, Math.round(range(rand, 3, 14) * tenant.scale));
    return {
      id: `INV-${2400 - i}`,
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      description: `${tenant.plan} plan — ${seats} seats`,
      amount: Math.round(planPrice[tenant.plan] * seats * 100) / 100,
      status: i === 0 ? "Due" : "Paid",
    };
  });
}

// ---------------------------------------------------------------------------
// Notifications (demo inbox)
// ---------------------------------------------------------------------------

export type NotificationCategory = "Order" | "Billing" | "System" | "Security";

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  category: NotificationCategory;
}

export function notifications(): NotificationItem[] {
  return [
    {
      id: "ntf-1",
      title: "New order received",
      body: "Order ORD-4196 for $284.00 was placed by Maya Bennett.",
      time: "12 min ago",
      read: false,
      category: "Order",
    },
    {
      id: "ntf-2",
      title: "Subscription upgraded",
      body: "Beacon Tech moved from Pro to the Team plan.",
      time: "1 hr ago",
      read: false,
      category: "Billing",
    },
    {
      id: "ntf-3",
      title: "Low stock warning",
      body: "Drift Ergonomic Chair has 4 units left in stock.",
      time: "3 hrs ago",
      read: false,
      category: "System",
    },
    {
      id: "ntf-4",
      title: "Weekly report ready",
      body: "Your November performance summary is ready to view.",
      time: "Yesterday",
      read: true,
      category: "System",
    },
    {
      id: "ntf-5",
      title: "New sign-in from a new device",
      body: "A sign-in to the workspace was detected from Berlin, Germany.",
      time: "Yesterday",
      read: false,
      category: "Security",
    },
    {
      id: "ntf-6",
      title: "Payment received",
      body: "Invoice INV-2400 for $686.00 was paid by Northwind Traders.",
      time: "Yesterday",
      read: true,
      category: "Billing",
    },
    {
      id: "ntf-7",
      title: "Order refunded",
      body: "Order ORD-4188 for $149.00 was refunded to Liam Carter.",
      time: "2 days ago",
      read: true,
      category: "Order",
    },
    {
      id: "ntf-8",
      title: "New team member invited",
      body: "Priya Kaur was invited to the workspace as a Manager.",
      time: "2 days ago",
      read: true,
      category: "System",
    },
    {
      id: "ntf-9",
      title: "Storage at 80%",
      body: "Workspace storage is at 80% of the Team plan allowance.",
      time: "3 days ago",
      read: true,
      category: "System",
    },
    {
      id: "ntf-10",
      title: "Password changed",
      body: "The workspace admin password was changed successfully.",
      time: "4 days ago",
      read: true,
      category: "Security",
    },
  ];
}
