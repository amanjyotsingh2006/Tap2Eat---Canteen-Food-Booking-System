import { useEffect, useState } from "react";
import api from "../../../services/api.js";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  UtensilsCrossed, Bell, Plus, Calendar, ChevronDown, Download, RefreshCw,
  LayoutDashboard, ClipboardList, Soup, Shapes, Users, Star, Wallet, Store, Settings,
  LogOut, ArrowRight, Menu, SlidersHorizontal, ShoppingBag, Hourglass, Banknote,
  Phone, PauseCircle, ScanLine, Home, Compass, Heart, User, TrendingUp,
} from "lucide-react";

const BRAND = "#B93A0B";
const ORANGE = "#EA6A12";

const formatCurrency = (amount = 0) =>
  `₹${Number(amount).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const getStatusTone = (status) => {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-800";
    case "Preparing":
      return "bg-orange-100 text-orange-800";
    case "Ready":
      return "bg-purple-100 text-purple-800";
    case "Cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-amber-100 text-amber-800";
  }
};

const stats = [
  { label: "TOTAL ORDERS", value: "1,428", chip: "+14.2%", mChip: "+14%", sub: "vs. yesterday (1,250 tokens)", mSub: "vs yesterday (1,252)", icon: ClipboardList, bar: "#EA6A12" },
  { label: "PENDING ORDERS", value: "34", chip: "Requires Attention", mChip: "LIVE QUEUE", sub: "Kitchen queues: 22 North, 12 South", mSub: "in prep • Avg turnaround: 6.4m", icon: Hourglass, bar: "#B93A0B", warn: true },
  { label: "TOTAL REVENUE", value: "₹1,84,350", chip: "+18.5%", mChip: "+18.5%", sub: "Peak revenue velocity during lunch", mSub: "Target: ₹2,10,000", icon: Banknote, bar: "#B93A0B" },
  { label: "TOTAL CUSTOMERS", value: "3,890", chip: "+120", mChip: "+120 today", sub: "Active student diners registered", mSub: "84% Student Wallets", icon: Users, bar: "#7A5A12" },
];

const orderStats = [
  ["Completed", 78, "1,114", "#16A34A"],
  ["Preparing", 12, "171", "#F97316"],
  ["Pending Queue", 6, "86", "#7A5A12"],
  ["Cancelled / Refunded", 4, "57", "#DC2626"],
];

const orders = [
  { token: "B-42", id: "T2E-89241", name: "Arjun Kumar", item: "Crispy Masala Dosa", qty: 2, amt: "331.80", where: "North Canteen #2 • 3m ago", status: "Preparing", tone: "bg-orange-100 text-orange-800", tokenTone: "bg-orange-50 text-orange-800 border-orange-200", actions: ["Call Counter", "Manage"] },
  { token: "A-19", id: "T2E-89239", name: "Sneha Patel", item: "Hyderabadi Biryani", qty: 1, amt: "180.00", where: "South Food Court • 8m ago", status: "Ready for Pickup", tone: "bg-purple-100 text-purple-800", tokenTone: "bg-purple-50 text-purple-800 border-purple-200", actions: ["Notify Student via SMS"] },
  { token: "C-08", id: "T2E-89235", name: "Rahul Verma", item: "Cold Coffee & French Fries", qty: 1, amt: "130.00", where: "Central Cafe • Picked up 12m ago", status: "Completed", tone: "bg-green-100 text-green-800", tokenTone: "bg-stone-50 text-stone-700 border-stone-200", actions: [] },
];

const popular = [
  ["Crispy Masala Dosa", "420 orders today", "₹69,720", "+22%", "from-amber-200 to-amber-500"],
  ["Hyderabadi Dum Biryani", "285 orders today", "₹51,300", "+15%", "from-orange-300 to-red-500"],
  ["Cold Coffee Combo", "210 orders today", "₹27,300", "+9%", "from-stone-300 to-amber-700"],
];

const Thumb = ({ g, className = "h-12 w-12" }) => (
  <div className={`${className} shrink-0 rounded-lg bg-gradient-to-br ${g}`} />
);

const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl border border-orange-100 bg-white ${className}`}>{children}</div>
);

