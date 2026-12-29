import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../../../services/api.js";

import {
  UtensilsCrossed, Search, Bell, PlusCircle, LayoutDashboard, ClipboardList,
  Soup, Shapes, Users, Star, Store, Settings, LogOut, Download, ListChecks,
  RefreshCw, ChevronDown, Clock, Printer, X, Phone, MapPin, Menu, User,
  CheckCircle2, BellRing, CheckCheck, CookingPot, ChevronLeft, ChevronRight,
  FilterX, GraduationCap, AlertCircle, Loader2,
} from "lucide-react";

const BRAND = "#A8350A";

const statusTone = {
  Preparing: "bg-blue-50 text-blue-700",
  Ready: "bg-purple-100 text-purple-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

const displayStatus = (status) =>
  status === "Ready" ? "Ready for Pickup" : status;

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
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

const getTimeAgo = (date) => {
  if (!date) return "";
  const minutes = Math.max(
    0,
    Math.floor((Date.now() - new Date(date).getTime()) / 60000)
  );

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  return `${Math.floor(hours / 24)} days ago`;
};

const getCustomerName = (order) =>
  order?.user?.fullName || "Customer";

const getCustomerPhone = (order) =>
  order?.user?.phone || "Phone number unavailable";

const getItems = (order) =>
  Array.isArray(order?.items) ? order.items : [];

const getFirstFoodName = (order) => {
  const firstItem = getItems(order)[0];
  return firstItem?.food?.name || "Food item";
};

const getItemDescription = (item) =>
  item?.food?.name || "Food item unavailable";

const getOrderSearchText = (order) => {
  const itemNames = getItems(order)
    .map((item) => item?.food?.name || "")
    .join(" ");

  return [
    order?.orderNumber,
    order?._id,
    getCustomerName(order),
    order?.user?.email,
    order?.user?.phone,
    order?.deliveryAddress,
    itemNames,
  ]
    .join(" ")
    .toLowerCase();
};

const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl border border-orange-100 bg-white ${className}`}>
    {children}
  </div>
);

/* ---------------- Sidebar ---------------- */

function Sidebar() {
  const nav = [
    [LayoutDashboard, "Dashboard"],
    [ClipboardList, "Orders", "Active", true],
    [Soup, "Food Items"],
    [Shapes, "Categories"],
    [Users, "Customers"],
    [Star, "Reviews"],
    [Store, "Canteen Hub"],
    [Settings, "Settings"],
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-[250px] shrink-0 flex-col border-r border-orange-100 bg-[#FFF6EF] lg:flex">
      <div className="flex items-center gap-3 px-6 py-5">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
          style={{ background: BRAND }}
        >
          <UtensilsCrossed size={22} />
        </div>
        <div>
          <div className="text-lg font-bold leading-none" style={{ color: BRAND }}>
            Tap2Eat
          </div>
          <div className="text-[11px] text-stone-600">
            Admin Portal • Campus
          </div>
        </div>
      </div>

      <div className="px-4">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white"
          style={{ background: BRAND }}
        >
          <PlusCircle size={17} /> New Manual Order
        </button>
      </div>

      <nav className="mt-6 flex-1 space-y-1 px-4">
        {nav.map(([Icon, label, badge, active]) => (
          <a
            key={label}
            href="#"
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${active ? "bg-orange-100 font-semibold" : "text-stone-700"
              }`}
            style={active ? { color: BRAND } : undefined}
          >
            <Icon size={18} />
            <span className="flex-1">{label}</span>
            {badge && (
              <span
                className={`text-xs ${active ? "rounded-full px-2 py-0.5 text-white" : "text-stone-500"
                  }`}
                style={active ? { background: BRAND } : undefined}
              >
                {badge}
              </span>
            )}
          </a>
        ))}
      </nav>

      <div className="m-4 flex items-center gap-3 rounded-xl bg-orange-100/60 p-3">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-200 text-xs font-bold"
          style={{ color: BRAND }}
        >
          AD
        </div>
        <div className="flex-1 text-xs leading-tight">
          <b>Admin</b>
          <div className="text-stone-600">Tap2Eat Administrator</div>
        </div>
        <LogOut size={16} />
      </div>
    </aside>
  );
}

/* ---------------- Topbar ---------------- */

