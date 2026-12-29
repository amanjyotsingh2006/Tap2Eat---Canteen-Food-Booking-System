
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  UtensilsCrossed,
  Search,
  LayoutDashboard,
  ClipboardList,
  Soup,
  Shapes,
  Users,
  Star,
  CreditCard,
  Store,
  Settings,
  RefreshCw,
  LogOut,
  ChevronDown,
  Calendar,
  Download,
  Eye,
  FileText,
  Menu,
  Bell,
  SlidersHorizontal,
  Wallet,
  CheckCircle2,
  Undo2,
  X,
  Hourglass,
  QrCode,
  IdCard,
  Receipt,
  Banknote,
  AlertCircle,
  ArrowUpRight,
  LoaderCircle,
  Filter,
} from "lucide-react";

import api from "../../../services/api.js";

const BRAND = "#A8350A";

const statusTone = {
  Settled: "border-green-200 bg-green-50 text-green-800",
  Pending: "border-yellow-300 bg-yellow-50 text-orange-800",
  Refunded: "border-red-200 bg-red-50 text-red-700",
  Failed: "border-red-200 bg-red-50 text-red-700",
};

const methodTone = {
  COD: "bg-orange-100 text-stone-800",
  UPI: "bg-indigo-50 text-indigo-700",
  Card: "bg-blue-50 text-blue-700",
  NET_BANKING: "bg-purple-50 text-purple-700",
  WALLET: "bg-green-50 text-green-700",
};

const methodLabels = {
  COD: "Cash on Delivery",
  UPI: "UPI",
  Card: "Card",
  NET_BANKING: "Net Banking",
  WALLET: "Wallet",
};

const statusLabels = {
  Settled: "Success / Settled",
  Pending: "Pending Verification",
  Refunded: "Refunded",
  Failed: "Failed",
};

const money = (amount) =>
  `${amount < 0 ? "-" : ""}₹${Math.abs(Number(amount || 0)).toFixed(2)}`;

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getPaymentStatus = (status) => {
  const statusMap = {
    Success: "Settled",
    Pending: "Pending",
    Refunded: "Refunded",
    Failed: "Failed",
  };

  return statusMap[status] || status || "Pending";
};

const getOrderItems = (order) => {
  if (!Array.isArray(order?.items) || order.items.length === 0) {
    return "Order details unavailable";
  }

  return order.items
    .map((item) => {
      const foodName =
        item.food?.name ||
        item.name ||
        item.foodName ||
        "Food item";

      return `${item.quantity || 1}x ${foodName}`;
    })
    .join(", ");
};

