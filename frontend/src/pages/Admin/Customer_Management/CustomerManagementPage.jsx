
import { useEffect, useMemo, useState } from "react";
import {
  UtensilsCrossed,
  Search,
  Bell,
  LayoutDashboard,
  ClipboardList,
  Soup,
  CreditCard,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  Download,
  ChevronRight,
  ChevronDown,
  X,
  Mail,
  Phone,
  MapPin,
  Clock,
  RefreshCw,
  Building2,
  BadgeCheck,
  AlertTriangle,
  Menu,
  MoreVertical,
} from "lucide-react";

import api from "../../../services/api.js";

const BRAND = "#A8350A";

const statusStyle = {
  Pending: "bg-yellow-100 text-yellow-800",
  Preparing: "bg-orange-100 text-orange-800",
  Ready: "bg-green-100 text-green-800",
  Completed: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-red-100 text-red-800",
};

const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl border border-orange-100 bg-white ${className}`}>
    {children}
  </div>
);

const getInitials = (name = "Customer") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const formatCurrency = (amount = 0) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function Avatar({ name, size = "h-12 w-12" }) {
  return (
    <div
      className={`${size} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-300 to-orange-700 font-bold text-white ring-2 ring-orange-100`}
    >
      {getInitials(name)}
    </div>
  );
}

function Sidebar() {
  const nav = [
    [LayoutDashboard, "Overview"],
    [ClipboardList, "Orders"],
    [Soup, "Food Items"],
    [CreditCard, "Payments"],
    [Users, "Customers"],
    [BarChart3, "Analytics"],
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-[250px] shrink-0 flex-col border-r border-orange-100 bg-[#FFF6EF] lg:flex">
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-600 text-white">
          <UtensilsCrossed size={22} />
        </div>
        <div>
          <h2 className="font-bold" style={{ color: BRAND }}>
            Tap2Eat Admin
          </h2>
          <p className="text-xs text-stone-500">Campus Operations</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2 px-4">
        {nav.map(([Icon, label]) => {
          const active = label === "Customers";

          return (
            <div
              key={label}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${
                active
                  ? "border border-orange-200 bg-orange-100 font-semibold"
                  : "text-stone-700"
              }`}
              style={active ? { color: BRAND } : undefined}
            >
              <Icon size={18} />
              {label}
            </div>
          );
        })}
      </nav>

      <div className="space-y-4 p-4 text-sm text-stone-600">
        <div className="flex items-center gap-2">
          <Settings size={16} /> Settings
        </div>
        <div className="flex items-center gap-2">
          <HelpCircle size={16} /> Support
        </div>
      </div>
    </aside>
  );
}

