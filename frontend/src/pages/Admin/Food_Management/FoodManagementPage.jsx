
import { useEffect, useMemo, useState } from "react";
import {
  UtensilsCrossed,
  Search,
  Bell,
  Plus,
  PlusCircle,
  LayoutDashboard,
  ClipboardList,
  Shapes,
  Users,
  Star,
  Store,
  Settings,
  HelpCircle,
  LogOut,
  Download,
  SlidersHorizontal,
  X,
  ChevronDown,
  Pencil,
  Trash2,
  MoreVertical,
  Menu,
  CheckCircle2,
  MinusCircle,
  TrendingUp,
  Archive,
  ArrowLeftRight,
  Soup,
  RefreshCw,
  AlertCircle,
  Image as ImageIcon,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../../../services/api.js";

const BRAND = "#A8350A";

const Card = ({ className = "", children }) => (
  <div
    className={`rounded-2xl border border-orange-100 bg-white ${className}`}
  >
    {children}
  </div>
);

const Toggle = ({ on, onChange, disabled = false }) => (
  <button
    type="button"
    onClick={onChange}
    disabled={disabled}
    role="switch"
    aria-checked={on}
    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
      on ? "bg-emerald-600" : "bg-stone-200"
    }`}
  >
    <span
      className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${
        on ? "left-[22px]" : "left-0.5"
      }`}
    />
  </button>
);

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || fallback;

const getFoodsFromResponse = (response) => {
  const result = response?.data?.data;

  if (Array.isArray(result)) return result;

  if (Array.isArray(result?.foods)) return result.foods;

  return [];
};

/* ---------------- Food Image ---------------- */

function FoodImage({
  image,
  name,
  unavailable = false,
  className = "",
}) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [image]);

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-amber-100 to-orange-200 ${
        unavailable ? "grayscale" : ""
      } ${className}`}
    >
      {image && !imageError ? (
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <ImageIcon size={25} className="text-orange-400" />
      )}

      {unavailable && (
        <span className="absolute inset-x-0 bottom-0 bg-black/60 py-1 text-center text-[10px] font-semibold text-white">
          UNAVAILABLE
        </span>
      )}
    </div>
  );
}

/* ---------------- Desktop Sidebar ---------------- */

function Sidebar({ onAddFood }) {
  const nav = [
    [LayoutDashboard, "Dashboard"],
    [Soup, "Food Items", null, true],
    [ClipboardList, "Orders", "12"],
    [Shapes, "Categories"],
    [Users, "Customers"],
    [Star, "Reviews", "4.8 ★"],
    [Store, "Canteen Hub"],
    [Settings, "Settings"],
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-orange-100 bg-white lg:flex">
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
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

      <div className="px-5">
        <button
          type="button"
          onClick={onAddFood}
          className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white"
          style={{ background: BRAND }}
        >
          <Plus size={17} />
          Add New Dish
        </button>
      </div>

      <nav className="mt-6 flex-1 space-y-1 px-4">
        {nav.map(([Icon, label, badge, active]) => (
          <a
            key={label}
            href="#"
            onClick={(event) => event.preventDefault()}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] ${
              active
                ? "bg-orange-100 font-semibold"
                : "text-stone-700"
            }`}
            style={active ? { color: BRAND } : undefined}
          >
            <Icon size={19} />

            <span className="flex-1">{label}</span>

            {badge && (
              <span
                className={`text-xs ${
                  active
                    ? "rounded-full px-2 py-0.5 font-bold text-white"
                    : badge === "12"
                    ? "rounded-full bg-stone-100 px-2 py-0.5 text-stone-600"
                    : "font-semibold"
                }`}
                style={
                  active
                    ? { background: BRAND }
                    : badge.includes("★")
                    ? { color: "#92400e" }
                    : undefined
                }
              >
                {badge}
              </span>
            )}
          </a>
        ))}
      </nav>

      <div className="mx-5 space-y-3 border-t border-orange-100 pt-4 text-sm text-stone-600">
        <div className="flex items-center gap-3">
          <HelpCircle size={16} />
          Help Desk
        </div>

        <div className="flex items-center gap-3">
          <LogOut size={16} />
          Log Out
        </div>
      </div>

      <div className="m-4 flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-50/60 p-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />

        <div className="flex-1 text-xs leading-tight">
          <b>Dr. Rajesh Sharma</b>
          <div className="text-stone-600">
            Chief Dining Officer
          </div>
        </div>

        <ArrowLeftRight size={14} className="text-stone-500" />
      </div>
    </aside>
  );
}