function DesktopTopbar({ search, setSearch, onRefresh, refreshing }) {
  return (
    <div className="hidden items-center gap-3 border-b border-orange-100 bg-white px-6 py-3 lg:flex">
      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm">
        <Search size={16} className="text-stone-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search orders, order number, customer..."
          className="w-full bg-transparent outline-none"
        />
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-orange-100 px-3 py-2 text-xs">
        <span className="h-2 w-2 rounded-full bg-green-600" />
        <span>
          Orders API:
          <br />
          <b className="text-green-700">Connected</b>
        </span>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={refreshing}
        className="flex items-center gap-2 rounded-xl border border-orange-100 bg-orange-50 px-3 py-3 text-xs disabled:opacity-50"
        style={{ color: BRAND }}
      >
        <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
        Refresh
      </button>

      <Bell size={19} />
    </div>
  );
}

/* ---------------- Order table ---------------- */

function OrdersTable({
  orders,
  selected,
  setSelected,
}) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-orange-100 bg-orange-50/40 text-[11px] tracking-wider text-stone-500">
            <tr>
              <th className="p-4">ORDER</th>
              <th className="p-3">CUSTOMER DETAILS</th>
              <th className="p-3">ITEMS ORDERED</th>
              <th className="p-3">AMOUNT</th>
              <th className="p-3">STATUS</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-orange-50">
            {orders.map((order) => {
              const isSelected = selected === order._id;
              const items = getItems(order);

              return (
                <tr
                  key={order._id}
                  onClick={() => setSelected(order._id)}
                  className={`cursor-pointer ${isSelected
                    ? "bg-orange-50/60 shadow-[inset_4px_0_0_#A8350A]"
                    : "hover:bg-orange-50/30"
                    }`}
                >
                  <td className="p-3">
                    <div className="font-semibold" style={{ color: BRAND }}>
                      {order.orderNumber}
                    </div>
                    <div className="mt-1 text-[11px] text-stone-500">
                      {formatDate(order.createdAt)}
                    </div>
                  </td>

                  <td className="p-3 text-xs">
                    <b className="text-sm">{getCustomerName(order)}</b>
                    <div className="text-stone-500">
                      {order.user?.email || "Email unavailable"}
                    </div>
                  </td>

                  <td className="p-3 text-xs">
                    <div className="text-sm">
                      {items[0]?.quantity || 0}x {getFirstFoodName(order)}
                    </div>
                    <div className="text-stone-500">
                      {items.length > 1
                        ? `+ ${items.length - 1} more item(s)`
                        : `${items.length} item(s)`}
                    </div>
                  </td>

                  <td className="p-3">
                    <b>{formatCurrency(order.totalAmount)}</b>
                    <div className="text-[11px] text-stone-500">
                      Payment: {order.paymentStatus || "Pending"}
                    </div>
                  </td>

                  <td className="p-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusTone[order.status] || "bg-stone-100 text-stone-700"
                        }`}
                    >
                      {displayStatus(order.status)}
                    </span>
                  </td>
                </tr>
              );
            })}

            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-sm text-stone-500">
                  No orders found for this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-orange-100 px-4 py-3 text-xs text-stone-600">
        <span>
          Showing <b>{orders.length}</b> order(s)
        </span>
        <span className="rounded border border-orange-100 px-3 py-1.5">
          All results
        </span>
      </div>
    </Card>
  );
}

/* ---------------- Order details ---------------- */

function DetailPanel({ order, onUpdateStatus, updatingId }) {
  if (!order) {
    return (
      <Card className="flex min-h-[300px] items-center justify-center p-6 text-center text-sm text-stone-500">
        Select an order to view its details.
      </Card>
    );
  }

  const items = getItems(order);
  const isUpdating = updatingId === order._id;

  const nextAction = {
    Pending: { status: "Preparing", label: "Accept & Start Prep", icon: CookingPot },
    Preparing: { status: "Ready", label: "Mark as Ready", icon: BellRing },
    Ready: { status: "Completed", label: "Mark Completed", icon: CheckCircle2 },
  }[order.status];

  return (
    <Card className="p-5 shadow-md xl:sticky xl:top-4">
      <div className="flex items-center gap-2 border-b border-orange-100 pb-3">
        <div className="min-w-0 flex-1">
          <div className="break-all text-lg font-bold" style={{ color: BRAND }}>
            {order.orderNumber}
          </div>
          <div className="text-xs text-stone-500">
            Order placed {formatDate(order.createdAt)}
          </div>
        </div>
        <span
          className={`rounded-full px-2 py-1 text-[11px] font-semibold ${statusTone[order.status] || "bg-stone-100 text-stone-700"
            }`}
        >
          {displayStatus(order.status)}
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/60 p-3">
        <div className="text-[11px] font-semibold text-stone-600">
          CURRENT ORDER STATUS
        </div>

        {nextAction ? (
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => onUpdateStatus(order._id, nextAction.status)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white disabled:opacity-60"
            style={{ background: BRAND }}
          >
            {isUpdating ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <nextAction.icon size={16} />
            )}
            {isUpdating ? "Updating..." : nextAction.label}
          </button>
        ) : (
          <p className="mt-3 text-sm text-stone-600">
            {order.status === "Completed"
              ? "This order has been completed."
              : "This order has been cancelled."}
          </p>
        )}
      </div>

      <div className="mt-4 rounded-xl border border-orange-100 p-3 text-sm">
        <div className="text-[11px] text-stone-500">
          CUSTOMER DETAILS
          <div className="mt-1 text-base font-bold text-stone-900">
            {getCustomerName(order)}
          </div>
        </div>

        <div className="mt-3 space-y-2 text-xs text-stone-700">
          <div className="flex items-center gap-2">
            <Phone size={13} />
            {getCustomerPhone(order)}
          </div>

          {order.user?.email && (
            <div className="flex items-center gap-2 break-all">
              <User size={13} />
              {order.user.email}
            </div>
          )}

          <div className="flex items-start gap-2">
            <MapPin size={13} className="mt-0.5 shrink-0" />
            <span>{order.deliveryAddress || "Delivery address unavailable"}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 text-[11px] font-semibold tracking-wider text-stone-500">
        ITEMIZED ORDER SUMMARY
      </div>

      <div className="mt-2 rounded-xl border border-orange-100 text-sm">
        {items.map((item, index) => (
          <div
            key={`${order._id}-${index}`}
            className="flex justify-between gap-3 border-b border-orange-100 p-3 last:border-b-0"
          >
            <div className="min-w-0">
              <div>
                <b>{item.quantity}x</b>{" "}
                <b>{getItemDescription(item)}</b>
              </div>
              {item.food?.description && (
                <div className="mt-1 text-xs text-stone-500">
                  {item.food.description}
                </div>
              )}
              {item.food?.name == null && (
                <div className="mt-1 text-xs text-red-600">
                  Food details unavailable
                </div>
              )}
            </div>

            <div className="shrink-0 text-right">
              <b>{formatCurrency(item.price * item.quantity)}</b>
              <div className="text-[11px] text-stone-500">
                {formatCurrency(item.price)} each
              </div>
            </div>
          </div>
        ))}

        <div className="space-y-2 border-t border-orange-100 bg-orange-50/50 p-3 text-xs">
          <div className="flex justify-between">
            <span>Total items</span>
            <span>{items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)}</span>
          </div>

          <div className="flex justify-between">
            <span>Payment status</span>
            <span className="font-semibold">{order.paymentStatus || "Pending"}</span>
          </div>

          <div className="flex justify-between pt-1 text-base font-bold">
            <span>Total Amount</span>
            <span style={{ color: BRAND }}>
              {formatCurrency(order.totalAmount)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 text-[11px] font-semibold tracking-wider text-stone-500">
        ORDER INFORMATION
      </div>

      <div className="mt-3 space-y-3 text-xs text-stone-600">
        <div className="flex items-center gap-2">
          <Clock size={14} />
          <span>Placed {getTimeAgo(order.createdAt)}</span>
        </div>
        <div className="flex items-center gap-2">
          <ClipboardList size={14} />
          <span>Order ID: {order._id}</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 size={14} />
          <span>Payment: {order.paymentStatus || "Pending"}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-orange-200 py-3 text-sm"
      >
        <Printer size={15} /> Print Order
      </button>
    </Card>
  );
}

/* ---------------- Mobile ---------------- */

function MobileHeader({ onRefresh, refreshing }) {
  return (
    <>
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:hidden">
        <Menu size={22} />
        <span className="text-xl font-bold" style={{ color: BRAND }}>
          Tap2Eat
        </span>
        <span
          className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-semibold"
          style={{ color: BRAND }}
        >
          ADMIN
        </span>
        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          className="ml-auto p-2"
        >
          <RefreshCw size={19} className={refreshing ? "animate-spin" : ""} />
        </button>
        <Bell size={19} />
      </div>

      <div
        className="flex items-center gap-2 bg-orange-50 px-4 py-2 text-xs font-medium lg:hidden"
        style={{ color: BRAND }}
      >
        <span className="h-2 w-2 rounded-full bg-green-600" />
        Orders API Connected
      </div>
    </>
  );
}

function MobileCard({ order, onSelect, onUpdateStatus, updatingId }) {
  const items = getItems(order);
  const nextAction = {
    Pending: { status: "Preparing", label: "Accept & Start Prep", icon: CookingPot },
    Preparing: { status: "Ready", label: "Mark Ready", icon: BellRing },
    Ready: { status: "Completed", label: "Complete", icon: CheckCheck },
  }[order.status];

  const isUpdating = updatingId === order._id;

  return (
    <div className="rounded-2xl border border-orange-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <b className="break-all text-sm">{order.orderNumber}</b>
          <div className="mt-1 flex items-center gap-1 text-xs text-stone-500">
            <Clock size={11} />
            {getTimeAgo(order.createdAt)}
          </div>
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusTone[order.status] || "bg-stone-100 text-stone-700"
            }`}
        >
          {displayStatus(order.status)}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold">
          <User size={13} className="mr-1 inline" />
          {getCustomerName(order)}
        </span>
        <span className="text-stone-500">
          {order.paymentStatus || "Payment pending"}
        </span>
      </div>

      <div className="mt-3 space-y-2 rounded-xl bg-orange-50/60 p-3 text-sm">
        {items.map((item, index) => (
          <div
            key={`${order._id}-${index}`}
            className="flex items-start justify-between gap-2"
          >
            <span>
              <b className="mr-1 rounded bg-orange-100 px-1.5 text-xs">
                {item.quantity}x
              </b>
              {getItemDescription(item)}
            </span>
            <span className="shrink-0 text-xs">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <span className="max-w-[60%] text-xs text-stone-500">
          <MapPin size={12} className="mr-1 inline" />
          {order.deliveryAddress || "No delivery address"}
        </span>
        <span className="text-xs text-stone-500">
          Total{" "}
          <b className="text-xl text-stone-900">
            {formatCurrency(order.totalAmount)}
          </b>
        </span>
      </div>

      <div className="mt-3 flex gap-2">
        {nextAction && (
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => onUpdateStatus(order._id, nextAction.status)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold text-white disabled:opacity-60"
            style={{ background: BRAND }}
          >
            {isUpdating ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <nextAction.icon size={14} />
            )}
            {isUpdating ? "Updating..." : nextAction.label}
          </button>
        )}

        <button
          type="button"
          onClick={() => onSelect(order._id)}
          className="rounded-lg border border-orange-200 px-4 py-2.5 text-xs font-semibold"
          style={{ color: BRAND }}
        >
          Details
        </button>
      </div>
    </div>
  );
}

function MobileBottomNav() {
  const nav = [
    [LayoutDashboard, "Dashboard"],
    [Soup, "Food Items"],
    [ClipboardList, "Orders", true],
    [Store, "Canteens"],
    [Settings, "Settings"],
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-orange-100 bg-white py-2 text-[11px] lg:hidden">
      {nav.map(([Icon, label, active]) => (
        <div
          key={label}
          className="flex flex-col items-center gap-0.5 py-1"
          style={
            active
              ? { color: BRAND, fontWeight: 600 }
              : { color: "#44403c" }
          }
        >
          <Icon size={19} />
          {label}
        </div>
      ))}
    </nav>
  );
}

/* ---------------- Main page ---------------- */

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState("");
  const [tab, setTab] = useState("All Orders");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState("");
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      setError("");

      const response = await api.get("/orders/getAllOrders");

      // ApiResponse sends the actual orders in response.data.data.
      const fetchedOrders = response.data?.data;

      if (!Array.isArray(fetchedOrders)) {
        throw new Error("Unexpected response received from the orders API.");
      }

      setOrders(fetchedOrders);

      setSelected((currentSelected) => {
        const stillExists = fetchedOrders.some(
          (order) => order._id === currentSelected
        );

        return stillExists
          ? currentSelected
          : fetchedOrders[0]?._id || "";
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to fetch orders. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchOrders(false);
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      setError("");

      await api.patch(`/orders/updateOrderStatus/${orderId}`, {
        status: newStatus,
      });

      // Fetch again so the page reflects the saved backend status.
      await fetchOrders(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update order status. Please try again."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const statusCounts = useMemo(() => {
    return {
      "All Orders": orders.length,
      Pending: orders.filter((o) => o.status === "Pending").length,
      Preparing: orders.filter((o) => o.status === "Preparing").length,
      "Ready for Pickup": orders.filter((o) => o.status === "Ready").length,
      Completed: orders.filter((o) => o.status === "Completed").length,
      Cancelled: orders.filter((o) => o.status === "Cancelled").length,
    };
  }, [orders]);

  const tabs = [
    "All Orders",
    "Pending",
    "Preparing",
    "Ready for Pickup",
    "Completed",
    "Cancelled",
  ];

  const filteredOrders = useMemo(() => {
    let result = [...orders];

    if (tab !== "All Orders") {
      const backendStatus =
        tab === "Ready for Pickup" ? "Ready" : tab;

      result = result.filter((order) => order.status === backendStatus);
    }

    const searchValue = search.trim().toLowerCase();

    if (searchValue) {
      result = result.filter((order) =>
        getOrderSearchText(order).includes(searchValue)
      );
    }

    return result;
  }, [orders, tab, search]);

  const selectedOrder = useMemo(
    () => orders.find((order) => order._id === selected) || null,
    [orders, selected]
  );

  const kpis = [
    {
      label: "TOTAL ORDERS",
      value: orders.length,
      icon: ClipboardList,
      border: "border-orange-100",
      color: "text-stone-500",
    },
    {
      label: "PENDING QUEUE",
      value: statusCounts.Pending,
      icon: Clock,
      border: "border-yellow-200",
      color: "text-orange-700",
    },
    {
      label: "IN KITCHEN",
      value: statusCounts.Preparing,
      icon: CookingPot,
      border: "border-blue-200",
      color: "text-blue-700",
    },
    {
      label: "READY FOR PICKUP",
      value: statusCounts["Ready for Pickup"],
      icon: BellRing,
      border: "border-purple-200",
      color: "text-purple-700",
    },
    {
      label: "COMPLETED",
      value: statusCounts.Completed,
      icon: CheckCircle2,
      border: "border-green-200",
      color: "text-green-700",
    },
  ];

  const exportCSV = () => {
    const headers = [
      "Order Number",
      "Customer",
      "Email",
      "Phone",
      "Items",
      "Total Amount",
      "Payment Status",
      "Order Status",
      "Delivery Address",
      "Created At",
    ];

    const rows = filteredOrders.map((order) => [
      order.orderNumber,
      getCustomerName(order),
      order.user?.email || "",
      order.user?.phone || "",
      getItems(order)
        .map(
          (item) =>
            `${item.quantity}x ${item.food?.name || "Food item"}`
        )
        .join("; "),
      order.totalAmount,
      order.paymentStatus || "",
      order.status || "",
      order.deliveryAddress || "",
      order.createdAt || "",
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tap2eat-orders.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] pb-20 text-stone-900 lg:pb-0">

      <main className="w-full">
        {/* Page heading */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs text-stone-500">
              Admin <span className="mx-1">/</span>
              Order <span className="mx-1"></span>
            </div>
            <h1 className="text-2xl font-bold lg:text-3xl">
              <span className="lg:hidden">Order Management</span>
              <span className="text-2xl font-bold lg:text-4xl">Manage Orders</span>
            </h1>
            <p className="mt-1 hidden text-sm text-stone-600 lg:block">
              Manage campus orders, customer details, and kitchen dispatch.
            </p>
            <p className="mt-1 text-xs text-stone-600 lg:hidden">
              Live order management and dispatch queue
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 rounded-lg border border-orange-200 bg-white px-3 py-2.5 text-xs font-semibold lg:hidden"
              style={{ color: BRAND }}
            >
              <RefreshCw
                size={14}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={exportCSV}
              disabled={filteredOrders.length === 0}
              className="hidden items-center gap-2 rounded-lg border border-orange-200 bg-white px-4 py-3 text-sm font-semibold disabled:opacity-50 lg:flex"
            >
              <Download size={15} /> Export Orders CSV
            </button>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <div className="flex-1">{error}</div>
            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* KPI cards */}
        <section className="mt-5 hidden grid-cols-5 gap-4 lg:grid">
          {kpis.map(({ label, value, icon: Icon, border, color }) => (
            <div
              key={label}
              className={`rounded-2xl border bg-white p-4 ${border}`}
            >
              <div
                className={`flex items-start justify-between text-[11px] font-semibold tracking-wide ${color}`}
              >
                <span>{label}</span>
                <Icon size={17} />
              </div>
              <div className="mt-3 text-3xl font-bold">{value}</div>
            </div>
          ))}
        </section>

        {/* Mobile search */}
        <div className="mt-4 lg:hidden">
          <div className="flex items-center gap-2 rounded-xl border border-orange-100 bg-white px-3 py-3">
            <Search size={16} className="text-stone-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order, customer, food..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        {/* Status tabs */}
        <div className="mt-5 flex gap-2 overflow-x-auto lg:gap-0 lg:border-b lg:border-orange-100">
          {tabs.map((label) => {
            const active = tab === label;

            return (
              <button
                key={label}
                type="button"
                onClick={() => setTab(label)}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap text-sm lg:border-b-2 lg:px-4 lg:py-3 ${active
                  ? "rounded-full bg-orange-500 px-4 py-2 font-semibold text-white lg:rounded-none lg:bg-transparent lg:text-stone-900"
                  : "rounded-full border border-orange-100 bg-white px-4 py-2 text-stone-700 lg:rounded-none lg:border-0 lg:bg-transparent"
                  }`}
                style={active ? { borderColor: BRAND } : undefined}
              >
                {label}
                <span className="rounded-full bg-black/10 px-2 text-[11px] lg:bg-orange-100">
                  {statusCounts[label]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop search and filters */}
        <Card className="mt-5 hidden p-4 lg:block">
          <div className="flex items-center gap-2 rounded-lg border border-orange-100 bg-orange-50/40 px-3 py-3 text-sm">
            <Search size={16} className="text-stone-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order number, customer name, phone, email, or food..."
              className="w-full bg-transparent outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="text-stone-500"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
            <span>
              Showing <b>{filteredOrders.length}</b> of{" "}
              <b>{orders.length}</b> orders
            </span>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setTab("All Orders");
              }}
              className="flex items-center gap-2 rounded-lg border border-orange-100 px-3 py-2 text-stone-700"
            >
              <FilterX size={15} /> Clear filters
            </button>
          </div>
        </Card>

        {/* Loading */}
        {loading ? (
          <div className="mt-10 flex flex-col items-center justify-center gap-3 py-16 text-stone-500">
            <Loader2 size={32} className="animate-spin" style={{ color: BRAND }} />
            <p className="text-sm">Loading orders...</p>
          </div>
        ) : (
          <>
            {/* Mobile orders */}
            <div className="mt-5 space-y-4 lg:hidden">
              {filteredOrders.map((order) => (
                <MobileCard
                  key={order._id}
                  order={order}
                  onSelect={setSelected}
                  onUpdateStatus={handleUpdateStatus}
                  updatingId={updatingId}
                />
              ))}

              {filteredOrders.length === 0 && (
                <Card className="p-8 text-center text-sm text-stone-500">
                  No orders found.
                </Card>
              )}
            </div>

            {/* Desktop table and detail panel */}
            <div className="mt-5 hidden gap-5 lg:grid xl:grid-cols-[1fr_360px]">
              <OrdersTable
                orders={filteredOrders}
                selected={selected}
                setSelected={setSelected}
              />

              <DetailPanel
                order={selectedOrder}
                onUpdateStatus={handleUpdateStatus}
                updatingId={updatingId}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}