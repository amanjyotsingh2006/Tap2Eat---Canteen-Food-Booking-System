
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  Check,
  CheckCircle2,
  ChefHat,
  Bell,
  Clock,
  Timer,
  Ticket,
  Store,
  Headset,
  Phone,
  ArrowLeft,
  RefreshCw,
  HelpCircle,
  MapPin,
  X,
  Tag,
  GraduationCap,
  UtensilsCrossed,
  Search,
  ShoppingBag,
  ShieldCheck,
  Mail,
  ListOrdered,
  Package,
  Compass,
  User,
  Download,
  Share2,
  Copy,
  ClipboardList,
  AlertCircle,
  Ban,
} from "lucide-react";

import api from "../../../services/api.js";

const REFRESH_INTERVAL = 15000;

const inr = (amount = 0) =>
  "₹" +
  Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const STAGES = [
  {
    t: "Order Placed",
    status: "Pending",
    sub: "Your order has been received",
    m: "Order successfully placed",
    Icon: Check,
  },
  {
    t: "Preparing",
    status: "Preparing",
    sub: "Kitchen is preparing your meal",
    m: "Your food is being prepared",
    Icon: ChefHat,
  },
  {
    t: "Ready for Pickup",
    status: "Ready",
    sub: "Your order is ready",
    m: "Collect your order from the canteen",
    Icon: Bell,
  },
  {
    t: "Completed",
    status: "Completed",
    sub: "Your order has been completed",
    m: "Order successfully completed",
    Icon: CheckCircle2,
  },
];