/* ---------------- Desktop Table ---------------- */

function DesktopTable({
  items,
  toggle,
  remove,
  editFood,
  updatingId,
}) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-orange-100 bg-orange-50/50 text-[11px] tracking-wider text-stone-600">
            <tr>
              <th className="w-12 p-4">#</th>

              {[
                "FOOD ITEM",
                "CATEGORY",
                "PREPARATION",
                "PRICE",
                "AVAILABILITY STATUS",
              ].map((heading) => (
                <th key={heading} className="p-3 font-semibold">
                  {heading}
                </th>
              ))}

              <th className="p-3 text-right font-semibold">
                ACTIONS
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-orange-100">
            {items.map((it, index) => (
              <tr
                key={it.id}
                className={it.stock ? "" : "bg-orange-50/40"}
              >
                <td className="p-4 text-stone-500">
                  {index + 1}
                </td>

                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <FoodImage
                      image={it.image}
                      name={it.name}
                      unavailable={!it.stock}
                      className="h-[60px] w-[60px]"
                    />

                    <div className="min-w-0">
                      <div className="font-semibold">
                        {it.name}
                      </div>

                      <div className="mt-1 font-mono text-[11px] text-stone-500">
                        ID: {it.id.slice(-8).toUpperCase()}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="p-3">
                  <span
                    className="rounded-full bg-orange-100 px-3 py-1 text-xs"
                    style={{ color: BRAND }}
                  >
                    {it.cat}
                  </span>
                </td>

                <td className="p-3 text-stone-700">
                  {it.prep ? `${it.prep} min` : "—"}
                </td>

                <td className="p-3 font-semibold">
                  ₹{it.price}
                </td>

                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Toggle
                      on={it.stock}
                      disabled={updatingId === it.id}
                      onChange={() => toggle(it.id)}
                    />

                    <span
                      className={`text-xs font-semibold ${
                        it.stock
                          ? "text-emerald-700"
                          : "text-red-700"
                      }`}
                    >
                      {updatingId === it.id
                        ? "Updating..."
                        : it.stock
                        ? "In Stock"
                        : "Out of Stock"}
                    </span>
                  </div>
                </td>

                <td className="p-3">
                  <div className="flex items-center justify-end gap-4 text-stone-600">
                    <button
                      type="button"
                      aria-label="Edit food"
                      title="Edit food"
                      onClick={() => editFood(it.id)}
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      title="Delete food"
                      disabled={updatingId === it.id}
                      onClick={() => remove(it.id)}
                      className="text-red-600 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                    </button>

                    <button
                      type="button"
                      title="More options"
                    >
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 bg-orange-50/30 px-6 py-4 text-sm text-stone-600">
        <span>
          Showing <b>{items.length}</b> food items
        </span>

        <span className="text-xs text-stone-500">
          Live data from your food database
        </span>
      </div>
    </Card>
  );
}

/* ---------------- Mobile Header ---------------- */

function MobileHeader({ search, setSearch }) {
  return (
    <>
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:hidden">
        <Menu size={22} />

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
          <UtensilsCrossed size={20} />
        </div>

        <div className="leading-tight">
          <div
            className="flex items-center gap-1.5 text-xl font-bold"
            style={{ color: BRAND }}
          >
            Tap2Eat

            <span className="rounded bg-orange-100 px-1.5 text-[10px] font-semibold">
              ADMIN
            </span>
          </div>

          <div className="text-[11px] text-stone-600">
            Admin Portal
          </div>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <Bell size={19} />
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
        </div>
      </div>

      <div className="flex items-center justify-between bg-orange-50 px-4 py-3 text-sm lg:hidden">
        <span className="text-stone-600">
          Catalog <span className="mx-1">›</span>
          <b className="text-stone-900">Food Items</b>
        </span>

        <span className="flex items-center gap-1.5 rounded-full border border-green-200 bg-white px-3 py-1 text-xs">
          <span className="h-2 w-2 rounded-full bg-green-600" />
          Sync Active
        </span>
      </div>
    </>
  );
}

/* ---------------- Mobile Food Card ---------------- */

function MobileCard({
  it,
  toggle,
  remove,
  editFood,
  updatingId,
}) {
  return (
    <Card className="p-4">
      <div className="flex gap-3">
        <FoodImage
          image={it.image}
          name={it.name}
          unavailable={!it.stock}
          className="h-[92px] w-[100px]"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span
              className="rounded-md bg-orange-100 px-2 py-0.5 font-medium"
              style={{ color: BRAND }}
            >
              {it.cat}
            </span>
          </div>

          <div className="mt-1.5 text-base font-bold leading-snug">
            {it.name}
          </div>

          <div className="mt-1 flex items-center justify-between">
            <span
              className="text-2xl font-bold"
              style={{ color: BRAND }}
            >
              ₹{it.price}
            </span>

            <span className="text-xs text-stone-500">
              {it.prep ? `${it.prep} min prep` : "Prep time —"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3 border-t border-orange-100 pt-3">
        <Toggle
          on={it.stock}
          disabled={updatingId === it.id}
          onChange={() => toggle(it.id)}
        />

        <span
          className={`flex-1 text-sm font-medium ${
            it.stock ? "text-emerald-800" : "text-red-700"
          }`}
        >
          {updatingId === it.id
            ? "Updating..."
            : it.stock
            ? "In Stock"
            : "Out of Stock"}
        </span>

        <button
          type="button"
          aria-label="Edit food"
          onClick={() => editFood(it.id)}
          className="text-stone-700"
        >
          <Pencil size={20} />
        </button>

        <button
          type="button"
          aria-label="Delete food"
          disabled={updatingId === it.id}
          onClick={() => remove(it.id)}
          className="text-red-700 disabled:opacity-50"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </Card>
  );
}

/* ---------------- Mobile Bottom Navigation ---------------- */

function MobileBottomNav() {
  const nav = [
    [LayoutDashboard, "Dashboard"],
    [Soup, "Food Items", true],
    [ClipboardList, "Orders"],
    [Store, "Canteens"],
    [Settings, "Settings"],
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-orange-100 bg-white px-1 py-2 text-[11px] lg:hidden">
      {nav.map(([Icon, label, active]) => (
        <div
          key={label}
          className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 ${
            active
              ? "bg-orange-100 font-semibold"
              : "text-stone-700"
          }`}
          style={active ? { color: BRAND } : undefined}
        >
          <Icon size={20} />
          <span className="text-center leading-tight">
            {label}
          </span>
        </div>
      ))}
    </nav>
  );
}

/* ---------------- Main Page ---------------- */

export default function ManageFoodItems() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);

  const [search, setSearch] = useState("");
  const [diet, setDiet] = useState("all");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);

  /* ---------------- Navigation ---------------- */

  const handleAddNewFood = () => {
    navigate("/admin/add-food");
  };

  const editFood = (id) => {
    navigate(`/admin/foods/edit/${id}`);
  };

  /* ---------------- Fetch Food Items ---------------- */

  const fetchFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/foods/");
      const foods = getFoodsFromResponse(response);

      const formattedFoods = foods.map((food) => ({
        id: food._id,
        name: food.name || "Unnamed Food",
        description: food.description || "",
        price: Number(food.price) || 0,
        image: food.image || "",
        cat: food.category?.name || "Uncategorized",
        prep: food.preparationTime || "",
        stock: food.available === "Yes",
      }));

      setItems(formattedFoods);
    } catch (err) {
      console.error("Fetch foods error:", err);

      setError(
        getErrorMessage(
          err,
          "Failed to load food items. Please try again."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  /* ---------------- Update Availability ---------------- */

  const toggle = async (id) => {
    const selectedFood = items.find((item) => item.id === id);

    if (!selectedFood || updatingId) return;

    const newAvailability = selectedFood.stock ? "No" : "Yes";

    try {
      setUpdatingId(id);

      await api.patch(`/foods/${id}`, {
        available: newAvailability,
      });

      setItems((previousItems) =>
        previousItems.map((item) =>
          item.id === id
            ? {
                ...item,
                stock: newAvailability === "Yes",
              }
            : item
        )
      );
    } catch (err) {
      console.error("Update availability error:", err);

      window.alert(
        getErrorMessage(
          err,
          "Unable to update food availability."
        )
      );
    } finally {
      setUpdatingId(null);
    }
  };

  /* ---------------- Delete Food ---------------- */

  const remove = async (id) => {
    const selectedFood = items.find((item) => item.id === id);

    if (!selectedFood || updatingId) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${selectedFood.name}"?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(id);

      await api.delete(`/foods/${id}`);

      setItems((previousItems) =>
        previousItems.filter((item) => item.id !== id)
      );
    } catch (err) {
      console.error("Delete food error:", err);

      window.alert(
        getErrorMessage(
          err,
          "Unable to delete food item."
        )
      );
    } finally {
      setUpdatingId(null);
    }
  };

  /* ---------------- Categories ---------------- */

  const categories = useMemo(() => {
    return [...new Set(items.map((item) => item.cat))].sort();
  }, [items]);

  /* ---------------- Filter Food Items ---------------- */

  const visible = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.cat.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      const matchesDiet = diet === "all";

      const matchesStatus =
        status === "all" ||
        (status === "in" && item.stock) ||
        (status === "out" && !item.stock);

      const matchesCategory =
        category === "all" || item.cat === category;

      return (
        matchesSearch &&
        matchesDiet &&
        matchesStatus &&
        matchesCategory
      );
    });
  }, [items, search, diet, status, category]);

  /* ---------------- Dynamic Statistics ---------------- */

  const totalItems = items.length;
  const inStock = items.filter((item) => item.stock).length;
  const outOfStock = totalItems - inStock;

  const stats = [
    {
      label: "TOTAL ITEMS",
      value: totalItems,
      sub: "Food items in database",
      Icon: Archive,
      valueColor: "text-stone-800",
      subColor: "text-stone-600",
      iconStyle: "bg-orange-100 text-stone-600",
      SubIcon: CheckCircle2,
    },
    {
      label: "IN STOCK",
      value: inStock,
      sub: "Currently available",
      Icon: CheckCircle2,
      valueColor: "text-emerald-700",
      subColor: "text-emerald-700",
      iconStyle: "bg-emerald-50 text-emerald-600",
      SubIcon: TrendingUp,
    },
    {
      label: "OUT OF STOCK",
      value: outOfStock,
      sub: "Currently unavailable",
      Icon: MinusCircle,
      valueColor: "text-red-700",
      subColor: "text-red-700",
      iconStyle: "bg-red-50 text-red-600",
      SubIcon: AlertCircle,
    },
  ];

  /* ---------------- Export CSV ---------------- */

  const exportCSV = () => {
    if (!items.length) {
      window.alert("No food items available to export.");
      return;
    }

    const headers = [
      "Food Name",
      "Category",
      "Description",
      "Price",
      "Preparation Time",
      "Availability",
    ];

    const rows = items.map((item) => [
      item.name,
      item.cat,
      item.description,
      item.price,
      item.prep,
      item.stock ? "Available" : "Unavailable",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tap2eat-food-items.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  /* ---------------- Page UI ---------------- */

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] pb-24 text-stone-900 lg:pb-0">
      {/* <Sidebar onAddFood={handleAddNewFood} /> */}

      <div className="min-w-0 flex-1">
        {/* <MobileHeader
          search={search}
          setSearch={setSearch}
        /> */}

        <main className="w-full">

          {/* Desktop Heading */}

          <div className="hidden lg:block">
            <div className="text-xs text-stone-500">
              Admin <span className="mx-1">/</span>
              Food <span className="mx-1"></span>
            </div>

            <div className="mt-2 flex items-end justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold">
                  Manage Food Items
                </h1>

                <p className="mt-2 text-stone-600">
                  Control campus dining catalog, pricing, availability,
                  and menu items.
                </p>
              </div>

              <div className="flex shrink-0 gap-3 text-sm font-semibold">
                <button
                  type="button"
                  onClick={exportCSV}
                  className="flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-5 py-3"
                >
                  <Download size={15} />
                  Export Menu CSV
                </button>

                <button
                  type="button"
                  onClick={handleAddNewFood}
                  className="flex items-center gap-2 rounded-xl px-5 py-3 text-white"
                  style={{ background: BRAND }}
                >
                  <PlusCircle size={16} />
                  Add New Food
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Statistics */}

          <section className="mt-6 hidden grid-cols-3 gap-5 lg:grid">
            {stats.map(
              ({
                label,
                value,
                sub,
                Icon,
                valueColor,
                subColor,
                iconStyle,
                SubIcon,
              }) => (
                <Card key={label} className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs tracking-wide text-stone-600">
                        {label}
                      </div>

                      <div className={`mt-2 text-4xl font-bold ${valueColor}`}>
                        {value}
                      </div>
                    </div>

                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconStyle}`}
                    >
                      <Icon size={22} />
                    </span>
                  </div>

                  <div className={`mt-3 flex items-center gap-1.5 text-xs ${subColor}`}>
                    <SubIcon size={13} />
                    {sub}
                  </div>
                </Card>
              )
            )}
          </section>

          {/* Desktop Filters */}

          <Card className="mt-6 hidden p-5 lg:block">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex min-w-[260px] flex-1 items-center gap-2 rounded-xl border border-stone-200 bg-orange-50/30 px-3 py-2.5 text-sm text-stone-500">
                <Search size={16} />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter current items..."
                  className="min-w-0 flex-1 bg-transparent outline-none"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-stone-200 bg-orange-50/30 px-4 py-2.5 text-sm outline-none"
              >
                <option value="all">All Categories</option>

                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-xl border border-stone-200 bg-orange-50/30 px-4 py-2.5 text-sm outline-none"
              >
                <option value="all">All Status</option>
                <option value="in">In Stock</option>
                <option value="out">Out of Stock</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("all");
                  setStatus("all");
                  setDiet("all");
                }}
                className="ml-auto flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-medium"
              >
                <X size={16} />
                Clear Filters
              </button>
            </div>

            <div className="mt-3 inline-flex rounded-xl border border-orange-100 bg-orange-50/40 p-1 text-sm">
              <button
                type="button"
                onClick={() => setDiet("all")}
                className={`rounded-lg px-4 py-1.5 ${
                  diet === "all" ? "bg-white font-semibold shadow-sm" : ""
                }`}
                style={diet === "all" ? { color: BRAND } : undefined}
              >
                All Food
              </button>
            </div>
          </Card>

          {/* Mobile Controls */}

          <div className="space-y-4 lg:hidden">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddNewFood}
                className="flex items-center gap-2 rounded-xl px-4 py-4 text-sm font-semibold text-white"
                style={{ background: BRAND }}
              >
                <Plus size={18} />
                Add Food
              </button>

              <div className="grid flex-1 grid-cols-3 gap-2 text-center">
                {[
                  ["Total", totalItems, "bg-stone-100"],
                  ["Available", inStock, "bg-emerald-50"],
                  ["Unavailable", outOfStock, "bg-red-50"],
                ].map(([label, value, bg]) => (
                  <div
                    key={label}
                    className={`rounded-xl border border-orange-100 py-1.5 ${bg}`}
                  >
                    <div className="text-[10px] text-stone-600">
                      {label}
                    </div>

                    <div className="text-lg font-bold leading-tight">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-orange-100 bg-white px-3 py-3 text-sm">
              <Search size={17} className="text-stone-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes..."
                className="min-w-0 flex-1 outline-none"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {[
                ["all", `All (${totalItems})`],
                ["in", `In Stock (${inStock})`],
                ["out", `Out of Stock (${outOfStock})`],
              ].map(([key, label]) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => setStatus(key)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ${
                    status === key
                      ? "bg-orange-500 text-white"
                      : "border border-orange-100 bg-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-orange-100 bg-white px-4 py-3 text-sm outline-none"
            >
              <option value="all">All Categories</option>

              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Loading State */}

          {loading && (
            <Card className="mt-6 flex flex-col items-center justify-center gap-3 p-12 text-stone-600">
              <RefreshCw
                size={30}
                className="animate-spin"
                style={{ color: BRAND }}
              />

              <p className="text-sm font-medium">
                Loading food items...
              </p>
            </Card>
          )}

          {/* Error State */}

          {!loading && error && (
            <Card className="mt-6 flex flex-col items-center gap-3 p-10 text-center">
              <AlertCircle size={35} className="text-red-600" />

              <h3 className="font-semibold text-stone-900">
                Unable to load food items
              </h3>

              <p className="text-sm text-stone-600">
                {error}
              </p>

              <button
                type="button"
                onClick={fetchFoods}
                className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                style={{ background: BRAND }}
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </Card>
          )}

          {/* Food Items Content */}

          {!loading && !error && (
            <>
              {/* Desktop Table */}

              <div className="mt-4 hidden lg:mt-6 lg:block">
                {visible.length > 0 ? (
                  <DesktopTable
                    items={visible}
                    toggle={toggle}
                    remove={remove}
                    editFood={editFood}
                    updatingId={updatingId}
                  />
                ) : (
                  <Card className="flex flex-col items-center gap-3 p-12 text-center">
                    <Archive size={35} className="text-stone-400" />

                    <h3 className="font-semibold">
                      No food items found
                    </h3>

                    <p className="text-sm text-stone-500">
                      Try changing your search or filters.
                    </p>
                  </Card>
                )}
              </div>

              {/* Mobile Food Cards */}

              <div className="mt-4 space-y-4 lg:hidden">
                {visible.length > 0 ? (
                  visible.slice(0, visibleCount).map((item) => (
                    <MobileCard
                      key={item.id}
                      it={item}
                      toggle={toggle}
                      remove={remove}
                      editFood={editFood}
                      updatingId={updatingId}
                    />
                  ))
                ) : (
                  <Card className="flex flex-col items-center gap-3 p-10 text-center">
                    <Archive size={35} className="text-stone-400" />

                    <h3 className="font-semibold">
                      No food items found
                    </h3>

                    <p className="text-sm text-stone-500">
                      Try changing your search or filters.
                    </p>
                  </Card>
                )}

                {visible.length > visibleCount && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((count) => count + 6)
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white py-4 text-sm font-medium"
                  >
                    Load More Food Items
                    <ChevronDown size={16} />
                  </button>
                )}

                {visible.length > 0 && (
                  <p className="text-center text-xs text-stone-500">
                    Showing {Math.min(visibleCount, visible.length)} of{" "}
                    {visible.length} food items
                  </p>
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* <MobileBottomNav /> */}
    </div>
  );
}
