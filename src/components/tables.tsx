/**
 * Shared data-table column definitions + detail renderers.
 *
 * The same definitions power the tables embedded in the dashboards
 * (/ecommerce, /saas) and the dedicated full pages (/orders, /products,
 * /customers, /users), so a column change only has to be made once.
 *
 * All rows come from the deterministic mock-data layer; nothing here talks
 * to a server.
 */

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { DataTableColumn } from "@/components/data-table";
import { integer, usd, usdPrecise } from "@/lib/format";
import type { Customer, Order, Product, SaasUser } from "@/lib/mock-data";

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export const orderStatusVariant: Record<
  Order["status"],
  "success" | "warning" | "destructive" | "secondary"
> = {
  Paid: "success",
  Pending: "warning",
  Refunded: "secondary",
  Failed: "destructive",
};

export const orderColumns: DataTableColumn<Order>[] = [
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
    key: "payment",
    header: "Payment",
    render: (r) => r.payment,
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
    render: (r) => <Badge variant={orderStatusVariant[r.status]}>{r.status}</Badge>,
  },
];

export function OrderDetail({ order }: { order: Order }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
      <div>
        <dt className="text-xs text-muted-foreground">Customer</dt>
        <dd className="font-medium">{order.customer}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Product</dt>
        <dd className="font-medium">{order.product}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Date</dt>
        <dd className="font-medium">{order.date}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Payment</dt>
        <dd className="font-medium">{order.payment}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Amount</dt>
        <dd className="font-medium">{usdPrecise.format(order.amount)}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Status</dt>
        <dd>
          <Badge variant={orderStatusVariant[order.status]}>{order.status}</Badge>
        </dd>
      </div>
    </dl>
  );
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export const productColumns: DataTableColumn<Product>[] = [
  {
    key: "name",
    header: "Product",
    sortable: true,
    sortValue: (r) => r.name,
    render: (r) => (
      <span>
        <span className="block font-medium">{r.name}</span>
        <span className="text-xs text-muted-foreground">{r.sku}</span>
      </span>
    ),
  },
  {
    key: "category",
    header: "Category",
    sortable: true,
    sortValue: (r) => r.category,
    render: (r) => r.category,
  },
  {
    key: "price",
    header: "Price",
    sortable: true,
    sortValue: (r) => r.price,
    className: "text-right",
    render: (r) => usdPrecise.format(r.price),
  },
  {
    key: "stock",
    header: "Stock",
    sortable: true,
    sortValue: (r) => r.stock,
    className: "text-right",
    render: (r) =>
      r.stock < 10 ? (
        <Badge variant="warning">Low · {r.stock}</Badge>
      ) : (
        <span className="font-medium">{integer.format(r.stock)}</span>
      ),
  },
  {
    key: "sold",
    header: "Sold",
    sortable: true,
    sortValue: (r) => r.sold,
    className: "text-right",
    render: (r) => integer.format(r.sold),
  },
  {
    key: "rating",
    header: "Rating",
    sortable: true,
    sortValue: (r) => r.rating,
    className: "text-right",
    render: (r) => `★ ${r.rating.toFixed(1)}`,
  },
];

export function ProductDetail({ product }: { product: Product }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
      <div>
        <dt className="text-xs text-muted-foreground">SKU</dt>
        <dd className="font-medium">{product.sku}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Category</dt>
        <dd className="font-medium">{product.category}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Price</dt>
        <dd className="font-medium">{usdPrecise.format(product.price)}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Rating</dt>
        <dd className="font-medium">★ {product.rating.toFixed(1)} / 5</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">In stock</dt>
        <dd className="font-medium">{integer.format(product.stock)} units</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Units sold</dt>
        <dd className="font-medium">{integer.format(product.sold)}</dd>
      </div>
    </dl>
  );
}

// ---------------------------------------------------------------------------
// Customers
// ---------------------------------------------------------------------------