function Modal({ title, onClose, children }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
        className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl p-5 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">{title}</h2>

          <button onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

const TrackOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [spin, setSpin] = useState(false);
  const [modal, setModal] = useState(null);
  const [copied, setCopied] = useState("");
  const [toast, setToast] = useState("");
  const [cancelling, setCancelling] = useState(false);

  const toastTimer = useRef(null);

  // --------------------------------------------------
  // Toast
  // --------------------------------------------------

  const say = (message) => {
    setToast(message);

    clearTimeout(toastTimer.current);

    toastTimer.current = setTimeout(() => {
      setToast("");
    }, 2400);
  };

  useEffect(() => {
    return () => {
      clearTimeout(toastTimer.current);
    };
  }, []);

  // --------------------------------------------------
  // Fetch individual order
  // --------------------------------------------------

  const fetchOrder = async (showLoader = false) => {
    if (!id) {
      setError("Invalid order ID.");
      setLoading(false);
      return;
    }

    try {
      if (showLoader) setSpin(true);

      const response = await api.get(`/orders/getOrder/${id}`);

      const fetchedOrder = response.data?.data;

      if (!fetchedOrder?._id) {
        throw new Error("Invalid order response received.");
      }

      setOrder(fetchedOrder);
      setError("");
    } catch (err) {
      console.error("Fetch order error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to fetch order details."
      );
    } finally {
      setLoading(false);
      setSpin(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchOrder();

    return () => {
      clearTimeout(toastTimer.current);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // --------------------------------------------------
  // Auto refresh actual backend order status
  // --------------------------------------------------

  useEffect(() => {
    if (!id || !order?._id) return;

    if (
      ["Completed", "Cancelled"].includes(order.status)
    ) {
      return;
    }

    const interval = setInterval(() => {
      fetchOrder();
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, order?._id, order?.status]);

  const refresh = async () => {
    await fetchOrder(true);
    say("Order details refreshed.");
  };

  // --------------------------------------------------
  // Order data
  // --------------------------------------------------

  const items = order?.items || [];

  const subtotal = items.reduce((sum, item) => {
    return (
      sum +
      Number(item.price || 0) *
        Number(item.quantity || 0)
    );
  }, 0);

  const total = Number(order?.totalAmount || 0);

  const currentStatus = order?.status || "Pending";

  const stage = STAGES.findIndex(
    (item) => item.status === currentStatus
  );

  const done = currentStatus === "Completed";
  const ready = currentStatus === "Ready";
  const cancelled = currentStatus === "Cancelled";

  const statusLabel = cancelled
    ? "Order Cancelled"
    : done
    ? "Completed"
    : ready
    ? "Ready for Pickup"
    : currentStatus === "Preparing"
    ? "In Kitchen • Preparing"
    : "Order Placed";

  const progress = {
    Pending: 15,
    Preparing: 50,
    Ready: 85,
    Completed: 100,
    Cancelled: 0,
  }[currentStatus] ?? 0;

  const stageState = (index) => {
    if (cancelled) return "todo";

    if (done || index < stage) return "done";

    if (index === stage) return "active";

    return "todo";
  };

  const stageTime = (index) => {
    if (index === 0 && order?.createdAt) {
      return new Date(order.createdAt).toLocaleTimeString(
        "en-IN",
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      );
    }

    if (done && index <= stage) {
      return index === stage ? "Completed" : "Done";
    }

    if (index < stage) return "Completed";

    if (index === stage) return "Current status";

    return "Awaiting update";
  };

  const orderDate = order?.createdAt
    ? new Date(order.createdAt).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "Not available";

  // --------------------------------------------------
  // Copy
  // --------------------------------------------------

  const copy = async (text, key, message) => {
    try {
      await navigator.clipboard.writeText(String(text));

      setCopied(key);
      say(message);

      setTimeout(() => {
        setCopied("");
      }, 1500);
    } catch (err) {
      console.error("Copy error:", err);
      say("Unable to copy.");
    }
  };

  // --------------------------------------------------
  // Share order
  // --------------------------------------------------

  const share = async () => {
    const url =
      `${window.location.origin}/track/${order._id}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Order ${order.orderNumber}`,
          url,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          copy(url, "share", "Tracking link copied");
        }
      }
    } else {
      copy(url, "share", "Tracking link copied");
    }
  };

  // --------------------------------------------------
  // Invoice
  // --------------------------------------------------

  const invoice = () => {
    const lines = [
      "Tap2Eat Order Invoice",
      `Order Number: ${order.orderNumber}`,
      `Order ID: ${order._id}`,
      `Date: ${orderDate}`,
      "",
      "Items:",
      ...items.map(
        (item) =>
          `${item.food?.name || "Food item"} x${item.quantity} - ${inr(
            Number(item.price || 0) *
              Number(item.quantity || 0)
          )}`
      ),
      "",
      `Total: ${inr(total)}`,
      `Payment Status: ${order.paymentStatus}`,
      `Order Status: ${currentStatus}`,
      `Delivery Address: ${order.deliveryAddress || "N/A"}`,
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `invoice-${order.orderNumber}.txt`;

    anchor.click();

    URL.revokeObjectURL(url);

    say("Invoice downloaded.");
  };

  // --------------------------------------------------
  // Cancel order
  // --------------------------------------------------

  const cancelOrder = async () => {
    try {
      setCancelling(true);

      const response = await api.patch(
        `/orders/cancelOrder/${order._id}`
      );

      const updatedOrder = response.data?.data;

      if (updatedOrder) {
        setOrder((previous) => ({
          ...previous,
          ...updatedOrder,
        }));
      } else {
        await fetchOrder();
      }

      setModal(null);

      say("Order cancelled successfully.");
    } catch (err) {
      console.error("Cancel order error:", err);

      say(
        err.response?.data?.message ||
          "Unable to cancel this order."
      );
    } finally {
      setCancelling(false);
    }
  };

  const canCancel =
    order?.status === "Pending" &&
    order?.paymentStatus !== "Success";

  // --------------------------------------------------
  // Loading
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gap-3 bg-orange-50/60">
        <RefreshCw
          size={28}
          className="animate-spin text-orange-700"
        />
        <p className="font-medium">Loading order details...</p>
      </div>
    );
  }

  // --------------------------------------------------
  // Error
  // --------------------------------------------------

  if (error || !order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-orange-50/60 px-4">
        <AlertCircle size={42} className="text-red-500" />

        <p className="text-red-600 text-center">
          {error || "Order not found."}
        </p>

        <button
          onClick={() => navigate("/orders")}
          className="bg-orange-800 text-white px-5 py-2 rounded-lg"
        >
          Back to My Orders
        </button>
      </div>
    );
  }

  // --------------------------------------------------
  // Main UI
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-orange-50/60 text-stone-800 pb-40 lg:pb-0">

      {/* Desktop header */}

      <header className="hidden lg:flex items-center gap-8 bg-white border-b border-orange-100 px-8 py-2.5">
        <span className="font-bold text-2xl text-orange-800 flex items-center gap-2">
          <UtensilsCrossed size={22} />
          Tap2Eat
        </span>

        <div className="flex items-center gap-2 w-64 border border-orange-100 rounded-full bg-orange-50 px-3 py-1.5 text-sm text-stone-400">
          <Search size={14} />
          Search meal, canteen stall…
        </div>

        <nav className="flex gap-8 text-sm ml-auto">
          <button onClick={() => navigate("/menu")}>
            Menu
          </button>

          <button
            onClick={() => navigate("/orders")}
            className="text-orange-800 font-semibold border-b-2 border-orange-800 pb-1"
          >
            Orders
          </button>

          <button onClick={() => navigate("/canteens")}>
            Canteens
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/notifications")}>
            <Bell size={18} />
          </button>

          <button
            onClick={() => navigate("/cart")}
            className="flex items-center gap-2 border border-orange-200 rounded-full px-3 py-1.5 text-sm"
          >
            <ShoppingBag size={14} />
            Cart
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2"
          >
            <span className="w-9 h-9 rounded-full bg-orange-200 text-orange-900 grid place-items-center">
              <User size={17} />
            </span>

            <span className="text-xs leading-tight">
              <b className="block">
                {order.user?.fullName || "My Account"}
              </b>
              {order.user?.email || "Tap2Eat User"}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile header */}

      <header className="lg:hidden sticky top-0 z-20 bg-white border-b border-orange-100 flex items-center gap-3 px-4 py-3">
        <button
          onClick={() => navigate("/orders")}
          aria-label="Back"
        >
          <ArrowLeft size={22} />
        </button>

        <div className="flex-1">
          <h1 className="font-bold leading-tight">
            Track Order
          </h1>

          <p className="text-xs text-stone-500">
            {order.orderNumber}
          </p>
        </div>

        <button
          onClick={() => setModal("help")}
          aria-label="Help"
        >
          <HelpCircle size={22} />
        </button>

        <button
          onClick={refresh}
          disabled={spin}
          aria-label="Refresh"
          className="text-orange-800"
        >
          <RefreshCw
            size={20}
            className={spin ? "animate-spin" : ""}
          />
        </button>
      </header>

      <main className="mx-auto px-4 lg:px-6 py-4 lg:py-5 space-y-5">

        <p className="hidden lg:block text-xs text-stone-500">
          Home › Orders › {order.orderNumber} ›
          <span className="text-orange-800 font-medium">
            {" "}Live Tracking
          </span>
        </p>

        {/* Order header */}

        <section className="bg-white border border-orange-100 rounded-2xl p-4 lg:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="hidden lg:block text-2xl font-bold">
                  Order {order.orderNumber}
                </h2>

                <button
                  onClick={() =>
                    copy(
                      order.orderNumber,
                      "id",
                      "Order number copied"
                    )
                  }
                  className="hidden lg:block text-stone-500"
                >
                  {copied === "id" ? (
                    <Check size={16} />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>

                <span className="flex items-center gap-2 bg-orange-800 text-white font-bold rounded-full px-4 py-2 text-sm">
                  <Ticket size={16} />
                  {order.orderNumber}
                </span>
              </div>

              <p className="lg:hidden mt-3 font-semibold text-orange-800 flex items-center gap-2">
                <i
                  className={`w-3 h-3 rounded-full ${
                    cancelled
                      ? "bg-red-600"
                      : done
                      ? "bg-emerald-600"
                      : "bg-orange-700"
                  }`}
                />
                {statusLabel}
              </p>

              <p className="hidden lg:flex items-center gap-4 text-sm text-stone-600 mt-3">
                <span className="flex items-center gap-1.5">
                  <Clock size={14} />
                  {orderDate}
                </span>
                •
                <span className="flex items-center gap-1.5">
                  <Store size={14} />
                  {order.deliveryAddress}
                </span>
              </p>
            </div>

            <div className="hidden lg:flex flex-wrap gap-2 justify-end max-w-xs">
              <button
                onClick={invoice}
                className="flex items-center gap-2 text-xs border border-stone-300 rounded-lg px-3 py-2 hover:bg-stone-50"
              >
                <Download size={13} />
                Download Invoice
              </button>

              <button
                onClick={share}
                className="flex items-center gap-2 text-xs border border-stone-300 rounded-lg px-3 py-2 hover:bg-stone-50"
              >
                <Share2 size={13} />
                Share Order
              </button>

              <button
                onClick={() => setModal("help")}
                className="flex items-center gap-2 text-xs bg-stone-200 rounded-lg px-3 py-2 hover:bg-stone-300"
              >
                <Headset size={13} />
                Support
              </button>
            </div>
          </div>

          {/* Mobile progress */}

          <div className="lg:hidden mt-4 rounded-xl border border-orange-200 bg-orange-50 p-3">
            <div className="flex justify-between items-center text-sm font-semibold">
              <span className="flex items-center gap-2">
                <Timer size={16} className="text-orange-700" />
                {cancelled
                  ? "Order cancelled"
                  : done
                  ? "Order completed!"
                  : ready
                  ? "Your order is ready!"
                  : statusLabel}
              </span>

              <span className="text-stone-600 font-normal">
                {progress}%
              </span>
            </div>

            <div className="h-2 bg-orange-100 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-orange-600 rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-xs mt-2 text-stone-600">
              Status based on the latest order update
            </p>
          </div>
        </section>

        {/* Cancelled message */}

        {cancelled && (
          <section className="bg-red-50 border border-red-200 rounded-2xl p-4 flex gap-3">
            <Ban className="text-red-600 shrink-0" />

            <div>
              <h3 className="font-bold text-red-800">
                Order Cancelled
              </h3>

              <p className="text-sm text-red-700">
                This order has been cancelled.
                Contact support if you have questions about your payment.
              </p>
            </div>
          </section>
        )}

        {/* Desktop timeline */}

        <section className="hidden lg:block bg-white border border-orange-100 rounded-2xl px-8 py-8">
          <ol className="grid grid-cols-4 relative">
            {STAGES.map((s, index) => {
              const state = stageState(index);
              const Icon = s.Icon;

              return (
                <li
                  key={s.t}
                  className="relative flex flex-col items-center text-center"
                >
                  {index > 0 && (
                    <span
                      className={`absolute top-6 right-1/2 w-full h-0.5 -z-0 ${
                        index <= stage && !cancelled
                          ? "bg-orange-800"
                          : "bg-stone-300"
                      }`}
                    />
                  )}

                  <span
                    className={`relative z-10 w-12 h-12 rounded-full grid place-items-center border-2 ${
                      state === "done"
                        ? "bg-orange-800 border-orange-800 text-white"
                        : state === "active"
                        ? "bg-orange-600 border-orange-200 text-white ring-4 ring-orange-100"
                        : "bg-stone-100 border-stone-300 text-stone-400"
                    }`}
                  >
                    <Icon size={20} />
                  </span>

                  <p
                    className={`mt-3 font-semibold text-sm ${
                      state === "active"
                        ? "text-orange-800"
                        : state === "todo"
                        ? "text-stone-500"
                        : ""
                    }`}
                  >
                    {s.t}
                  </p>

                  <p className="text-xs text-stone-500 mt-1">
                    {stageTime(index)}
                  </p>

                  <p className="text-[11px] text-orange-800/80 mt-1">
                    {s.sub}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Desktop status */}

        <section className="hidden lg:grid grid-cols-[auto_1fr_auto] items-center gap-8 bg-orange-100/70 border border-orange-200 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <span className="w-14 h-14 rounded-xl bg-orange-600 text-white grid place-items-center">
              <Timer size={26} />
            </span>

            <div>
              <p className="text-2xl font-bold text-orange-800">
                {statusLabel}
              </p>

              <p className="text-sm text-stone-600">
                Order placed {orderDate}
              </p>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="flex items-center gap-1.5">
                <ChefHat size={13} />
                Order Progress
              </span>

              <b className="text-orange-800">
                {progress}% Complete
              </b>
            </div>

            <div className="h-2.5 bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-700 rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-xs text-stone-600 mt-2">
              {cancelled
                ? "This order has been cancelled."
                : done
                ? "Order successfully completed."
                : ready
                ? "Your order is ready."
                : "Check back for the latest order status."}
            </p>
          </div>

          <button
            onClick={refresh}
            disabled={spin}
            className="bg-orange-800 hover:bg-orange-900 disabled:bg-orange-400 text-white font-semibold rounded-lg px-5 py-3 text-sm flex items-center gap-2"
          >
            <RefreshCw
              size={15}
              className={spin ? "animate-spin" : ""}
            />
            Refresh Status
          </button>
        </section>

        {/* Mobile timeline */}

        <section className="lg:hidden bg-white border border-orange-100 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">
              Order Timeline
            </h3>

            <span className="text-xs border border-orange-200 text-orange-800 bg-orange-50 rounded-full px-3 py-1 flex items-center gap-1">
              <RefreshCw size={11} />
              Auto Sync
            </span>
          </div>

          <ol>
            {STAGES.map((s, index) => {
              const state = stageState(index);
              const Icon = s.Icon;

              return (
                <li key={s.t} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={`w-10 h-10 rounded-full grid place-items-center shrink-0 ${
                        state === "done"
                          ? "bg-emerald-100 text-emerald-700 border border-emerald-300"
                          : state === "active"
                          ? "bg-orange-700 text-white ring-4 ring-orange-100"
                          : "bg-stone-100 text-stone-400"
                      }`}
                    >
                      {state === "done" ? (
                        <Check size={18} />
                      ) : (
                        <Icon size={18} />
                      )}
                    </span>

                    {index < STAGES.length - 1 && (
                      <span
                        className={`w-0.5 flex-1 my-1 min-h-6 ${
                          state === "done"
                            ? "bg-emerald-300"
                            : "bg-stone-200"
                        }`}
                      />
                    )}
                  </div>

                  <div
                    className={`flex-1 pb-4 ${
                      state === "active"
                        ? "bg-orange-50 border border-orange-200 rounded-xl p-3 -mt-1 mb-3"
                        : ""
                    }`}
                  >
                    <div className="flex justify-between gap-2 items-center">
                      <p
                        className={`font-semibold ${
                          state === "todo"
                            ? "text-stone-400"
                            : state === "active"
                            ? "text-orange-800"
                            : ""
                        }`}
                      >
                        {s.t}

                        {state === "active" && (
                          <span className="ml-2 text-[10px] bg-orange-200 text-orange-900 rounded px-1.5 py-0.5">
                            ACTIVE
                          </span>
                        )}
                      </p>

                      <span className="text-xs text-stone-500 whitespace-nowrap">
                        {stageTime(index)}
                      </span>
                    </div>

                    <p
                      className={`text-sm ${
                        state === "todo"
                          ? "text-stone-400"
                          : "text-stone-600"
                      }`}
                    >
                      {s.m}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Order items and billing */}

        <div className="lg:grid lg:grid-cols-[1.45fr_1fr] lg:gap-6 lg:items-start space-y-5 lg:space-y-0">

          <div className="space-y-5 min-w-0">

            {/* Items */}

            <section className="bg-white border border-orange-100 rounded-2xl p-4 lg:p-6">
              <div className="flex items-center justify-between pb-3 lg:border-b lg:border-orange-100">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <UtensilsCrossed
                    size={18}
                    className="hidden lg:block text-orange-800"
                  />

                  Items in Order ({items.length})
                </h3>

                <span className="text-xs bg-stone-100 text-stone-600 rounded-lg px-3 py-1">
                  {order.orderNumber}
                </span>
              </div>

              {items.length === 0 ? (
                <p className="text-sm text-stone-500 py-5">
                  No items found in this order.
                </p>
              ) : (
                <ul className="divide-y divide-orange-100">
                  {items.map((item, index) => (
                    <li
                      key={item.food?._id || index}
                      className="flex gap-3 py-4"
                    >
                      <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-lg bg-orange-100 overflow-hidden shrink-0">
                        {item.food?.image ? (
                          <img
                            src={item.food.image}
                            alt={item.food.name || "Food"}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full grid place-items-center">
                            <UtensilsCrossed
                              size={24}
                              className="text-orange-700"
                            />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-3">
                          <p className="font-semibold min-w-0">
                            <span className="truncate block">
                              {item.food?.name || "Food item"}
                            </span>
                          </p>

                          <b className="whitespace-nowrap">
                            {inr(
                              Number(item.price || 0) *
                                Number(item.quantity || 0)
                            )}
                          </b>
                        </div>

                        <p className="text-sm text-stone-600 mt-1">
                          Quantity: {item.quantity}
                        </p>

                        <p className="text-xs text-stone-500 mt-1">
                          Unit price: {inr(item.price)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {/* Mobile billing */}

              <dl className="lg:hidden border-t border-orange-100 pt-3 space-y-3 text-sm">
                <div className="flex justify-between text-stone-600">
                  <dt>Subtotal</dt>
                  <dd>{inr(subtotal)}</dd>
                </div>

                <div className="flex justify-between items-center border-t border-orange-100 pt-3">
                  <dt className="font-bold flex items-center gap-2">
                    <ShieldCheck
                      size={16}
                      className="text-emerald-700"
                    />
                    Total Amount
                  </dt>

                  <dd className="text-2xl font-bold text-orange-800">
                    {inr(total)}
                  </dd>
                </div>

                <div className="flex justify-between text-stone-600">
                  <dt>Payment Status</dt>
                  <dd className="font-semibold">
                    {order.paymentStatus}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Desktop billing */}

            <section className="hidden lg:block bg-white border border-orange-100 rounded-2xl p-6">
              <div className="flex items-center justify-between pb-3 border-b border-orange-100">
                <h3 className="font-bold flex items-center gap-2">
                  <ClipboardList
                    size={17}
                    className="text-orange-800"
                  />
                  Billing & Payment
                </h3>

                <span
                  className={`text-xs rounded-full px-3 py-1 ${
                    order.paymentStatus === "Success"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-orange-50 text-orange-700"
                  }`}
                >
                  {order.paymentStatus}
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt>Item Total</dt>
                  <dd>{inr(subtotal)}</dd>
                </div>

                <div className="flex justify-between">
                  <dt>Order Number</dt>
                  <dd>{order.orderNumber}</dd>
                </div>

                <div className="flex justify-between">
                  <dt>Payment Status</dt>
                  <dd className="font-semibold">
                    {order.paymentStatus}
                  </dd>
                </div>

                <div className="flex justify-between">
                  <dt>Order Status</dt>
                  <dd className="font-semibold">
                    {currentStatus}
                  </dd>
                </div>
              </dl>

              <div className="flex justify-between items-end border-t border-stone-300 mt-4 pt-4">
                <div>
                  <p className="font-semibold">
                    Total Amount
                  </p>
                  <p className="text-xs text-stone-500">
                    Final order amount
                  </p>
                </div>

                <p className="text-3xl font-bold text-orange-800">
                  {inr(total)}
                </p>
              </div>
            </section>

          </div>

          {/* Station / delivery details */}

          <aside className="hidden lg:block bg-white border border-orange-100 rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] tracking-wide text-orange-800 font-semibold">
                  ORDER DETAILS
                </p>

                <h3 className="text-2xl font-bold mt-1">
                  Delivery Details
                </h3>

                <p className="text-sm text-stone-600 mt-2">
                  {order.deliveryAddress || "Address unavailable"}
                </p>
              </div>

              <span className="w-11 h-11 rounded-xl bg-orange-100 text-orange-800 grid place-items-center">
                <MapPin size={20} />
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="rounded-lg border border-orange-100 bg-orange-50/60 p-3">
                <p className="text-[10px] tracking-wide text-stone-600">
                  ORDER STATUS
                </p>

                <p className="font-bold text-orange-800 mt-1">
                  {currentStatus}
                </p>
              </div>

              <div className="rounded-lg border border-orange-100 bg-orange-50/60 p-3">
                <p className="text-[10px] tracking-wide text-stone-600">
                  PAYMENT STATUS
                </p>

                <p className="font-bold text-orange-800 mt-1">
                  {order.paymentStatus}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-orange-100">
              <p className="text-[11px] tracking-wide font-semibold mb-3">
                ORDER INFORMATION
              </p>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-stone-500">
                    Order Number
                  </span>

                  <span className="font-semibold text-right">
                    {order.orderNumber}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-stone-500">
                    Placed On
                  </span>

                  <span className="font-semibold text-right">
                    {orderDate}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-stone-500">
                    Total Items
                  </span>

                  <span className="font-semibold">
                    {items.length}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-orange-100">
              <button
                onClick={() => setModal("help")}
                className="w-full flex items-center justify-center gap-2 border border-orange-200 text-orange-800 rounded-lg px-4 py-3 hover:bg-orange-50"
              >
                <Headset size={16} />
                Contact Support
              </button>
            </div>
          </aside>
        </div>

        {/* Mobile details */}

        <section className="lg:hidden rounded-2xl border border-orange-100 bg-orange-50 p-4">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-orange-100 text-orange-800 grid place-items-center">
              <MapPin size={20} />
            </span>

            <div className="flex-1 min-w-0">
              <p className="font-semibold">
                Delivery Address
              </p>

              <p className="text-xs text-stone-600 break-words">
                {order.deliveryAddress || "Address unavailable"}
              </p>
            </div>
          </div>
        </section>

        {/* Desktop action bar */}

        <section className="hidden lg:flex items-center justify-between bg-white border border-orange-100 rounded-2xl px-6 py-4">
          <button
            onClick={() => navigate("/orders")}
            className="flex items-center gap-2 text-sm hover:text-orange-800"
          >
            <ArrowLeft size={16} />
            Back to My Orders
          </button>

          {canCancel ? (
            <button
              onClick={() => setModal("cancel")}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg px-6 py-3 text-sm"
            >
              <Ban size={16} />
              Cancel Order
            </button>
          ) : (
            <p className="text-sm text-orange-800 flex items-center gap-2">
              <UtensilsCrossed size={14} />
              {done
                ? "Thank you for ordering!"
                : cancelled
                ? "This order is cancelled."
                : "Your order is being processed."}
            </p>
          )}

          <button
            onClick={refresh}
            disabled={spin}
            className="flex items-center gap-2 bg-orange-800 hover:bg-orange-900 disabled:bg-stone-300 text-white font-semibold rounded-lg px-6 py-3 text-sm"
          >
            <RefreshCw
              size={15}
              className={spin ? "animate-spin" : ""}
            />
            Refresh Status
          </button>
        </section>

      </main>

      {/* Desktop footer */}

      <footer className="hidden lg:block bg-white border-t border-orange-100 mt-8">
        <div className="mx-auto px-6 py-10 grid grid-cols-4 gap-8 text-sm text-stone-600">
          <div>
            <p className="font-bold text-xl text-orange-800 flex items-center gap-2 mb-2">
              <UtensilsCrossed size={18} />
              Tap2Eat
            </p>

            Campus dining platform.
          </div>

          <div>
            <p className="font-semibold text-stone-800 mb-2">
              Quick Links
            </p>

            <button
              onClick={() => navigate("/menu")}
              className="block py-1"
            >
              Menu
            </button>

            <button
              onClick={() => navigate("/orders")}
              className="block py-1"
            >
              My Orders
            </button>

            <button
              onClick={() => navigate("/cart")}
              className="block py-1"
            >
              Cart
            </button>
          </div>

          <div>
            <p className="font-semibold text-stone-800 mb-2">
              Order Support
            </p>

            <p className="py-1">
              Track your order
            </p>

            <p className="py-1">
              Payment queries
            </p>
          </div>

          <div>
            <p className="font-semibold text-stone-800 mb-2">
              Customer Support
            </p>

            <p className="flex items-center gap-2 text-xs mt-2 text-orange-800">
              <Mail size={13} />
              Contact support
            </p>
          </div>
        </div>

        <div className="mx-auto px-6 py-4 border-t border-orange-100 flex justify-between text-xs text-stone-500">
          <span>© Tap2Eat. All rights reserved.</span>

          <span>Campus Dining Platform</span>
        </div>
      </footer>

      {/* Mobile sticky action + navigation */}

      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-orange-50 border-t border-orange-100">
        <div className="flex gap-3 px-4 pt-3">

          {canCancel ? (
            <button
              onClick={() => setModal("cancel")}
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl py-3.5"
            >
              <Ban size={18} />
              Cancel Order
            </button>
          ) : (
            <button
              onClick={refresh}
              disabled={spin}
              className="flex-1 flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl py-3.5"
            >
              <RefreshCw
                size={18}
                className={spin ? "animate-spin" : ""}
              />
              Refresh Order
            </button>
          )}

          <button
            onClick={() => setModal("actions")}
            aria-label="More actions"
            className="w-14 rounded-xl bg-stone-200 grid place-items-center"
          >
            <ListOrdered size={20} />
          </button>
        </div>

        <nav className="flex justify-around pt-2 pb-2 text-[11px] bg-white mt-3 border-t border-orange-100">
          {[
            [Compass, "Explore", "/menu"],
            [Package, "Orders", "/orders"],
            [ShoppingBag, "Cart", "/cart"],
            [User, "Profile", "/profile"],
          ].map(([Icon, label, path]) => (
            <button
              key={label}
              onClick={() => navigate(path)}
              className={`relative flex flex-col items-center gap-0.5 px-4 py-1.5 ${
                label === "Orders"
                  ? "bg-orange-700 text-white rounded-2xl"
                  : "text-stone-700"
              }`}
            >
              <Icon size={19} />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Help modal */}

      {modal === "help" && (
        <Modal
          title="Help & Support"
          onClose={() => setModal(null)}
        >
          <p className="text-sm text-stone-600 mb-4">
            Need help with order {order.orderNumber}?
            Contact the support team.
          </p>

          <button
            onClick={() => {
              setModal(null);
              say("Please contact your canteen administrator.");
            }}
            className="block w-full text-center bg-orange-800 text-white rounded-lg py-3 font-semibold"
          >
            Contact Canteen Support
          </button>
        </Modal>
      )}

      {/* Cancel confirmation */}

      {modal === "cancel" && (
        <Modal
          title="Cancel Order"
          onClose={() => setModal(null)}
        >
          <p className="text-sm text-stone-600 mb-5">
            Are you sure you want to cancel order{" "}
            <b>{order.orderNumber}</b>?
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setModal(null)}
              disabled={cancelling}
              className="flex-1 border border-stone-300 rounded-lg py-3"
            >
              Keep Order
            </button>

            <button
              onClick={cancelOrder}
              disabled={cancelling}
              className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white rounded-lg py-3 font-semibold"
            >
              {cancelling ? "Cancelling..." : "Confirm Cancel"}
            </button>
          </div>
        </Modal>
      )}

      {/* More actions modal */}

      {modal === "actions" && (
        <Modal
          title="More actions"
          onClose={() => setModal(null)}
        >
          <button
            onClick={() => {
              invoice();
              setModal(null);
            }}
            className="w-full flex items-center gap-3 py-3 border-t first:border-0 border-orange-100 text-left"
          >
            <Download size={18} className="text-orange-800" />
            Download Invoice
          </button>

          <button
            onClick={() => {
              share();
              setModal(null);
            }}
            className="w-full flex items-center gap-3 py-3 border-t border-orange-100 text-left"
          >
            <Share2 size={18} className="text-orange-800" />
            Share Order
          </button>

          <button
            onClick={() => {
              copy(
                order.orderNumber,
                "id",
                "Order number copied"
              );
              setModal(null);
            }}
            className="w-full flex items-center gap-3 py-3 border-t border-orange-100 text-left"
          >
            <Copy size={18} className="text-orange-800" />
            Copy Order Number
          </button>

          <button
            onClick={() => setModal("help")}
            className="w-full flex items-center gap-3 py-3 border-t border-orange-100 text-left"
          >
            <Headset size={18} className="text-orange-800" />
            Get Help / Support
          </button>
        </Modal>
      )}

      {/* Toast */}

      {toast && (
        <div
          role="status"
          className="fixed z-[60] left-1/2 -translate-x-1/2 bottom-44 lg:bottom-8 bg-stone-900 text-white text-sm px-4 py-2.5 rounded-full shadow-lg max-w-[90vw] text-center"
        >
          {toast}
        </div>
      )}

    </div>
  );
}

export default TrackOrder;