function CustomerTable({ customers, selected, onSelect }) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="bg-orange-50 text-xs text-stone-600">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Email & Phone</th>
              <th className="p-4">Account</th>
              <th className="p-4">Orders</th>
              <th className="p-4">Total Spend</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-orange-100">
            {customers.map((customer) => (
              <tr
                key={customer.id}
                onClick={() => onSelect(customer.id)}
                className={`cursor-pointer transition hover:bg-orange-50 ${
                  selected === customer.id ? "bg-orange-50" : ""
                }`}
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={customer.name} />
                    <div>
                      <p className="font-semibold">{customer.name}</p>
                      <p className="text-xs text-stone-500">
                        {customer.roll}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="p-4">
                  <p>{customer.email}</p>
                  <p className="text-xs text-stone-500">{customer.phone}</p>
                </td>

                <td className="p-4">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    {customer.role || "Customer"}
                  </span>
                </td>

                <td className="p-4 font-semibold">{customer.orders}</td>

                <td className="p-4 font-semibold" style={{ color: BRAND }}>
                  {formatCurrency(customer.spend)}
                </td>
              </tr>
            ))}

            {customers.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-stone-500">
                  No customers match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function DetailPanel({ customer, onClose }) {
  if (!customer) return null;

  return (
    <aside className="hidden w-[380px] shrink-0 border-l border-orange-100 bg-white lg:block">
      <div className="sticky top-0 max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between border-b border-orange-100 bg-orange-50 p-5">
          <h2 className="flex items-center gap-2 font-bold">
            <Users size={18} style={{ color: BRAND }} />
            Customer Details
          </h2>

          <button onClick={onClose} aria-label="Close details">
            <X size={19} />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Avatar name={customer.name} size="h-16 w-16" />
              <div className="min-w-0">
                <h3 className="text-lg font-bold">{customer.name}</h3>
                <p className="text-xs text-stone-500">
                  {customer.role || "Customer"}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-green-700">
                  <BadgeCheck size={13} /> Registered account
                </span>
              </div>
            </div>
          </Card>

          <Card className="space-y-4 p-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 text-orange-700" />
              <div className="min-w-0">
                <p className="text-xs text-stone-500">Email</p>
                <p className="break-all font-medium">{customer.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 text-orange-700" />
              <div>
                <p className="text-xs text-stone-500">Phone</p>
                <p className="font-medium">{customer.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 text-orange-700" />
              <div>
                <p className="text-xs text-stone-500">Delivery address</p>
                <p className="font-medium">
                  {customer.latestAddress || "Not available"}
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4">
              <p className="text-xs text-stone-500">Total Orders</p>
              <p className="mt-1 text-2xl font-bold">{customer.orders}</p>
            </Card>

            <Card className="p-4">
              <p className="text-xs text-stone-500">Total Spend</p>
              <p className="mt-1 text-xl font-bold" style={{ color: BRAND }}>
                {formatCurrency(customer.spend)}
              </p>
            </Card>

            <Card className="col-span-2 p-4">
              <p className="text-xs text-stone-500">Average Order Value</p>
              <p className="mt-1 text-xl font-bold">
                {formatCurrency(customer.avg)}
              </p>
            </Card>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-bold">
                <ClipboardList size={17} style={{ color: BRAND }} />
                Recent Orders
              </h3>
              <span className="text-xs text-stone-500">
                {customer.orders} total
              </span>
            </div>

            {customer.history.length === 0 && (
              <p className="rounded-xl bg-orange-50 p-4 text-sm text-stone-500">
                This customer has not placed any orders yet.
              </p>
            )}

            <div className="space-y-3">
              {customer.history.map((order) => (
                <Card key={order.id} className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold" style={{ color: BRAND }}>
                        #{order.orderNumber}
                      </p>
                      <p className="mt-1 text-sm font-medium">
                        {order.items}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${
                        statusStyle[order.status] ||
                        "bg-stone-100 text-stone-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-orange-100 pt-2">
                    <span className="text-[11px] text-stone-500">
                      {formatDate(order.createdAt)}
                    </span>
                    <b className="text-sm">{formatCurrency(order.amount)}</b>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function MobileCustomerCard({ customer, onSelect }) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <Avatar name={customer.name} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{customer.name}</p>
          <p className="truncate text-xs text-stone-500">{customer.email}</p>
          <p className="text-xs text-stone-500">{customer.phone}</p>
        </div>
        <MoreVertical size={18} className="text-stone-500" />
      </div>

      <div className="mt-4 grid grid-cols-3 divide-x divide-orange-100 rounded-xl border border-orange-100 bg-orange-50 py-3 text-center">
        <div>
          <p className="text-[10px] text-stone-500">ORDERS</p>
          <p className="font-bold">{customer.orders}</p>
        </div>
        <div>
          <p className="text-[10px] text-stone-500">SPEND</p>
          <p className="text-sm font-bold" style={{ color: BRAND }}>
            {formatCurrency(customer.spend)}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-stone-500">ROLE</p>
          <p className="text-xs font-bold">{customer.role || "User"}</p>
        </div>
      </div>

      <button
        onClick={() => onSelect(customer.id)}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 py-3 text-sm font-semibold text-white"
      >
        View Details <ChevronRight size={16} />
      </button>
    </Card>
  );
}

export default function ManageCustomers() {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileDetails, setMobileDetails] = useState(false);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const [usersResponse, ordersResponse] = await Promise.all([
        api.get("/profile/getAllUsers"),
        api.get("/orders/admin/all"),
      ]);

      const users = usersResponse.data?.data || [];
      const allOrders = ordersResponse.data?.data || [];

      if (!Array.isArray(users) || !Array.isArray(allOrders)) {
        throw new Error("Unexpected API response. Check your backend response.");
      }

      setOrders(allOrders);

      const formattedCustomers = users
        .filter((user) => user.role !== "admin")
        .map((user) => {
          const userOrders = allOrders.filter((order) => {
            const orderUserId =
              typeof order.user === "object"
                ? order.user?._id
                : order.user;

            return String(orderUserId) === String(user._id);
          });

          const spend = userOrders.reduce(
            (total, order) => total + Number(order.totalAmount || 0),
            0
          );

          const history = userOrders.slice(0, 5).map((order) => ({
            id: order._id,
            orderNumber: order.orderNumber || order._id,
            items: (order.items || [])
              .map((item) => {
                const foodName =
                  typeof item.food === "object"
                    ? item.food?.name
                    : "Food item";

                return `${item.quantity}x ${foodName || "Food item"}`;
              })
              .join(", "),
            amount: order.totalAmount,
            status: order.status,
            createdAt: order.createdAt,
          }));

          const latestOrder = userOrders[0];

          return {
            id: user._id,
            name: user.fullName || "Unnamed Customer",
            email: user.email || "Not provided",
            phone: user.phone || "Not provided",
            role: user.role || "user",
            roll: user.rollNumber || user.studentId || "Customer",
            orders: userOrders.length,
            spend,
            avg: userOrders.length ? spend / userOrders.length : 0,
            history,
            latestAddress: latestOrder?.deliveryAddress || "",
          };
        });

      setCustomers(formattedCustomers);

      setSelected((previous) => {
        if (
          previous &&
          formattedCustomers.some((customer) => customer.id === previous)
        ) {
          return previous;
        }

        return formattedCustomers[0]?.id || null;
      });
    } catch (err) {
      console.error("Fetch customers error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to fetch customers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return customers;

    return customers.filter((customer) =>
      [
        customer.name,
        customer.email,
        customer.phone,
        customer.roll,
      ].some((value) => String(value || "").toLowerCase().includes(query))
    );
  }, [customers, search]);

  const current =
    customers.find((customer) => customer.id === selected) || null;

  const totalSpend = customers.reduce(
    (sum, customer) => sum + customer.spend,
    0
  );

  const totalOrders = orders.length;

  const activeOrders = orders.filter((order) =>
    ["Pending", "Preparing", "Ready"].includes(order.status)
  ).length;

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] text-stone-900">
      {/* <Sidebar /> */}

      <div className="min-w-0 flex-1">
        {/* Topbar */}
        {/* <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:px-6">
          <Menu className="lg:hidden" size={21} />

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-white lg:hidden">
            <UtensilsCrossed size={18} />
          </div>

          <div className="font-bold lg:hidden" style={{ color: BRAND }}>
            Tap2Eat Admin
          </div>

          <div className="hidden flex-1 items-center gap-2 text-sm text-stone-500 lg:flex">
            <Building2 size={16} />
            Campus Operations
          </div>

          <button
            onClick={fetchCustomers}
            disabled={loading}
            className="ml-auto flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-3 py-2 text-xs font-semibold sm:text-sm"
            style={{ color: BRAND }}
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <Bell size={19} className="text-stone-600" />
        </header> */}

        <main className="w-full">
          <div className="mb-6">
            <p className="text-xs text-stone-500">
              Admin <span className="mx-1">/</span> Customer
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold lg:text-4xl">
                  Manage Customers
                </h1>
                <p className="mt-2 text-sm text-stone-600">
                  View registered customers, their orders, and spending.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-stone-500">
                <Clock size={14} />
                {loading ? "Updating..." : "Live backend data"}
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <span>{error}</span>
              <button
                onClick={fetchCustomers}
                className="font-semibold underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* Statistics */}
          <section className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[
              {
                label: "Total Customers",
                value: customers.length.toLocaleString("en-IN"),
                Icon: Users,
              },
              {
                label: "Total Orders",
                value: totalOrders.toLocaleString("en-IN"),
                Icon: ClipboardList,
              },
              {
                label: "Active Orders",
                value: activeOrders.toLocaleString("en-IN"),
                Icon: Soup,
              },
              {
                label: "Total Revenue",
                value: formatCurrency(totalSpend),
                Icon: CreditCard,
              },
            ].map(({ label, value, Icon }) => (
              <Card key={label} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-stone-600">{label}</p>
                  <span className="rounded-lg bg-orange-100 p-2" style={{ color: BRAND }}>
                    <Icon size={17} />
                  </span>
                </div>
                <p className="mt-3 text-xl font-bold sm:text-2xl">{value}</p>
              </Card>
            ))}
          </section>

          {/* Search */}
          <Card className="mb-5 p-3">
            <div className="flex items-center gap-3">
              <Search size={18} className="text-stone-500" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by customer name, email, or phone..."
                className="w-full bg-transparent py-2 text-sm outline-none"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={17} className="text-stone-500" />
                </button>
              )}
            </div>
          </Card>

          {loading ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center">
              <RefreshCw
                size={30}
                className="animate-spin text-orange-600"
              />
              <p className="mt-3 text-sm text-stone-500">
                Loading customers...
              </p>
            </div>
          ) : !error && customers.length === 0 ? (
            <Card className="p-10 text-center">
              <Users size={40} className="mx-auto text-stone-400" />
              <h3 className="mt-3 font-bold">No customers found</h3>
              <p className="mt-1 text-sm text-stone-500">
                Registered users will appear here.
              </p>
            </Card>
          ) : (
            <>
              {/* Desktop */}
              <div className="hidden gap-5 lg:flex">
                <div className="min-w-0 flex-1">
                  <CustomerTable
                    customers={filteredCustomers}
                    selected={selected}
                    onSelect={setSelected}
                  />
                </div>

                <DetailPanel
                  customer={current}
                  onClose={() => setSelected(null)}
                />
              </div>

              {/* Mobile */}
              <div className="space-y-3 lg:hidden">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    Customers ({filteredCustomers.length})
                  </p>
                  <span className="text-xs text-stone-500">
                    Latest registrations
                  </span>
                </div>

                {filteredCustomers.map((customer) => (
                  <MobileCustomerCard
                    key={customer.id}
                    customer={customer}
                    onSelect={(id) => {
                      setSelected(id);
                      setMobileDetails(true);
                    }}
                  />
                ))}

                {filteredCustomers.length === 0 && (
                  <Card className="p-8 text-center text-sm text-stone-500">
                    No matching customers.
                  </Card>
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Mobile customer detail sheet */}
      {mobileDetails && current && (
        <div
          className="fixed inset-0 z-40 flex items-end bg-black/40 lg:hidden"
          onClick={() => setMobileDetails(false)}
        >
          <div
            className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-orange-100 bg-white p-4">
              <h2 className="font-bold">Customer Details</h2>
              <button
                onClick={() => setMobileDetails(false)}
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-3">
                <Avatar name={current.name} size="h-14 w-14" />
                <div>
                  <h3 className="font-bold">{current.name}</h3>
                  <p className="text-xs text-stone-500">{current.email}</p>
                  <p className="text-xs text-stone-500">{current.phone}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <Card className="p-3">
                  <p className="text-[10px] text-stone-500">ORDERS</p>
                  <p className="font-bold">{current.orders}</p>
                </Card>
                <Card className="p-3">
                  <p className="text-[10px] text-stone-500">SPEND</p>
                  <p className="text-sm font-bold">
                    {formatCurrency(current.spend)}
                  </p>
                </Card>
                <Card className="p-3">
                  <p className="text-[10px] text-stone-500">AVG ORDER</p>
                  <p className="text-sm font-bold">
                    {formatCurrency(current.avg)}
                  </p>
                </Card>
              </div>

              <h3 className="mb-3 mt-5 font-bold">Recent Orders</h3>

              {current.history.length === 0 ? (
                <p className="text-sm text-stone-500">
                  No orders placed yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {current.history.map((order) => (
                    <Card key={order.id} className="p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold">
                          #{order.orderNumber}
                        </p>
                        <span
                          className={`rounded-full px-2 py-1 text-[10px] ${
                            statusStyle[order.status] ||
                            "bg-stone-100 text-stone-700"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-2 text-sm">{order.items}</p>
                      <div className="mt-2 flex justify-between text-xs">
                        <span className="text-stone-500">
                          {formatDate(order.createdAt)}
                        </span>
                        <b>{formatCurrency(order.amount)}</b>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