export const customerColumns: DataTableColumn<Customer>[] = [
  {
    key: "name",
    header: "Customer",
    sortable: true,
    sortValue: (r) => r.name,
    render: (r) => (
      <span className="flex items-center gap-2.5">
        <Avatar name={r.name} size="sm" />
        <span>
          <span className="block font-medium">{r.name}</span>
          <span className="text-xs text-muted-foreground">{r.email}</span>
        </span>
      </span>
    ),
  },
  {
    key: "company",
    header: "Company",
    sortable: true,
    sortValue: (r) => r.company,
    render: (r) => r.company,
  },
  {
    key: "country",
    header: "Country",
    sortable: true,
    sortValue: (r) => r.country,
    render: (r) => r.country,
  },
  {
    key: "orders",
    header: "Orders",
    sortable: true,
    sortValue: (r) => r.orders,
    className: "text-right",
    render: (r) => integer.format(r.orders),
  },
  {
    key: "spent",
    header: "Total spent",
    sortable: true,
    sortValue: (r) => r.spent,
    className: "text-right",
    render: (r) => <span className="font-medium">{usd.format(r.spent)}</span>,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => (
      <Badge variant={r.status === "Active" ? "success" : "secondary"}>{r.status}</Badge>
    ),
  },
];

export function CustomerDetail({ customer }: { customer: Customer }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
      <div>
        <dt className="text-xs text-muted-foreground">Email</dt>
        <dd className="break-all font-medium">{customer.email}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Company</dt>
        <dd className="font-medium">{customer.company}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Country</dt>
        <dd className="font-medium">{customer.country}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Orders</dt>
        <dd className="font-medium">{integer.format(customer.orders)}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Total spent</dt>
        <dd className="font-medium">{usd.format(customer.spent)}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Status</dt>
        <dd>
          <Badge variant={customer.status === "Active" ? "success" : "secondary"}>
            {customer.status}
          </Badge>
        </dd>
      </div>
    </dl>
  );
}

// ---------------------------------------------------------------------------
// Users (SaaS / CRM) — roles: Admin / Manager / Viewer
// ---------------------------------------------------------------------------

export const userRoleVariant: Record<SaasUser["role"], "default" | "secondary" | "outline"> = {
  Admin: "default",
  Manager: "secondary",
  Viewer: "outline",
};

export const userStatusVariant: Record<SaasUser["status"], "success" | "warning" | "destructive"> = {
  Active: "success",
  Invited: "warning",
  Suspended: "destructive",
};

export const userColumns: DataTableColumn<SaasUser>[] = [
  {
    key: "name",
    header: "User",
    sortable: true,
    sortValue: (r) => r.name,
    render: (r) => (
      <span className="flex items-center gap-2.5">
        <Avatar name={r.name} size="sm" />
        <span>
          <span className="block font-medium">{r.name}</span>
          <span className="text-xs text-muted-foreground">{r.email}</span>
        </span>
      </span>
    ),
  },
  {
    key: "role",
    header: "Role",
    render: (r) => <Badge variant={userRoleVariant[r.role]}>{r.role}</Badge>,
  },
  {
    key: "plan",
    header: "Plan",
    sortable: true,
    sortValue: (r) => r.plan,
    render: (r) => r.plan,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <Badge variant={userStatusVariant[r.status]}>{r.status}</Badge>,
  },
  {
    key: "lastActive",
    header: "Last active",
    sortable: true,
    sortValue: (r) => new Date(r.lastActive).getTime(),
    render: (r) => r.lastActive,
  },
  {
    key: "joined",
    header: "Joined",
    sortable: true,
    sortValue: (r) => new Date(r.joined).getTime(),
    render: (r) => r.joined,
  },
];

export function UserDetail({ user }: { user: SaasUser }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
      <div>
        <dt className="text-xs text-muted-foreground">Email</dt>
        <dd className="break-all font-medium">{user.email}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Role</dt>
        <dd>
          <Badge variant={userRoleVariant[user.role]}>{user.role}</Badge>
        </dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Plan</dt>
        <dd className="font-medium">{user.plan}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Status</dt>
        <dd>
          <Badge variant={userStatusVariant[user.status]}>{user.status}</Badge>
        </dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Joined</dt>
        <dd className="font-medium">{user.joined}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Last active</dt>
        <dd className="font-medium">{user.lastActive}</dd>
      </div>
    </dl>
  );
}
