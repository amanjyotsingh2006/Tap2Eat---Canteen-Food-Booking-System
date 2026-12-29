
import { useEffect, useMemo, useState } from "react";
import api from "../../../services/api.js";
import {
  UtensilsCrossed,
  Search,
  Bell,
  Plus,
  Calendar,
  ChevronDown,
  Download,
  LayoutDashboard,
  ClipboardList,
  Soup,
  Shapes,
  Users,
  Star,
  Wallet,
  Store,
  Settings,
  LogOut,
  Menu,
  Home,
  MoreHorizontal,
  SlidersHorizontal,
  Megaphone,
  Mail,
  CheckCircle2,
  AlertCircle,
  Send,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  History,
  PlusCircle,
  ArrowUpDown,
  Bookmark,
  Clock,
  X,
  Trash2,
  Check,
  LoaderCircle,
} from "lucide-react";

const BRAND = "#B93A0B";
const ORANGE = "#EA6A12";

const notificationTypes = [
  { value: "Orders", label: "Order Updates" },
  { value: "Payments", label: "Payments" },
  { value: "System", label: "System Alerts" },
  { value: "Offer", label: "Promotions & Offers" },
];

const getTypeLabel = (type) => {
  return (
    notificationTypes.find((item) => item.value === type)?.label ||
    type ||
    "System Alerts"
  );
};

const getTypeStyle = (type) => {
  switch (type) {
    case "Orders":
      return "bg-indigo-100 text-indigo-800";
    case "Payments":
      return "bg-red-100 text-red-800";
    case "Offer":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-green-100 text-green-800";
  }
};

const getTypeIcon = (type) => {
  switch (type) {
    case "Orders":
      return "📦";
    case "Payments":
      return "💳";
    case "Offer":
      return "🔥";
    default:
      return "⚙️";
  }
};