/* ---------- Revenue chart (shared) ---------- */
function RevenueChart({ className = "" }) {
  const line = "M0,150 C40,148 80,135 110,110 C140,80 150,45 175,40 C195,38 205,60 225,100 C240,125 255,125 275,115 C295,105 305,85 330,85 C355,85 365,110 385,128 C400,140 410,150 420,152";
  return (
    <svg viewBox="0 0 420 170" preserveAspectRatio="none" className={className}>
      <defs>
        <linearGradient id="rv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BRAND} stopOpacity=".25" />
          <stop offset="1" stopColor={BRAND} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[40, 90, 140].map((y) => (
        <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="#e7e5e4" strokeDasharray="3 4" />
      ))}
      <path d={`${line} L420,170 L0,170 Z`} fill="url(#rv)" />
      <path d={line} fill="none" stroke={BRAND} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      <circle cx="175" cy="40" r="4" fill="#fff" stroke={BRAND} strokeWidth="2" />
      <circle cx="330" cy="85" r="4" fill="#fff" stroke={ORANGE} strokeWidth="2" />
    </svg>
  );
}

/* ---------- Desktop sidebar ---------- */
function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear authentication data
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    // Redirect to login page
    navigate("/login", { replace: true });
  };


  const main = [
    [LayoutDashboard, "Dashboard", "/admin/dashboard"],
    [ClipboardList, "Orders", "/admin/orders"],
    [Soup, "Food Items", "/admin/foods"],
    [Shapes, "Categories", "/admin/categories"],
    [Users, "Customers", "/admin/customers"],
    [Star, "Reviews", "/admin/reviews"],
    [Wallet, "Payments", "/admin/payments"],
    [Bell, "Notifications", "/admin/notifications"],
  ];

  const Item = ([Icon, label, path, badge]) => (
    <NavLink
      key={label}
      to={path}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] transition ${isActive
          ? "border-l-4 bg-orange-50 font-semibold"
          : "text-stone-700 hover:bg-orange-50"
        }`
      }
      style={({ isActive }) =>
        isActive
          ? { color: BRAND, borderColor: BRAND }
          : undefined
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={19} />

          <span className="flex-1">{label}</span>

          {isActive && (
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: BRAND }}
            />
          )}

          {badge && (
            <span
              className={`text-xs ${badge === "5"
                ? "flex h-6 w-6 items-center justify-center rounded-full text-white"
                : badge.includes("New")
                  ? "rounded-full bg-orange-100 px-2 py-0.5 font-semibold"
                  : "text-stone-500"
                }`}
              style={
                badge === "5"
                  ? { background: BRAND }
                  : badge.includes("New")
                    ? { color: BRAND }
                    : undefined
              }
            >
              {badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );

  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-orange-100 bg-white lg:flex">

      {/* Logo */}
      <Link
        to="/admin/dashboard"
        className="flex items-center gap-3 border-b border-orange-100 px-6 py-5"
      >
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
          style={{ background: BRAND }}
        >
          <UtensilsCrossed size={22} />
        </div>

        <div>
          <div
            className="text-xl font-bold leading-none"
            style={{ color: BRAND }}
          >
            Tap2Eat
          </div>

          <div
            className="mt-1 rounded bg-orange-100 px-1.5 text-[9px] font-semibold tracking-wider"
            style={{ color: BRAND }}
          >
            ADMIN PORTAL
          </div>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">

        <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-stone-500">
          OPERATION CENTER
        </div>

        {main.map((item) => Item(item))}

      </nav>

      {/* Admin Profile */}
      <div className="flex items-center justify-between border-t border-orange-100 p-4">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
          <Link to={"/admin/profile"}>
            <div className="min-w-0 flex-1 text-sm leading-tight">
              <div className="font-semibold">Admin</div>
              <div className="text-xs text-stone-500">
                Administrator
              </div>
            </div>
          </Link>
        </div>
        <div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg p-2 text-stone-600 transition hover:bg-red-50 hover:text-red-600"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

    </aside>
  );
}


function DesktopTopbar() {
  return (
    <div className="sticky top-0 z-10 hidden items-center gap-3 border-b border-orange-100 bg-[#FFFAF6]/95 px-8 py-2.5 backdrop-blur lg:flex">

      <div className="flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-orange-500" /> Kitchens Active: <b className="font-medium">North Canteen & South Court</b></div>
      <div className="ml-auto flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm">
          <Calendar size={15} style={{ color: BRAND }} />
          Today, {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          })}
        </button>
        <Link to={"/admin/add-food"}><button className="flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white" style={{ background: BRAND }}><Plus size={18} /> Add Food Item</button></Link>
        <Link to={"/admin/notifications"}> <Bell size={20} /> </Link>
        <Link to={"/admin/profile"} className="flex items-center justify-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
          <ChevronDown size={14} />
        </Link>
      </div>
    </div>
  );
}

/* ---------- Mobile pieces ---------- */
function MobileHeader() {
  return (
    <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:hidden">
      <Menu size={22} />
      <div className="flex items-center gap-1.5 text-xl font-bold" style={{ color: BRAND }}>
        Tap2Eat <span className="rounded border border-orange-200 bg-orange-50 px-1.5 text-[10px] font-semibold">ADMIN</span>
      </div>
    </div>
  );
}

function MobileBottomNav() {
  const tabs = [[Home, "Home", true], [Compass, "Explore"], [Heart, "Favourites"], [ClipboardList, "Orders"], [User, "Profile"]];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-orange-100 bg-white px-2 py-2 text-[11px] lg:hidden">
      {tabs.map(([Icon, label, on]) => (
        <div key={label} className={`flex flex-col items-center gap-0.5 py-1 ${on ? "rounded-full text-white" : "text-stone-700"}`} style={on ? { background: BRAND } : undefined}>
          <Icon size={18} />{label}
        </div>
      ))}
    </nav>
  );
}

/* ---------- Page ---------- */
export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [dashboardData, setDashboardData] = useState({});
  const [recentOrders, setRecentOrders] = useState([]);
  const [topFoods, setTopFoods] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [revenueChartData, setRevenueChartData] = useState([]);
  const [revenuePeriod, setRevenuePeriod] = useState("hourly");

  const loadDashboard = async () => {
    try {
      setError("");

      const [dashboardResponse, revenueResponse, ordersResponse, foodsResponse] =
        await Promise.all([
          api.get("/adminDashboard/"),
          api.get(`/adminDashboard/revenue?period=${revenuePeriod}`),
          api.get("/adminDashboard/recent-orders"),
          api.get("/adminDashboard/top-foods"),
        ]);

      const dashboard = dashboardResponse.data?.data || {};
      const revenueData = revenueResponse.data?.data || {};

      setDashboardData({
        ...dashboard,
        revenue: revenueData.totalRevenue ?? dashboard.revenue ?? 0,
      });

      setRevenueChartData(revenueData.chartData || []);
      setRecentOrders(ordersResponse.data?.data || []);
      setTopFoods(foodsResponse.data?.data || []);
    } catch (error) {
      console.error("Dashboard API Error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  const exportReport = () => {
    const headers = [
      "Order ID",
      "Token",
      "Customer",
      "Food Items",
      "Quantity",
      "Amount",
      "Status",
      "Delivery Address",
    ];

    const rows = orders.map((order) => [
      order.id,
      order.token,
      order.name,
      order.item,
      order.qty,
      order.amt,
      order.status,
      order.where,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Tap2Eat_Dashboard_Report_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    loadDashboard();

    const interval = setInterval(loadDashboard, 30000);

    return () => clearInterval(interval);
  }, [revenuePeriod]);

  const totalOrders = dashboardData.totalOrders || 0;

  const getPercentage = (count) =>
    totalOrders > 0
      ? Math.round((count / totalOrders) * 100)
      : 0;

  const orderStats = [
    [
      "Completed",
      getPercentage(dashboardData.totalCompletedOrders),
      dashboardData.totalCompletedOrders || 0,
      "#16A34A",
    ],
    [
      "Preparing",
      getPercentage(dashboardData.totalPreparingOrders),
      dashboardData.totalPreparingOrders || 0,
      "#F97316",
    ],
    [
      "Ready for Pickup",
      getPercentage(dashboardData.totalReadyOrders),
      dashboardData.totalReadyOrders || 0,
      "#7A5A12",
    ],
    [
      "Pending",
      getPercentage(dashboardData.totalPendingOrders),
      dashboardData.totalPendingOrders || 0,
      "#DC9A20",
    ],
    [
      "Cancelled",
      getPercentage(dashboardData.totalCancelledOrders),
      dashboardData.totalCancelledOrders || 0,
      "#DC2626",
    ],
  ];

  const stats = [
    {
      label: "TOTAL ORDERS",
      value: totalOrders.toLocaleString("en-IN"),
      chip: "All Orders",
      mChip: "ORDERS",
      sub: "Total orders placed",
      mSub: "All registered orders",
      icon: ClipboardList,
      bar: "#EA6A12",
    },
    {
      label: "PENDING ORDERS",
      value: (dashboardData.totalPendingOrders || 0).toString(),
      chip: "Requires Attention",
      mChip: "PENDING",
      sub: "Orders waiting for processing",
      mSub: "Awaiting processing",
      icon: Hourglass,
      bar: "#B93A0B",
      warn: true,
    },
    {
      label: "TOTAL REVENUE",
      value: formatCurrency(dashboardData.revenue),
      chip: "Successful Payments",
      mChip: "REVENUE",
      sub: "Revenue from successful payments",
      mSub: "Successful payments",
      icon: Banknote,
      bar: "#B93A0B",
    },
    {
      label: "TOTAL USERS",
      value: (dashboardData.totalUser || 0).toLocaleString("en-IN"),
      chip: "Registered Users",
      mChip: "USERS",
      sub: "Total registered users",
      mSub: "Registered accounts",
      icon: Users,
      bar: "#7A5A12",
    },
  ];

  const orders = recentOrders.map((order) => {
    const items = order.items || [];

    const itemNames = items
      .map((item) => item.food?.name)
      .filter(Boolean)
      .join(", ");

    const quantity = items.reduce(
      (total, item) => total + (item.quantity || 0),
      0
    );

    const status =
      order.status === "Ready"
        ? "Ready for Pickup"
        : order.status;

    return {
      id: order.orderNumber || order._id,
      token: order.orderNumber || order._id,
      name: order.user?.fullName || "Unknown Customer",
      item: itemNames || "Food details unavailable",
      qty: quantity,
      amt: Number(order.totalAmount || 0).toFixed(2),
      where: order.deliveryAddress || "Address unavailable",
      status,
      tone: getStatusTone(order.status),
      tokenTone: "bg-orange-50 text-orange-800 border-orange-200",
      actions: [],
    };
  });

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6]">
        <p className="font-semibold" style={{ color: BRAND }}>
          Loading dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#FFFAF6]">
        <p className="text-red-600">{error}</p>

        <button
          onClick={loadDashboard}
          className="rounded-xl px-5 py-3 text-white"
          style={{ background: BRAND }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <main className="w-full space-y-4 lg:space-y-6">
      {/* Title */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs text-stone-500">
            Admin <span className="mx-1">/</span>
            Dashboard <span className="mx-1"></span>
          </div>
          <h1 className="flex flex-wrap items-center gap-3 text-3xl font-bold lg:text-4xl">
            Admin Dashboard
            <span className="hidden rounded-full bg-orange-100 px-2.5 py-1 text-[11px] font-semibold lg:inline" style={{ color: BRAND }}>LIVE MODE</span>
          </h1>
          <p className="mt-2 hidden text-stone-600 lg:block">Real-time campus dining overview, order velocity, and kitchen metrics.</p>
          <p className="mt-1 flex items-center gap-2 text-xs text-stone-600 lg:hidden"><span className="h-2 w-2 rounded-full bg-green-600" /> Live Kitchen Sync • North & South</p>
        </div>
        <div className="hidden items-center gap-3 lg:flex">

          {/* Refresh Dashboard */}
          <button
            onClick={loadDashboard}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-orange-200 bg-white px-4 py-3 text-sm transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={loading ? "animate-spin" : ""}
              style={{ color: BRAND }}
            />
            {loading ? "Refreshing..." : "Refresh Dashboard"}
          </button>

          {/* Export Report */}
          <button
            onClick={exportReport}
            disabled={orders.length === 0}
            className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-5 py-3 font-semibold transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-50"
            style={{ color: BRAND }}
          >
            <Download size={16} />
            Export Report
          </button>

        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <button className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm">
            <Calendar size={15} style={{ color: BRAND }} />
            Today, {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
            })}
          </button>
          {/* <button className="rounded-full border border-stone-200 bg-white p-2"><SlidersHorizontal size={16} /></button> */}
        </div>
      </div>

      {/* Stat cards */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className={`relative overflow-hidden p-4 lg:p-6 ${s.warn ? "border-orange-300 bg-orange-50/50" : ""}`}>
              <div className="flex items-start justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 lg:order-2 lg:h-12 lg:w-12" style={{ color: BRAND }}><Icon size={18} /></div>
                <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold lg:hidden ${s.warn ? "text-white" : "bg-green-50 text-green-700"}`} style={s.warn ? { background: ORANGE } : undefined}>{s.mChip}</span>
                <div className="hidden text-xs font-semibold tracking-wider text-stone-500 lg:order-1 lg:block">{s.label}</div>
              </div>
              <div className="mt-3 text-xs text-stone-600 lg:hidden">{s.label[0] + s.label.slice(1).toLowerCase()}</div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-2 lg:mt-3">
                <span className="text-2xl font-bold lg:text-4xl">{s.value}</span>
                <span className={`hidden rounded-full px-2 py-0.5 text-xs font-semibold lg:inline ${s.warn ? "bg-red-100 text-red-800" : "text-green-700"}`}>{s.chip}</span>
              </div>
              <p className="mt-2 hidden text-sm text-stone-600 lg:block">{s.sub}</p>
              <p className="mt-1 text-[11px] text-stone-500 lg:hidden">{s.mSub}</p>
              <div className="absolute inset-x-0 bottom-0 hidden h-1 lg:block" style={{ background: s.bar }} />
            </Card>
          );
        })}
      </section>

      {/* Revenue + Order stats */}
      <section className="grid gap-4 lg:grid-cols-[1.9fr_1fr] lg:gap-6">
        <Card className="p-4 lg:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold lg:text-xl"><span className="lg:hidden">Revenue Velocity</span><span className="hidden lg:inline">Revenue Analytics</span></h2>
              <p className="mt-1 hidden text-sm text-stone-600 lg:block">Real-time revenue spikes corresponding to meal hours</p>
              <p className="text-xs text-stone-600 lg:hidden">Peak Rush: 12:30 PM - 2:00 PM</p>
            </div>
            <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold lg:hidden" style={{ color: BRAND }}>₹32.4k/hr Peak</span>
            <div className="hidden rounded-lg border border-orange-100 bg-orange-50/50 p-1 text-sm lg:flex">
              {["Hourly", "Daily", "Weekly", "Monthly"].map((t, i) => (
                <button key={t} className={`rounded-md px-3 py-1.5 ${i === 0 ? "bg-white font-semibold shadow-sm" : "text-stone-600"}`} style={i === 0 ? { color: BRAND } : undefined}>{t}</button>
              ))}
            </div>
          </div>
          <div className="mt-4 hidden flex-wrap items-center gap-6 rounded-xl border border-orange-100 bg-orange-50/50 px-4 py-3 text-sm lg:flex">
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full" style={{ background: BRAND }} /> Lunch Rush Peak: <b className="text-xl">₹42,800</b> <span style={{ color: ORANGE }}>(1:30 PM)</span></span>
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-orange-500" /> Dinner Rush Peak: <b className="text-xl">₹31,400</b> <span style={{ color: ORANGE }}>(8:15 PM)</span></span>
          </div>
          <div className="relative mt-4">
            <span className="absolute left-[38%] top-0 hidden rounded bg-stone-900 px-2 py-1 text-xs text-white lg:block">₹42,800</span>
            <RevenueChart className="h-32 w-full lg:mt-6 lg:h-64" />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-stone-500 lg:text-xs">
            <span>8 AM <span className="hidden lg:inline">(B'fast)</span></span>
            <span className="font-semibold" style={{ color: BRAND }}>1 PM (Lunch<span className="hidden lg:inline"> Rush</span>)</span>
            <span>4 PM (Snacks)</span>
            <span className="font-semibold" style={{ color: ORANGE }}>8 PM (Dinner)</span>
          </div>
        </Card>

        {/* Desktop: Order statistics */}
        <Card className="hidden p-8 lg:block">
          <h2 className="text-xl font-bold">Order Statistics</h2>
          <p className="mt-1 text-sm text-stone-600">Fulfillment status & counter split</p>
          <div className="mt-8 space-y-5">
            {orderStats.map(([l, p, n, c]) => (
              <div key={l}>
                <div className="flex justify-between text-sm"><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />{l}</span><span><b>{p}%</b> <span className="text-xs text-stone-500">({n})</span></span></div>
                <div className="mt-1.5 h-2 rounded-full bg-stone-100"><div className="h-full rounded-full" style={{ width: `${p}%`, background: c }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-10 border-t border-orange-100 pt-6 text-xs font-semibold tracking-wider text-stone-500">CANTEEN DISTRIBUTION</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[["55%", "North Canteen"], ["35%", "South Court"], ["10%", "Library Cafe"]].map(([p, n]) => (
              <div key={n} className="rounded-lg border border-orange-100 bg-orange-50/50 p-3 text-center"><div className="text-2xl font-bold" style={{ color: BRAND }}>{p}</div><div className="text-[11px] text-stone-600">{n}</div></div>
            ))}
          </div>
        </Card>

        {/* Mobile: Kitchen flow */}
        <Card className="p-4 lg:hidden">
          <div className="flex items-center justify-between"><h2 className="font-bold">Kitchen Flow Distribution</h2><span className="text-xs text-stone-500">1,428 orders total</span></div>
          <div className="mt-3 flex h-2 overflow-hidden rounded-full">
            {orderStats.map(([l, p, , c]) => <div key={l} style={{ width: `${p}%`, background: c }} />)}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2 text-center text-[10px] text-stone-600">
            {[["Completed", "78%", "#15803D"], ["In Kitchen", "12%", BRAND], ["Queued", "6%", "#B45309"], ["Cancelled", "4%", "#DC2626"]].map(([l, v, c]) => (
              <div key={l} className="rounded-lg border border-orange-100 bg-orange-50/50 py-2"><div>{l}</div><b className="text-sm" style={{ color: c }}>{v}</b></div>
            ))}
          </div>
        </Card>
      </section>

      {/* Recent orders + Popular */}
      <section className="grid gap-4 lg:grid-cols-[1.45fr_1fr] lg:gap-6">
        <div className="lg:contents">
          <div className="flex items-center justify-between px-1 lg:hidden">
            <h2 className="font-bold">Recent Orders</h2><a href="#" className="text-sm font-semibold" style={{ color: BRAND }}>View All (142) ›</a>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 lg:hidden">
            {orders.map((o) => (
              <Card key={o.id} className="p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs"><span className={`rounded border px-1.5 py-0.5 font-semibold ${o.tokenTone}`}>Token #{o.token}</span> #{o.id}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${o.tone}`}>{o.status}</span>
                </div>
                <div className="mt-2 font-semibold">{o.name}</div>
                <div className="mt-3 flex items-end justify-between">
                  <div><div className="font-semibold">{o.item} <b style={{ color: BRAND }}>×{o.qty}</b></div><div className="text-xs text-stone-500">{o.where}</div></div>
                  <b className="text-lg">₹{o.amt}</b>
                </div>
                {o.actions.length > 0 && (
                  <div className="mt-3 flex gap-2">
                    {o.actions.map((a, i) => (
                      <button key={a} className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium ${o.actions.length > 1 && i === 1 ? "text-white" : "bg-orange-50 text-stone-700"}`} style={o.actions.length > 1 && i === 1 ? { background: BRAND } : undefined}>
                        {a === "Call Counter" && <Phone size={13} />}{a}
                      </button>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Desktop table */}
          <Card className="hidden p-8 lg:block">
            <div className="flex items-start justify-between">
              <div><h2 className="text-xl font-bold">Recent Orders</h2><p className="mt-1 text-sm text-stone-600">Live token verification & kitchen queue status</p></div>
              <a href="#" className="flex items-center gap-2 font-semibold" style={{ color: BRAND }}>View All Orders <ArrowRight size={16} /></a>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-orange-100 text-xs tracking-wider text-stone-500">
                  <tr>{["TOKEN & ORDER", "CUSTOMER", "ITEMS", "AMOUNT", "STATUS", "ACTIONS"].map((h) => <th key={h} className="pb-3 font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-orange-50">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-4 font-semibold" style={{ color: BRAND }}>#{o.token}<div className="text-xs font-normal text-stone-500">{o.id}</div></td>
                      <td>{o.name}</td>
                      <td>{o.item} ×{o.qty}</td>
                      <td className="font-semibold">₹{o.amt}</td>
                      <td><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${o.tone}`}>{o.status}</span></td>
                      <td className="text-right"><button className="rounded-lg border border-orange-200 px-3 py-1.5 text-xs" style={{ color: BRAND }}>{o.actions[o.actions.length - 1] || "View"}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Popular items */}
          <div className="lg:hidden px-1 pt-2 flex items-center justify-between text-sm"><h2 className="font-bold">Top Campus Dishes Today</h2><span className="text-[11px] text-stone-500">Ranked by volume</span></div>
          <Card className="p-3 lg:p-8">
            <div className="hidden items-start justify-between lg:flex">
              <div><h2 className="text-xl font-bold">Popular Food Items</h2><p className="mt-1 text-sm text-stone-600">Top student culinary choices today</p></div>
              <span className="rounded bg-orange-100 px-2 py-1 text-xs font-semibold" style={{ color: BRAND }}>High Demand</span>
            </div>
            <div className="space-y-2 lg:mt-5 lg:space-y-4">
              {topFoods.map((food, i) => (
                <div
                  key={food.foodId || i}
                  className="flex items-center gap-3 rounded-xl border border-orange-100 p-2 lg:border-0 lg:p-0"
                >
                  <span
                    className="hidden w-6 text-lg font-bold lg:block"
                    style={{ color: BRAND }}
                  >
                    #{i + 1}
                  </span>

                  <div className="relative">
                    <Thumb
                      g="from-amber-200 to-amber-500"
                      className="h-14 w-14"
                    />

                    <span className="absolute left-0 top-0 rounded-br bg-orange-600 px-1 text-[9px] font-bold text-white lg:hidden">
                      #{i + 1}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">
                      {food.name}
                    </div>

                    <div className="text-xs text-stone-500">
                      {food.totalQuantity} orders
                    </div>
                  </div>

                  <div className="text-right">
                    <b className="text-base" style={{ color: BRAND }}>
                      {food.totalQuantity}
                    </b>

                    <div className="text-[11px] text-stone-500">
                      Items sold
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Mobile quick actions */}
      <section className="grid grid-cols-3 gap-3 lg:hidden">
        {[[Plus, "Add Item"], [PauseCircle, "Pause Counter"], [ScanLine, "Scan Token"]].map(([Icon, l]) => (
          <button key={l} className="flex flex-col items-center gap-2 rounded-2xl border border-orange-100 bg-white py-4 text-xs">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50" style={{ color: BRAND }}><Icon size={18} /></span>{l}
          </button>
        ))}
      </section>
    </main>
  );
}