const getTransactionId = (payment) => {
  return payment.transactionId || "Not available";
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
    [ClipboardList, "Orders", "12 Active"],
    [Soup, "Food Items", "148"],
    [Shapes, "Categories"],
    [Users, "Customers"],
    [Star, "Reviews", "4.8 ★"],
    [CreditCard, "Payments", null, true],
    [Store, "Canteen Hub"],
    [Settings, "Settings"],
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-orange-100 bg-[#FFF6EF] lg:flex">
      <div className="flex items-center gap-3 px-5 py-5">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl text-white"
          style={{ background: BRAND }}
        >
          <UtensilsCrossed size={24} />
        </div>

        <div className="leading-tight">
          <div className="text-xl font-bold" style={{ color: BRAND }}>
            Tap2Eat
          </div>
          <div className="text-[11px] tracking-wide text-stone-700">
            ADMIN PORTAL • CAMPUS
          </div>
        </div>
      </div>

      <nav className="mt-3 flex-1 space-y-1 overflow-y-auto px-4">
        {nav.map(([Icon, label, badge, active]) => (
          <a
            key={label}
            href="#"
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] ${
              active
                ? "font-semibold text-white"
                : "text-stone-800 hover:bg-orange-100"
            }`}
            style={active ? { background: BRAND } : undefined}
          >
            <Icon size={19} />
            <span className="flex-1">{label}</span>

            {active && <i className="h-2 w-2 rounded-full bg-white" />}

            {badge && (
              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-stone-700">
                {badge}
              </span>
            )}
          </a>
        ))}
      </nav>

      <div className="px-4">
        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-100/70 py-3 text-sm font-medium"
          style={{ color: BRAND }}
        >
          <RefreshCw size={15} />
          Sync Gateways
        </button>
      </div>

      <div className="m-4 flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-100/50 p-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
        <div className="flex-1 text-xs leading-tight">
          <b>Administrator</b>
          <div className="text-stone-600">Tap2Eat Admin</div>
        </div>
        <LogOut size={16} />
      </div>
    </aside>
  );
}

/* ---------------- Desktop Topbar ---------------- */

function DesktopTopbar({ onRefresh, onExport, refreshing }) {
  return (
    <div className="hidden items-center gap-3 border-b border-orange-100 bg-[#FFF6EF] px-6 py-3 lg:flex">
      <div className="flex w-32 items-center gap-2 rounded-xl border border-orange-200 bg-white px-3 py-3 text-stone-500">
        <Search size={16} />
        <span className="text-xs">Search</span>
      </div>

      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-green-300 bg-green-50 px-4 py-2 text-xs text-green-900">
        <i className="h-2 w-2 shrink-0 rounded-full bg-green-600" />
        <span>Payment records connected to database</span>
      </div>

      <button className="flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-3 py-2 text-xs">
        <Store size={15} style={{ color: BRAND }} />
        All Counters
        <ChevronDown size={14} />
      </button>

      <button
        onClick={onExport}
        className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2 text-xs"
      >
        <Download size={15} />
        Export CSV
      </button>

      <button
        onClick={onRefresh}
        disabled={refreshing}
        className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
        style={{ background: BRAND }}
      >
        <RefreshCw
          size={16}
          className={refreshing ? "animate-spin" : ""}
        />
        Refresh
      </button>
    </div>
  );
}

/* ---------------- Mobile Header ---------------- */

function MobileHeader() {
  return (
    <>
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:hidden">
        <Menu size={22} />

        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
          style={{ background: BRAND }}
        >
          <UtensilsCrossed size={20} />
        </div>

        <div
          className="flex items-center gap-1.5 text-xl font-bold"
          style={{ color: BRAND }}
        >
          Tap2Eat
          <span className="rounded bg-orange-100 px-1.5 text-[10px] font-semibold">
            ADMIN
          </span>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <Search size={19} />
          <span className="relative">
            <Bell size={19} />
          </span>
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 bg-orange-50 px-4 py-3 text-sm lg:hidden">
        <span className="text-stone-600">
          Financials <span className="mx-1">›</span>
          <b style={{ color: BRAND }}>Payments</b>
        </span>

        <span className="flex items-center gap-1.5 rounded-full border border-green-200 bg-white px-3 py-1.5 text-[11px] text-green-800">
          <i className="h-2 w-2 rounded-full bg-green-600" />
          Database Connected
        </span>
      </div>
    </>
  );
}

/* ---------------- Desktop Table ---------------- */

function DesktopTable({
  txns,
  selected,
  setSelected,
  onOpen,
}) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] text-left text-sm">
          <thead className="bg-orange-50/70 text-xs font-semibold text-stone-800">
            <tr>
              <th className="w-12 p-4">#</th>
              {[
                "Transaction & Reference",
                "Order",
                "Customer",
                "Payment Method",
                "Amount",
                "Status",
                "Timestamp",
              ].map((heading) => (
                <th key={heading} className="p-3">
                  {heading}
                </th>
              ))}
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-orange-100">
            {txns.map((transaction) => (
              <tr
                key={transaction.id}
                onClick={() => setSelected(transaction.id)}
                className={`cursor-pointer ${
                  selected === transaction.id
                    ? "bg-orange-50/70 shadow-[inset_4px_0_0_#A8350A]"
                    : "hover:bg-orange-50/40"
                }`}
              >
                <td className="p-4">
                  <input
                    type="radio"
                    checked={selected === transaction.id}
                    onChange={() => setSelected(transaction.id)}
                    onClick={(event) => event.stopPropagation()}
                    aria-label="Select transaction"
                  />
                </td>

                <td className="p-3">
                  <div className="font-semibold">
                    {transaction.id}
                  </div>
                  <div className="text-xs text-stone-500">
                    {transaction.utr}
                  </div>
                </td>

                <td className="p-3">
                  <div className="font-semibold" style={{ color: BRAND }}>
                    {transaction.orderNumber}
                  </div>
                  <div className="text-xs text-stone-500">
                    {transaction.orderId}
                  </div>
                </td>

                <td className="p-3">
                  <div className="font-semibold">
                    {transaction.name}
                  </div>
                  <div className="text-xs text-stone-500">
                    {transaction.email || transaction.phone || "Customer"}
                  </div>
                </td>

                <td className="p-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs ${
                      methodTone[transaction.paymentMethod] ||
                      "bg-stone-100 text-stone-700"
                    }`}
                  >
                    {transaction.paymentMethod === "UPI" ? (
                      <QrCode size={13} />
                    ) : (
                      <CreditCard size={13} />
                    )}
                    {transaction.method}
                  </span>
                </td>

                <td className="p-3 font-bold">
                  {money(transaction.amt)}
                </td>

                <td className="p-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${
                      statusTone[transaction.status] ||
                      "border-stone-200 bg-stone-50 text-stone-700"
                    }`}
                  >
                    {transaction.status === "Settled" ? (
                      <CheckCircle2 size={13} />
                    ) : transaction.status === "Pending" ? (
                      <Hourglass size={13} />
                    ) : (
                      <Undo2 size={13} />
                    )}
                    {transaction.status}
                  </span>
                </td>

                <td className="p-3 text-xs">
                  {transaction.when}
                </td>

                <td className="p-3">
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpen(transaction);
                    }}
                    className="rounded-lg p-2 hover:bg-orange-100"
                    aria-label="View transaction"
                  >
                    <Eye size={18} style={{ color: BRAND }} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

/* ---------------- Mobile Card ---------------- */

function MobileCard({ t, onOpen }) {
  return (
    <div
      className={`rounded-2xl border bg-white p-4 ${
        t.status === "Pending"
          ? "border-yellow-300"
          : "border-orange-100"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <b className="text-sm">{t.id}</b>
          <div className="mt-1 text-xs text-stone-500">
            Order: {t.orderNumber}
          </div>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
            statusTone[t.status] || "border-stone-200 bg-stone-50"
          }`}
        >
          {t.status}
        </span>
      </div>

      <div className="mt-3 rounded-xl bg-orange-50/70 p-3 text-sm">
        <b>{t.name}</b>
        <div className="mt-1 text-xs text-stone-600">
          {t.email || t.phone || "Customer"}
        </div>
        <div className="mt-2 text-xs text-stone-700">
          {t.items}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 text-xs">
          <span style={{ color: BRAND }}>
            {t.paymentMethod === "UPI" ? (
              <QrCode size={17} />
            ) : (
              <CreditCard size={17} />
            )}
          </span>
          <span className="truncate">{t.method}</span>
        </div>

        <b className="text-xl">{money(t.amt)}</b>
      </div>

      <div className="mt-2 text-xs text-stone-500">
        {t.when}
      </div>

      <button
        onClick={onOpen}
        className="ml-auto mt-3 flex items-center gap-2 rounded-lg bg-orange-100 px-4 py-2 text-sm font-medium"
        style={{ color: BRAND }}
      >
        <Receipt size={15} />
        View Details
      </button>
    </div>
  );
}

/* ---------------- Payment Detail Sheet ---------------- */

function PaymentSheet({
  transaction,
  onClose,
  onCollect,
  onRefund,
  actionLoading,
}) {
  if (!transaction) return null;

  const rows = [
    ["Transaction ID", transaction.id],
    ["Transaction Reference", transaction.utr],
    ["Customer", transaction.name],
    ["Email", transaction.email || "Not available"],
    ["Phone", transaction.phone || "Not available"],
    ["Order ID", transaction.orderId],
    ["Order Items", transaction.items],
    ["Payment Method", transaction.method],
    ["Payment Date", transaction.when],
  ];

  return (
    <div
      className="fixed inset-0 z-40 flex items-end bg-black/40 lg:items-center lg:justify-center lg:p-6"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl lg:max-w-xl lg:rounded-3xl"
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone-300 lg:hidden" />

        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs text-stone-600">
              Payment Details
            </div>
            <h2 className="mt-1 break-all text-xl font-bold">
              Transaction #{transaction.id}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-orange-100 p-2.5"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-orange-50 p-5">
          <div>
            <div className="text-xs text-stone-700">
              Payment Amount
            </div>
            <div
              className="mt-1 text-3xl font-bold"
              style={{ color: BRAND }}
            >
              {money(transaction.amt)}
            </div>
          </div>

          <span
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
              statusTone[transaction.status] || ""
            }`}
          >
            {statusLabels[transaction.status] || transaction.status}
          </span>
        </div>

        <dl className="mt-3 divide-y divide-orange-100 text-sm">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:gap-4"
            >
              <dt className="shrink-0 text-stone-500">{label}</dt>
              <dd className="break-all text-left font-medium sm:text-right">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {transaction.status === "Pending" &&
            transaction.paymentMethod === "COD" && (
              <button
                onClick={() => onCollect(transaction.id)}
                disabled={actionLoading}
                className="flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white disabled:opacity-60"
                style={{ background: BRAND }}
              >
                {actionLoading ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={16} />
                )}
                Collect COD Payment
              </button>
            )}

          {transaction.status === "Settled" && (
            <button
              onClick={() => onRefund(transaction.id)}
              disabled={actionLoading}
              className="flex items-center justify-center gap-2 rounded-xl bg-red-100 py-3.5 text-sm font-semibold text-red-800 disabled:opacity-60"
            >
              {actionLoading ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <Undo2 size={16} />
              )}
              Mark as Refunded
            </button>
          )}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-stone-500">
          Refund action updates the payment and order status in your
          database. It does not initiate an actual bank or payment
          gateway refund.
        </p>

        <button
          onClick={onClose}
          className="mt-4 block w-full text-center text-sm text-stone-600"
        >
          Close Details
        </button>
      </div>
    </div>
  );
}