const formatDate = (date) => {
  if (!date) return "Unknown date";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const extractNotifications = (response) => {
  const result = response?.data?.data;

  if (Array.isArray(result)) return result;
  if (Array.isArray(response?.data)) return response.data;

  return [];
};

/* ---------------- Shared Card ---------------- */

const Card = ({ className = "", children }) => (
  <div
    className={`rounded-2xl border border-orange-100 bg-white ${className}`}
  >
    {children}
  </div>
);

/* ---------------- Sidebar ---------------- */


function Sidebar({ active = "Notifications" }) {
  const main = [
    [LayoutDashboard, "Dashboard"],
    [ClipboardList, "Orders", "12 New"],
    [Soup, "Food Items", "148 items"],
    [Shapes, "Categories"],
    [Users, "Customers"],
    [Star, "Reviews"],
    [Wallet, "Payments"],
    [Bell, "Notifications"],
  ];

  const hub = [
    [Store, "Canteen Hub"],
    [Settings, "Settings"],
  ];

  const Item = ({ data }) => {
    const [Icon, label, badge] = data;
    const isActive = label === active;

    return (
      <a
        key={label}
        href="#"
        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] ${isActive
            ? "border-l-4 bg-orange-50 font-semibold"
            : "text-stone-700"
          }`}
        style={
          isActive
            ? { color: BRAND, borderColor: BRAND }
            : undefined
        }
      >
        <Icon size={19} />

        <span className="flex-1">{label}</span>

        {isActive && !badge && (
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: BRAND }}
          />
        )}

        {badge && (
          <span className="text-xs text-stone-500">
            {badge}
          </span>
        )}
      </a>
    );
  };

  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-orange-100 bg-white lg:flex">
      <div className="flex items-center gap-3 border-b border-orange-100 px-6 py-5">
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
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-stone-500">
          OPERATION CENTER
        </div>

        {main.map((item) => (
          <Item key={item[1]} data={item} />
        ))}

        <div className="px-3 pb-2 pt-6 text-[11px] font-semibold tracking-wider text-stone-500">
          HUB CONTROL
        </div>

        {hub.map((item) => (
          <Item key={item[1]} data={item} />
        ))}
      </nav>

      <div className="flex items-center gap-3 border-t border-orange-100 p-4">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />

        <div className="min-w-0 flex-1 text-sm leading-tight">
          <div className="font-semibold">Admin</div>
          <div className="text-xs text-stone-500">
            Administrator
          </div>
        </div>

        <LogOut size={17} className="text-stone-600" />
      </div>
    </aside>
  );
}


/* ---------------- Topbar ---------------- */

function DesktopTopbar() {
  return (
    <div className="sticky top-0 z-10 hidden items-center gap-3 border-b border-orange-100 bg-[#FFFAF6]/95 px-8 py-2.5 backdrop-blur lg:flex">
      <div className="flex w-56 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-400">
        <Search size={16} />
        Search
      </div>

      <div className="flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm">
        <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
        Kitchens Active:
        <b className="font-medium">
          North Canteen & South Court
        </b>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm">
          <Calendar size={15} style={{ color: BRAND }} />
          Notifications
          <ChevronDown size={14} />
        </button>

        <Bell size={20} />

        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />

        <ChevronDown size={14} />
      </div>
    </div>
  );
}

/* ---------------- Mobile Header ---------------- */

function MobileHeader({ unreadCount }) {
  return (
    <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:hidden">
      <Menu size={22} />

      <div
        className="flex items-center gap-1.5 text-xl font-bold"
        style={{ color: BRAND }}
      >
        Tap2Eat
        <span className="rounded border border-orange-200 bg-orange-50 px-1.5 text-[10px] font-semibold">
          ADMIN
        </span>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <Search size={19} />

        <span className="relative">
          <Bell size={20} />

          {unreadCount > 0 && (
            <span
              className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full text-[9px] text-white"
              style={{ background: BRAND }}
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </span>

        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
      </div>
    </div>
  );
}

/* ---------------- Mobile Bottom Navigation ---------------- */

function MobileBottomNav() {
  const tabs = [
    [Home, "Home"],
    [ClipboardList, "Orders"],
    [Star, "Reviews"],
    [Bell, "Alerts"],
    [MoreHorizontal, "More"],
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-orange-100 bg-white px-2 py-2 text-[11px] lg:hidden">
      {tabs.map(([Icon, label]) => {
        const active = label === "Alerts";

        return (
          <div
            key={label}
            className={`flex flex-col items-center gap-0.5 py-1 ${active
                ? "rounded-full text-white"
                : "text-stone-700"
              }`}
            style={active ? { background: BRAND } : undefined}
          >
            <Icon size={18} />
            {label}
          </div>
        );
      })}
    </nav>
  );
}

/* ---------------- Create Notification ---------------- */

function CreateNotification({
  onCreated,
  onClose,
}) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("System");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !message.trim()) {
      setError("Please enter both title and message.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await api.post("/notification/create", {
        title: title.trim(),
        message: message.trim(),
        type,
      });

      await onCreated();

      onClose();
    } catch (err) {
      console.error("Create notification error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to create notification. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
              <Bell size={20} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Create Notification
              </h2>

              <p className="text-xs text-stone-500">
                Create a notification using the existing API
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-stone-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-semibold">
              Notification Title
            </label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={80}
              placeholder="Enter notification title"
              className="mt-1.5 w-full rounded-xl border border-orange-100 bg-orange-50/40 px-4 py-3 outline-none focus:border-orange-400"
            />

            <div className="mt-1 text-right text-xs text-stone-400">
              {title.length}/80
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold">
              Notification Message
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              maxLength={500}
              placeholder="Write your notification message..."
              className="mt-1.5 w-full resize-none rounded-xl border border-orange-100 bg-orange-50/40 px-4 py-3 outline-none focus:border-orange-400"
            />

            <div className="mt-1 text-right text-xs text-stone-400">
              {message.length}/500
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold">
              Notification Type
            </label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-orange-100 bg-orange-50/40 px-4 py-3 outline-none focus:border-orange-400"
            >
              {notificationTypes.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl bg-orange-50 p-3 text-xs text-orange-900">
            <b>Note:</b> Your current backend creates this
            notification for the logged-in admin account only.
            It does not broadcast to all customers.
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-stone-200 py-3 font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white disabled:opacity-60"
              style={{ background: ORANGE }}
            >
              {loading ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Plus size={17} />
              )}

              Create Notification
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---------------- Notification Details ---------------- */

function NotificationDetails({
  notification,
  onClose,
  onMarkRead,
  onDelete,
  actionLoading,
}) {
  if (!notification) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${getTypeStyle(
                notification.type
              )}`}
            >
              {getTypeLabel(notification.type)}
            </span>

            <h2 className="mt-4 text-xl font-bold">
              {notification.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-stone-100"
          >
            <X size={20} />
          </button>
        </div>

        <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-stone-600">
          {notification.message}
        </p>

        <div className="mt-5 space-y-2 rounded-xl bg-orange-50/70 p-4 text-sm">
          <div className="flex justify-between gap-3">
            <span className="text-stone-500">Type</span>
            <b>{getTypeLabel(notification.type)}</b>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-stone-500">Status</span>
            <b className={notification.isRead ? "text-green-700" : "text-orange-700"}>
              {notification.isRead ? "Read" : "Unread"}
            </b>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-stone-500">Created</span>
            <b className="text-right">
              {formatDate(notification.createdAt)}
            </b>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          {!notification.isRead && (
            <button
              disabled={actionLoading}
              onClick={() => onMarkRead(notification._id)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white disabled:opacity-60"
              style={{ background: BRAND }}
            >
              <Check size={17} />
              Mark as Read
            </button>
          )}

          <button
            disabled={actionLoading}
            onClick={() => onDelete(notification._id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 py-3 font-semibold text-red-700 disabled:opacity-60"
          >
            <Trash2 size={17} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Main Page ---------------- */

export default function NotificationsManagement() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All Types");
  const [filterStatus, setFilterStatus] = useState("All Statuses");

  const [showCreate, setShowCreate] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  /* Fetch notifications */

  const fetchNotifications = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await api.get("/notification/get");

      const data = extractNotifications(response);

      setNotifications(data);
    } catch (err) {
      console.error("Fetch notifications error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load notifications. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  /* Notification statistics */

  const totalCount = notifications.length;

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  const readCount = notifications.filter(
    (item) => item.isRead
  ).length;

  const deliveredCount = readCount + unreadCount;

  /* Filter notifications */

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesSearch =
        item.title?.toLowerCase().includes(search.toLowerCase()) ||
        item.message?.toLowerCase().includes(search.toLowerCase()) ||
        getTypeLabel(item.type)
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesType =
        filterType === "All Types" ||
        item.type === filterType;

      const matchesStatus =
        filterStatus === "All Statuses" ||
        (filterStatus === "Unread" && !item.isRead) ||
        (filterStatus === "Read" && item.isRead);

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [notifications, search, filterType, filterStatus]);

  /* Mark notification as read */

  const handleMarkRead = async (id) => {
    try {
      setActionLoading(true);

      await api.patch(`/notification/markAsRead/${id}`);

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === id
            ? { ...item, isRead: true }
            : item
        )
      );

      setSelectedNotification((previous) =>
        previous?._id === id
          ? { ...previous, isRead: true }
          : previous
      );
    } catch (err) {
      console.error("Mark as read error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to mark notification as read."
      );
    } finally {
      setActionLoading(false);
    }
  };

  /* Delete notification */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this notification?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);

      await api.delete(`/notification/delete/${id}`);

      setNotifications((previous) =>
        previous.filter((item) => item._id !== id)
      );

      setSelectedNotification(null);
    } catch (err) {
      console.error("Delete notification error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to delete notification."
      );
    } finally {
      setActionLoading(false);
    }
  };

  /* Export notifications */

  const exportCSV = () => {
    if (filteredNotifications.length === 0) {
      alert("There are no notifications to export.");
      return;
    }

    const headers = [
      "Title",
      "Message",
      "Type",
      "Status",
      "Created At",
    ];

    const rows = filteredNotifications.map((item) => [
      item.title,
      item.message,
      getTypeLabel(item.type),
      item.isRead ? "Read" : "Unread",
      formatDate(item.createdAt),
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tap2eat-notifications.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  /* Reset filters */

  const resetFilters = () => {
    setSearch("");
    setFilterType("All Types");
    setFilterStatus("All Statuses");
  };

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] text-stone-900 lg:pb-0">
      {/* <Sidebar active="Notifications" /> */}

      <div className="min-w-0 flex-1">
        {/* <DesktopTopbar /> */}

        {/* <MobileHeader unreadCount={unreadCount} /> */}

        <main className="w-full">
          {/* Page heading */}

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <span
                className="hidden rounded bg-orange-100 px-2 py-1 text-[10px] font-semibold tracking-wider lg:inline-block"
                style={{ color: BRAND }}
              >
                NOTIFICATION MANAGEMENT
              </span>

              <p
                className="flex items-center gap-2 text-[11px] font-semibold tracking-wider lg:hidden"
                style={{ color: BRAND }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                ADMIN NOTIFICATIONS
              </p>

              <h1 className="mt-1 text-3xl font-bold lg:mt-3 lg:text-4xl">
                <span className="lg:hidden">
                  Notifications
                </span>

                <span className="hidden lg:inline">
                  Notifications Management
                </span>
              </h1>

              <p className="mt-2 hidden max-w-xl text-stone-600 lg:block">
                View, manage, search and organize notifications.
                Monitor read and unread notification activity.
              </p>
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <button
                onClick={() => fetchNotifications(true)}
                disabled={refreshing}
                className="flex items-center gap-2 rounded-lg border border-orange-100 bg-white px-4 py-2.5 text-sm font-medium"
              >
                <RefreshCw
                  size={15}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh
              </button>

              <button
                onClick={exportCSV}
                className="flex items-center gap-2 rounded-lg border border-orange-100 bg-white px-4 py-2.5 text-sm font-medium"
              >
                <Download size={15} />
                Export CSV
              </button>

              <button
                onClick={() => setShowCreate(true)}
                className="flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white"
                style={{ background: ORANGE }}
              >
                <PlusCircle size={17} />
                Create Notification
              </button>
            </div>
          </div>

          {/* Mobile actions */}

          <div className="grid grid-cols-2 gap-3 lg:hidden">
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center justify-center gap-2 rounded-2xl py-3.5 font-semibold text-white"
              style={{ background: ORANGE }}
            >
              <PlusCircle size={18} />
              Create
            </button>

            <button
              onClick={() => fetchNotifications(true)}
              disabled={refreshing}
              className="flex items-center justify-center gap-2 rounded-2xl border border-orange-100 bg-white px-3 font-medium"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {/* Statistics */}

          <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {[
              {
                label: "TOTAL NOTIFICATIONS",
                value: totalCount,
                icon: Megaphone,
                color: "bg-orange-100 text-orange-700",
              },
              {
                label: "UNREAD",
                value: unreadCount,
                icon: Mail,
                color: "bg-red-100 text-red-700",
              },
              {
                label: "READ",
                value: readCount,
                icon: CheckCircle2,
                color: "bg-green-100 text-green-700",
              },
              {
                label: "TOTAL LOADED",
                value: deliveredCount,
                icon: Bell,
                color: "bg-indigo-100 text-indigo-700",
              },
            ].map((stat) => {
              const Icon = stat.icon;

              return (
                <Card key={stat.label} className="p-4 lg:p-5">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-semibold tracking-wider text-stone-600 lg:text-[11px]">
                      {stat.label}
                    </span>

                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg lg:h-10 lg:w-10 ${stat.color}`}
                    >
                      <Icon size={17} />
                    </span>
                  </div>

                  <div className="mt-2 text-3xl font-bold lg:text-4xl">
                    {stat.value.toLocaleString("en-IN")}
                  </div>

                  <div className="mt-2 text-xs text-stone-500">
                    From loaded notifications
                  </div>
                </Card>
              );
            })}
          </section>

          {/* Type summary */}

          <Card className="p-4 lg:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-bold">
                <Megaphone size={17} style={{ color: BRAND }} />
                Notifications by Type
              </h2>

              <span className="text-xs text-stone-500">
                Current records
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {notificationTypes.map((type) => {
                const count = notifications.filter(
                  (item) => item.type === type.value
                ).length;

                return (
                  <div
                    key={type.value}
                    className="rounded-xl border border-orange-100 bg-orange-50/40 p-3"
                  >
                    <div className="text-xs text-stone-500">
                      {type.label}
                    </div>

                    <div className="mt-1 text-2xl font-bold">
                      {count}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Search and filters */}

          <Card className="p-3 lg:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-3">
                <Search size={17} className="text-stone-500" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search notifications..."
                  className="w-full bg-transparent text-sm outline-none"
                />

                {search && (
                  <button onClick={() => setSearch("")}>
                    <X size={15} />
                  </button>
                )}
              </div>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="rounded-xl border border-stone-200 bg-white px-3 py-3 text-sm outline-none"
              >
                <option>All Types</option>

                {notificationTypes.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="rounded-xl border border-stone-200 bg-white px-3 py-3 text-sm outline-none"
              >
                <option>All Statuses</option>
                <option>Read</option>
                <option>Unread</option>
              </select>

              <button
                onClick={resetFilters}
                className="text-sm font-semibold"
                style={{ color: BRAND }}
              >
                Reset Filters
              </button>
            </div>
          </Card>

          {/* Notification ledger */}

          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 px-4 py-4 lg:px-5">
              <div>
                <h2 className="font-bold">
                  Notification Ledger
                </h2>

                <p className="mt-1 text-xs text-stone-500">
                  {filteredNotifications.length} notification(s) found
                </p>
              </div>

              <button
                onClick={exportCSV}
                className="flex items-center gap-2 rounded-lg border border-orange-100 px-3 py-2 text-xs font-semibold lg:hidden"
              >
                <Download size={14} />
                Export
              </button>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-16 text-stone-500">
                <LoaderCircle
                  size={30}
                  className="animate-spin"
                  style={{ color: BRAND }}
                />

                <p className="mt-3 text-sm">
                  Loading notifications...
                </p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
                <AlertCircle size={35} className="text-red-500" />

                <p className="mt-3 font-semibold">
                  Failed to load notifications
                </p>

                <p className="mt-1 text-sm text-stone-500">
                  {error}
                </p>

                <button
                  onClick={() => fetchNotifications()}
                  className="mt-4 rounded-xl px-5 py-2.5 font-semibold text-white"
                  style={{ background: BRAND }}
                >
                  Try Again
                </button>
              </div>
            ) : filteredNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
                  <Bell size={28} className="text-orange-600" />
                </div>

                <h3 className="mt-4 font-bold">
                  No notifications found
                </h3>

                <p className="mt-1 max-w-sm text-sm text-stone-500">
                  {notifications.length === 0
                    ? "There are currently no notifications available."
                    : "Try changing your search or filters."}
                </p>

                {notifications.length === 0 && (
                  <button
                    onClick={() => setShowCreate(true)}
                    className="mt-4 flex items-center gap-2 rounded-xl px-4 py-2.5 font-semibold text-white"
                    style={{ background: ORANGE }}
                  >
                    <Plus size={16} />
                    Create Notification
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Desktop table */}

                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full min-w-[700px] text-left text-sm">
                    <thead className="bg-orange-50/50 text-[11px] tracking-wider text-stone-500">
                      <tr>
                        <th className="px-5 py-4 font-semibold">
                          NOTIFICATION
                        </th>

                        <th className="py-4 font-semibold">
                          TYPE
                        </th>

                        <th className="py-4 font-semibold">
                          DATE
                        </th>

                        <th className="py-4 font-semibold">
                          STATUS
                        </th>

                        <th className="py-4 pr-5 text-right font-semibold">
                          ACTIONS
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-orange-50">
                      {filteredNotifications.map((item) => (
                        <tr
                          key={item._id}
                          className="transition hover:bg-orange-50/30"
                        >
                          <td className="max-w-[380px] px-5 py-4">
                            <button
                              onClick={() => setSelectedNotification(item)}
                              className="flex w-full items-start gap-3 text-left"
                            >
                              <span className="text-xl">
                                {getTypeIcon(item.type)}
                              </span>

                              <span className="min-w-0">
                                <span className="block truncate font-semibold">
                                  {item.title}
                                </span>

                                <span className="mt-1 block truncate text-xs text-stone-500">
                                  {item.message}
                                </span>
                              </span>
                            </button>
                          </td>

                          <td className="py-4">
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-medium ${getTypeStyle(item.type)}`}
                            >
                              {getTypeLabel(item.type)}
                            </span>
                          </td>

                          <td className="whitespace-nowrap py-4 text-xs text-stone-500">
                            {formatDate(item.createdAt)}
                          </td>

                          <td className="py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${item.isRead
                                  ? "bg-green-100 text-green-700"
                                  : "bg-orange-100 text-orange-800"
                                }`}
                            >
                              {item.isRead ? (
                                <CheckCircle2 size={12} />
                              ) : (
                                <Mail size={12} />
                              )}

                              {item.isRead ? "Read" : "Unread"}
                            </span>
                          </td>

                          <td className="py-4 pr-5">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => setSelectedNotification(item)}
                                className="rounded-lg border border-stone-200 px-3 py-2 text-xs font-semibold hover:bg-stone-50"
                              >
                                View
                              </button>

                              {!item.isRead && (
                                <button
                                  onClick={() => handleMarkRead(item._id)}
                                  disabled={actionLoading}
                                  title="Mark as read"
                                  className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100"
                                >
                                  <Check size={16} />
                                </button>
                              )}

                              <button
                                onClick={() => handleDelete(item._id)}
                                disabled={actionLoading}
                                title="Delete"
                                className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile cards */}

                <div className="space-y-3 p-3 lg:hidden">
                  {filteredNotifications.map((item) => (
                    <div
                      key={item._id}
                      className="rounded-xl border border-orange-100 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`rounded-md px-2 py-1 text-[11px] font-semibold ${getTypeStyle(item.type)}`}
                        >
                          {getTypeLabel(item.type)}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${item.isRead
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-800"
                            }`}
                        >
                          {item.isRead ? "Read" : "Unread"}
                        </span>
                      </div>

                      <button
                        onClick={() => setSelectedNotification(item)}
                        className="mt-3 block w-full text-left"
                      >
                        <h3 className="font-semibold leading-snug">
                          {getTypeIcon(item.type)} {item.title}
                        </h3>

                        <p className="mt-1.5 line-clamp-3 text-sm text-stone-600">
                          {item.message}
                        </p>
                      </button>

                      <div className="mt-3 flex items-center gap-1.5 text-xs text-stone-500">
                        <Clock size={13} />
                        {formatDate(item.createdAt)}
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setSelectedNotification(item)}
                          className="rounded-lg bg-stone-100 py-2.5 text-sm font-semibold"
                        >
                          View Details
                        </button>

                        {item.isRead ? (
                          <button
                            onClick={() => handleDelete(item._id)}
                            disabled={actionLoading}
                            className="flex items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2.5 text-sm font-semibold text-red-700"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        ) : (
                          <button
                            onClick={() => handleMarkRead(item._id)}
                            disabled={actionLoading}
                            className="flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold text-white"
                            style={{ background: BRAND }}
                          >
                            <Check size={14} />
                            Mark Read
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {!loading && filteredNotifications.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 px-4 py-3 text-xs text-stone-500">
                <span>
                  Showing {filteredNotifications.length} of {totalCount} notifications
                </span>

                <span>
                  Sorted by newest first
                </span>
              </div>
            )}
          </Card>
        </main>
      </div>

      {/* <MobileBottomNav /> */}

      {/* Create notification modal */}

      {showCreate && (
        <CreateNotification
          onCreated={() => fetchNotifications(true)}
          onClose={() => setShowCreate(false)}
        />
      )}

      {/* Notification details modal */}

      {selectedNotification && (
        <NotificationDetails
          notification={selectedNotification}
          onClose={() => setSelectedNotification(null)}
          onMarkRead={handleMarkRead}
          onDelete={handleDelete}
          actionLoading={actionLoading}
        />
      )}
    </div>
  );
}
