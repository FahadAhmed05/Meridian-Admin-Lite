"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DollarSign, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { CHART_COLORS, ChartCard, ChartTooltip, useChartColors } from "@/components/charts";
import { DataTable, type DataTableColumn } from "@/components/data-table";
import { KpiCard } from "@/components/kpi-card";
import { compact, integer, usd, usdPrecise } from "@/lib/format";
import {
  dailySeries,
  defaultTenant,
  monthlySeries,
  orders,
  products,
  salesChannels,
  trafficSources,
  type Order,
} from "@/lib/mock-data";

const statusVariant: Record<Order["status"], "success" | "warning" | "destructive" | "secondary"> = {
  Paid: "success",
  Pending: "warning",
  Refunded: "secondary",
  Failed: "destructive",
};

const orderColumns: DataTableColumn<Order>[] = [
  {
    key: "id",
    header: "Order",
    sortable: true,
    sortValue: (r) => r.id,
    render: (r) => <span className="font-medium">{r.id}</span>,
  },
  {
    key: "customer",
    header: "Customer",
    sortable: true,
    sortValue: (r) => r.customer,
    render: (r) => (
      <span className="flex items-center gap-2.5">
        <Avatar name={r.customer} size="sm" />
        {r.customer}
      </span>
    ),
  },
  {
    key: "product",
    header: "Product",
    render: (r) => <span className="text-muted-foreground">{r.product}</span>,
  },
  {
    key: "date",
    header: "Date",
    sortable: true,
    sortValue: (r) => new Date(r.date).getTime(),
    render: (r) => r.date,
  },
  {
    key: "amount",
    header: "Amount",
    sortable: true,
    sortValue: (r) => r.amount,
    className: "text-right",
    render: (r) => <span className="font-medium">{usdPrecise.format(r.amount)}</span>,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <Badge variant={statusVariant[r.status]}>{r.status}</Badge>,
  },
];