/* ---------------- Main Page ---------------- */

export default function PaymentsManagement() {
  const [txns, setTxns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [selected, setSelected] = useState("");
  const [sheet, setSheet] = useState(null);

  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");

  /* Fetch payments from backend */

  const fetchPayments = useCallback(async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");
      setSuccessMessage("");

      const response = await api.get("/payments/admin/all");

      const payments = response.data?.data || [];

      const formattedPayments = payments.map((payment) => {
        const order =
          payment.order && typeof payment.order === "object"
            ? payment.order
            : {};

        const user =
          payment.user && typeof payment.user === "object"
            ? payment.user
            : {};

        const paymentStatus = getPaymentStatus(
          payment.paymentStatus
        );

        return {
          id: payment._id,
          orderId: order._id || payment.order || "N/A",
          orderNumber:
            order.orderNumber ||
            order._id ||
            "N/A",

          name: user.fullName || "Unknown customer",
          email: user.email || "",
          phone: user.phone || "",

          paymentMethod: payment.paymentMethod,
          method:
            methodLabels[payment.paymentMethod] ||
            payment.paymentMethod ||
            "Unknown",

          amt: Number(payment.amount || 0),
          status: paymentStatus,

          utr: getTransactionId(payment),
          items: getOrderItems(order),

          when: formatDate(payment.createdAt),
          createdAt: payment.createdAt,

          raw: payment,
        };
      });

      setTxns(formattedPayments);

      setSelected((previous) => {
        if (
          previous &&
          formattedPayments.some((item) => item.id === previous)
        ) {
          return previous;
        }

        return formattedPayments[0]?.id || "";
      });
    } catch (err) {
      console.error("Fetch payments error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to fetch payments. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  /* Dynamic statistics */

  const stats = useMemo(() => {
    const settled = txns.filter((t) => t.status === "Settled");
    const pending = txns.filter((t) => t.status === "Pending");
    const refunded = txns.filter((t) => t.status === "Refunded");
    const failed = txns.filter((t) => t.status === "Failed");

    const revenue = settled.reduce(
      (sum, item) => sum + item.amt,
      0
    );

    const pendingAmount = pending.reduce(
      (sum, item) => sum + item.amt,
      0
    );

    const refundedAmount = refunded.reduce(
      (sum, item) => sum + Math.abs(item.amt),
      0
    );

    const successRate =
      txns.length > 0
        ? ((settled.length / txns.length) * 100).toFixed(1)
        : "0.0";

    return [
      {
        label: "Total Settled Revenue",
        mobileLabel: "Revenue",
        value: money(revenue),
        icon: Banknote,
        iconClass: "bg-orange-100",
        subtitle: `${settled.length} successful payments`,
        color: "text-green-700",
      },
      {
        label: "Successful Payments",
        mobileLabel: "Successful",
        value: settled.length,
        icon: CheckCircle2,
        iconClass: "bg-green-100 text-green-700",
        subtitle: `${successRate}% success rate`,
        color: "text-green-700",
      },
      {
        label: "Pending / Processing",
        mobileLabel: "Pending",
        value: pending.length,
        icon: Hourglass,
        iconClass: "bg-yellow-100 text-orange-700",
        subtitle: `${money(pendingAmount)} awaiting collection`,
        color: "text-orange-800",
      },
      {
        label: "Refunds & Disputes",
        mobileLabel: "Refunds",
        value: refunded.length,
        icon: Undo2,
        iconClass: "bg-red-100 text-red-700",
        subtitle: `${money(refundedAmount)} refunded • ${failed.length} failed`,
        color: "text-red-700",
      },
    ];
  }, [txns]);

  /* Search and filtering */

  const filteredTxns = useMemo(() => {
    return txns.filter((transaction) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        [
          transaction.id,
          transaction.utr,
          transaction.orderNumber,
          transaction.orderId,
          transaction.name,
          transaction.email,
          transaction.phone,
          transaction.method,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(searchValue)
          );

      const matchesStatus =
        statusFilter === "All" ||
        transaction.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" ||
        transaction.paymentMethod === methodFilter;

      const matchesTab =
        tab === "All" ||
        (tab === "COD" && transaction.paymentMethod === "COD") ||
        (tab === "UPI" && transaction.paymentMethod === "UPI") ||
        (tab === "Card" &&
          ["Card", "NET_BANKING", "WALLET"].includes(
            transaction.paymentMethod
          )) ||
        (tab === "Refunds" && transaction.status === "Refunded");

      return (
        matchesSearch &&
        matchesStatus &&
        matchesMethod &&
        matchesTab
      );
    });
  }, [txns, search, statusFilter, methodFilter, tab]);

  const sheetTxn = txns.find((t) => t.id === sheet);

  /* Collect COD payment */

  const handleCollect = async (paymentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to mark this COD payment as collected?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccessMessage("");

      const response = await api.patch(
        `/payments/collect/${paymentId}`
      );

      setSuccessMessage(
        response.data?.message ||
          "COD payment collected successfully."
      );

      await fetchPayments(true);
    } catch (err) {
      console.error("Collect payment error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to collect payment."
      );
    } finally {
      setActionLoading(false);
    }
  };

  /* Refund payment */

  const handleRefund = async (paymentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to mark this payment as refunded? This updates the database status only."
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccessMessage("");

      const response = await api.patch(
        `/payments/refund/${paymentId}`
      );

      setSuccessMessage(
        response.data?.message ||
          "Payment marked as refunded successfully."
      );

      await fetchPayments(true);
    } catch (err) {
      console.error("Refund payment error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to refund payment."
      );
    } finally {
      setActionLoading(false);
    }
  };

  /* Export CSV */

  const exportCSV = () => {
    if (filteredTxns.length === 0) {
      setError("There are no payment records to export.");
      return;
    }

    const headers = [
      "Transaction ID",
      "Transaction Reference",
      "Order ID",
      "Customer",
      "Email",
      "Phone",
      "Payment Method",
      "Amount",
      "Status",
      "Date",
    ];

    const rows = filteredTxns.map((transaction) => [
      transaction.id,
      transaction.utr,
      transaction.orderId,
      transaction.name,
      transaction.email,
      transaction.phone,
      transaction.method,
      transaction.amt,
      transaction.status,
      transaction.when,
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
    link.download = "tap2eat-payments.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const tabs = [
    { label: "All", title: `All Payments (${txns.length})` },
    {
      label: "COD",
      title: `Cash on Delivery (${txns.filter((t) => t.paymentMethod === "COD").length})`,
    },
    {
      label: "UPI",
      title: `UPI (${txns.filter((t) => t.paymentMethod === "UPI").length})`,
    },
    {
      label: "Card",
      title: "Cards / Net Banking / Wallet",
    },
    {
      label: "Refunds",
      title: `Refunds (${txns.filter((t) => t.status === "Refunded").length})`,
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] pb-8 text-stone-900">
      {/* <Sidebar /> */}

      <div className="min-w-0 flex-1">
        {/* <DesktopTopbar
          onRefresh={() => fetchPayments(true)}
          onExport={exportCSV}
          refreshing={refreshing}
        />

        <MobileHeader /> */}

        <main className="w-full">

          {/* Desktop Heading */}

          <div className="hidden items-start justify-between gap-4 lg:flex">
            <div>
              <div className="text-xs text-stone-500">
                Admin <span className="mx-1">/</span>
                Payments <span className="mx-1"></span>
              </div>

              <h1 className="mt-2 text-4xl font-bold">
                Payments Management
              </h1>

              <p className="mt-2 text-stone-600">
                Track customer payments, COD collections, payment
                statuses and refunds.
              </p>
            </div>

            <button
              onClick={() => fetchPayments(true)}
              disabled={refreshing}
              className="flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-5 py-2.5 text-xs disabled:opacity-60"
            >
              <RefreshCw
                size={14}
                className={refreshing ? "animate-spin" : ""}
                style={{ color: BRAND }}
              />
              {refreshing ? "Refreshing..." : "Refresh Payments"}
            </button>
          </div>

          {/* Mobile Heading */}

          <div className="flex items-center justify-between lg:hidden">
            <h1 className="text-lg font-bold">
              Daily Collection Summary
            </h1>
            <button
              onClick={() => fetchPayments(true)}
              disabled={refreshing}
              className="flex items-center gap-1 text-xs font-semibold"
              style={{ color: BRAND }}
            >
              <RefreshCw
                size={14}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {/* Success Message */}

          {successMessage && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800">
              <CheckCircle2 size={18} />
              {successMessage}
              <button
                onClick={() => setSuccessMessage("")}
                className="ml-auto"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* Error Message */}

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle size={18} />
              <span className="flex-1">{error}</span>
              <button
                onClick={() => fetchPayments(true)}
                className="font-semibold underline"
              >
                Retry
              </button>
              <button onClick={() => setError("")}>
                <X size={16} />
              </button>
            </div>
          )}

          {/* Statistics */}

          <section className="mt-4 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-4 lg:gap-5">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <Card key={stat.label} className="p-4 lg:p-5">
                  <div className="flex items-start justify-between gap-2 text-xs text-stone-700 lg:text-sm">
                    <span>
                      <span className="hidden lg:inline">
                        {stat.label}
                      </span>
                      <span className="lg:hidden">
                        {stat.mobileLabel}
                      </span>
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg lg:h-11 lg:w-11 ${stat.iconClass}`}
                      style={
                        stat.iconClass === "bg-orange-100"
                          ? { color: BRAND }
                          : undefined
                      }
                    >
                      <Icon size={17} />
                    </span>
                  </div>

                  <div className="mt-1 break-words text-xl font-bold lg:mt-4 lg:text-3xl">
                    {stat.value}
                  </div>

                  <div
                    className={`mt-2 text-[11px] lg:text-xs ${stat.color}`}
                  >
                    {stat.subtitle}
                  </div>
                </Card>
              );
            })}
          </section>

          {/* Loading */}

          {loading && (
            <div className="flex min-h-[250px] items-center justify-center gap-3 text-stone-600">
              <LoaderCircle
                size={24}
                className="animate-spin"
                style={{ color: BRAND }}
              />
              Loading payment records...
            </div>
          )}

          {/* Payment Content */}

          {!loading && !error && (
            <>
              {/* Filters */}

              <Card className="mt-6 p-4 lg:p-5">
                <div className="flex gap-2 overflow-x-auto pb-4">
                  {tabs.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setTab(item.label)}
                      className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm ${
                        tab === item.label
                          ? "font-semibold text-white"
                          : "bg-orange-50 text-stone-800"
                      }`}
                      style={
                        tab === item.label
                          ? { background: BRAND }
                          : undefined
                      }
                    >
                      {item.title}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-3 border-t border-orange-100 pt-4 md:flex-row md:flex-wrap md:items-center">
                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-orange-200 px-3 py-2.5">
                    <Search size={16} className="text-stone-500" />
                    <input
                      type="text"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search transaction, customer, order..."
                      className="w-full bg-transparent text-sm outline-none"
                    />
                    {search && (
                      <button onClick={() => setSearch("")}>
                        <X size={15} />
                      </button>
                    )}
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(event) =>
                      setStatusFilter(event.target.value)
                    }
                    className="rounded-xl border border-orange-200 bg-orange-50/50 px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Settled">Settled</option>
                    <option value="Pending">Pending</option>
                    <option value="Refunded">Refunded</option>
                    <option value="Failed">Failed</option>
                  </select>

                  <select
                    value={methodFilter}
                    onChange={(event) =>
                      setMethodFilter(event.target.value)
                    }
                    className="rounded-xl border border-orange-200 bg-orange-50/50 px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="All">All Methods</option>
                    <option value="COD">COD</option>
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                    <option value="NET_BANKING">Net Banking</option>
                    <option value="WALLET">Wallet</option>
                  </select>

                  <button
                    onClick={exportCSV}
                    className="flex items-center justify-center gap-2 rounded-xl bg-orange-100 px-4 py-2.5 text-sm font-medium"
                    style={{ color: BRAND }}
                  >
                    <Download size={16} />
                    Export CSV
                  </button>
                </div>
              </Card>

              {/* Results */}

              <div className="mt-5 flex items-center justify-between gap-3">
                <h2 className="font-bold">
                  Recent Transactions
                </h2>
                <span className="text-xs text-stone-500">
                  Showing {filteredTxns.length} of {txns.length}
                </span>
              </div>

              {filteredTxns.length === 0 ? (
                <Card className="mt-4 flex flex-col items-center justify-center px-4 py-12 text-center">
                  <Receipt
                    size={36}
                    className="text-stone-300"
                  />
                  <h3 className="mt-3 font-semibold">
                    No payment records found
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">
                    Try changing your search or filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setStatusFilter("All");
                      setMethodFilter("All");
                      setTab("All");
                    }}
                    className="mt-4 rounded-lg bg-orange-100 px-4 py-2 text-sm font-semibold"
                    style={{ color: BRAND }}
                  >
                    Clear Filters
                  </button>
                </Card>
              ) : (
                <>
                  {/* Desktop Table */}

                  <div className="mt-4 hidden lg:block">
                    <DesktopTable
                      txns={filteredTxns}
                      selected={selected}
                      setSelected={setSelected}
                      onOpen={(transaction) =>
                        setSheet(transaction.id)
                      }
                    />
                  </div>

                  {/* Mobile Cards */}

                  <div className="mt-4 space-y-3 lg:hidden">
                    {filteredTxns.map((transaction) => (
                      <MobileCard
                        key={transaction.id}
                        t={transaction}
                        onOpen={() => setSheet(transaction.id)}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </main>
      </div>

      {/* Details Panel */}

      {sheetTxn && (
        <PaymentSheet
          transaction={sheetTxn}
          onClose={() => setSheet(null)}
          onCollect={handleCollect}
          onRefund={handleRefund}
          actionLoading={actionLoading}
        />
      )}
    </div>
  );
}