const DONUT_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export default function AnalyticsPage() {
  const colors = useChartColors();
  // Lite is single-tenant: one fixed demo dataset, no tenant switcher.
  const tenantId = defaultTenant.id;
  const series = React.useMemo(() => monthlySeries(tenantId), [tenantId]);
  const daily = React.useMemo(() => dailySeries(tenantId), [tenantId]);
  const orderRows = React.useMemo(() => orders(tenantId), [tenantId]);
  const productRows = React.useMemo(() => products(tenantId), [tenantId]);
  const sources = React.useMemo(() => trafficSources(), []);
  const channels = React.useMemo(() => salesChannels(tenantId), [tenantId]);

  const kpis = React.useMemo(() => {
    const totalRevenue = series.reduce((s, m) => s + m.revenue, 0);
    const totalOrders = series.reduce((s, m) => s + m.orders, 0);
    const totalNewUsers = series.reduce((s, m) => s + m.newUsers, 0);
    const last = series[series.length - 1];
    const prev = series[series.length - 2];
    const pctChange = (a: number, b: number) => ((a - b) / b) * 100;
    // Active users: installed base plus a year of signups (demo formula).
    const activeUsers = Math.round(14800 + totalNewUsers);
    // Conversion: orders in the latest month over estimated monthly visitors.
    const avgDailyVisitors = daily.reduce((s, d) => s + d.visitors, 0) / daily.length;
    const conversion = (last.orders / (avgDailyVisitors * 30)) * 100;
    const prevConversion = (prev.orders / (avgDailyVisitors * 30)) * 100;
    return {
      revenue: { value: usd.format(totalRevenue), delta: pctChange(last.revenue, prev.revenue) },
      users: {
        value: integer.format(activeUsers),
        delta: pctChange(last.newUsers, prev.newUsers),
      },
      orders: { value: integer.format(totalOrders), delta: pctChange(last.orders, prev.orders) },
      conversion: { value: `${conversion.toFixed(2)}%`, delta: pctChange(conversion, prevConversion) },
    };
  }, [series, daily]);

  const spark = (key: "revenue" | "orders" | "newUsers") => series.map((m) => m[key]);
  const topProducts = React.useMemo(
    () => [...productRows].sort((a, b) => b.sold - a.sold).slice(0, 5),
    [productRows],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total Revenue"
          value={kpis.revenue.value}
          delta={kpis.revenue.delta}
          icon={DollarSign}
          spark={spark("revenue")}
          sparkColor={CHART_COLORS.primary}
        />
        <KpiCard
          title="Active Users"
          value={kpis.users.value}
          delta={kpis.users.delta}
          icon={Users}
          spark={spark("newUsers")}
          sparkColor={CHART_COLORS.emerald}
        />
        <KpiCard
          title="Orders"
          value={kpis.orders.value}
          delta={kpis.orders.delta}
          icon={ShoppingCart}
          spark={spark("orders")}
          sparkColor={CHART_COLORS.amber}
        />
        <KpiCard
          title="Conversion Rate"
          value={kpis.conversion.value}
          delta={kpis.conversion.delta}
          icon={TrendingUp}
          spark={series.map((m) => (m.orders / 2600) * 100)}
          sparkColor={CHART_COLORS.violet}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard
          title="Revenue overview"
          description="Revenue vs expenses, last 12 months"
          className="lg:col-span-2"
        >
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colors.grid} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: colors.tick, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: colors.tick, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${compact.format(v)}`}
                  width={64}
                />
                <Tooltip
                  content={<ChartTooltip formatter={(v) => usd.format(Number(v))} />}
                  cursor={{ stroke: colors.grid }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke={CHART_COLORS.primary}
                  strokeWidth={2}
                  fill={CHART_COLORS.primary}
                  fillOpacity={0.14}
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke={CHART_COLORS.emerald}
                  strokeWidth={2}
                  fill={CHART_COLORS.emerald}
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full" style={{ background: CHART_COLORS.primary }} />
              Revenue
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full" style={{ background: CHART_COLORS.emerald }} />
              Expenses
            </span>
          </div>
        </ChartCard>

        <ChartCard title="Traffic sources" description="Sessions by channel, last 30 days">
          <div className="relative h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} />
                <Pie
                  data={sources}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {sources.map((entry, i) => (
                    <Cell key={entry.name} fill={DONUT_COLORS[i % DONUT_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold">100%</span>
              <span className="text-xs text-muted-foreground">of sessions</span>
            </div>
          </div>
          <ul className="mt-2 space-y-2">
            {sources.map((s, i) => (
              <li key={s.name} className="flex items-center gap-2 text-sm">
                <span className="size-2.5 rounded-full" style={{ background: DONUT_COLORS[i % DONUT_COLORS.length] }} />
                <span className="flex-1 text-muted-foreground">{s.name}</span>
                <span className="font-medium">{s.value}%</span>
              </li>
            ))}
          </ul>
        </ChartCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard title="Sales by channel" description="Revenue share across sales channels" className="lg:col-span-1">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channels} layout="vertical" margin={{ top: 4, right: 12, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={colors.grid} />
                <XAxis
                  type="number"
                  tick={{ fill: colors.tick, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${compact.format(v)}`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: colors.tick, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={92}
                />
                <Tooltip
                  content={<ChartTooltip formatter={(v) => usd.format(Number(v))} />}
                  cursor={{ fill: colors.cursor }}
                />
                <Bar dataKey="value" name="Sales" radius={[0, 6, 6, 0]} barSize={22}>
                  {channels.map((_, i) => (
                    <Cell key={i} fill={DONUT_COLORS[i % DONUT_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Top products"
          description="Best sellers by units sold"
          className="lg:col-span-2"
          contentClassName="space-y-4"
        >
          {topProducts.map((p, i) => (
            <div key={p.id} className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold text-muted-foreground">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.category} · {integer.format(p.sold)} sold · ★ {p.rating.toFixed(1)}
                </p>
              </div>
              <span className="text-sm font-semibold">{usdPrecise.format(p.price)}</span>
            </div>
          ))}
        </ChartCard>
      </div>

      <ChartCard
        title="Recent orders"
        description="Latest orders across all channels"
        contentClassName="pt-4"
      >
        <DataTable
          columns={orderColumns}
          data={orderRows}
          searchPlaceholder="Search orders, customers or products…"
          filter={{ label: "status", options: ["Paid", "Pending", "Refunded", "Failed"], getValue: (r) => r.status }}
          pageSize={8}
          detailTitle={(r) => `Order ${r.id}`}
          renderDetail={(r) => (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Customer</dt>
                <dd className="font-medium">{r.customer}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Product</dt>
                <dd className="font-medium">{r.product}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Date</dt>
                <dd className="font-medium">{r.date}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Payment</dt>
                <dd className="font-medium">{r.payment}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Amount</dt>
                <dd className="font-medium">{usdPrecise.format(r.amount)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Status</dt>
                <dd>
                  <Badge variant={statusVariant[r.status]}>{r.status}</Badge>
                </dd>
              </div>
            </dl>
          )}
        />
      </ChartCard>
    </div>
  );
}
