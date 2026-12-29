
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api.js";

import {
  UtensilsCrossed, Search, Bell, Plus, LayoutDashboard,
  ClipboardList, Shapes, Users, Star, Store, Settings,
  LogOut, ShieldCheck, Zap, Download, RefreshCw,
  ChevronDown, X, Trash2, Pencil, Menu,
  SlidersHorizontal, List, LayoutGrid, GripHorizontal,
  Check, TrendingUp, Layers, Soup, ListChecks,
} from "lucide-react";

const BRAND = "#A8350A";

const initialCats = [
  {
    id: 1,
    name: "South Indian Breakfast",
    g: "from-amber-200 to-amber-600",
  },
  {
    id: 2,
    name: "Biryani & Rice Bowls",
    g: "from-yellow-300 to-orange-700",
  },
  {
    id: 3,
    name: "North Indian Curries & Breads",
    g: "from-orange-300 to-red-700",
  },
  {
    id: 4,
    name: "Street Food & Quick Chaat",
    g: "from-yellow-200 to-orange-500",
  },
  {
    id: 5,
    name: "Fresh Beverages & Shakes",
    g: "from-stone-300 to-amber-800",
  },
  {
    id: 6,
    name: "Chinese & Indo-Asian Wok",
    g: "from-red-300 to-red-700",
  },
  {
    id: 7,
    name: "Healthy Bowls & Salads",
    g: "from-green-200 to-emerald-600",
  },
];

const inputCls =
  "w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#A8350A] focus:ring-2 focus:ring-orange-200";

// Convert MongoDB category into frontend category format
const normalizeCategory = (category, index = 0) => ({
  id: category._id,
  _id: category._id,
  name: category.name || "",
  image: category.image || "",
  slug: `/cat-${(category.name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`,
  desc: "",
  mName: category.name || "",
  mDesc: "",
  counter: "Not assigned",
  mCounter: "Not assigned",
  items: 0,
  g:
    initialCats[index % initialCats.length]?.g ||
    "from-orange-200 to-orange-600",
  active: true,
});

const Card = ({ className = "", children }) => (
  <div
    className={`rounded-2xl border border-orange-100 bg-white ${className}`}
  >
    {children}
  </div>
);

const Toggle = ({ on, onChange }) => (
  <button
    type="button"
    onClick={onChange}
    role="switch"
    aria-checked={on}
    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? "bg-[#A8350A]" : "bg-stone-300"
      }`}
  >
    <span
      className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"
        }`}
    />
  </button>
);

const Field = ({ label, hint, children }) => (
  <label className="block">
    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-stone-800">
      <span>{label}</span>
      {hint && (
        <span className="font-normal text-stone-500">{hint}</span>
      )}
    </div>
    {children}
  </label>
);

/* ---------------- Desktop Sidebar ---------------- */

function Sidebar() {
  const nav = [
    [LayoutDashboard, "Dashboard"],
    [ClipboardList, "Orders", "12"],
    [Soup, "Food Items", "148"],
    [Shapes, "Categories", null, true],
    [Users, "Customers"],
    [Star, "Reviews", "4.8 ☆"],
    [Store, "Canteen Hub"],
    [Settings, "Settings"],
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-[250px] shrink-0 flex-col border-r border-orange-100 bg-[#FFF6EF] lg:flex">
      <div className="flex items-center gap-3 px-5 py-5">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
          style={{ background: BRAND }}
        >
          <UtensilsCrossed size={22} />
        </div>

        <div className="leading-tight">
          <div className="font-bold" style={{ color: BRAND }}>
            Tap2Eat Kitchens
          </div>
          <div className="text-[11px] text-stone-600">
            Central Kitchen Admin
          </div>
        </div>
      </div>

      <div className="px-4">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-100 py-3 text-sm font-medium"
        >
          <Zap size={15} />
          Quick Dish Update
        </button>
      </div>

      <nav className="mt-5 flex-1 space-y-1 px-4">
        {nav.map(([Icon, label, badge, active]) => (
          <a
            key={label}
            href="#"
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] ${active
              ? "bg-orange-200/70 font-semibold"
              : "text-stone-800"
              }`}
            style={active ? { color: BRAND } : undefined}
          >
            <Icon size={19} />
            <span className="flex-1">{label}</span>

            {badge && (
              <span
                className={`text-xs ${badge === "12"
                  ? "rounded-full bg-orange-100 px-2 py-0.5 font-semibold"
                  : ""
                  }`}
                style={
                  badge === "12" ? { color: BRAND } : undefined
                }
              >
                {badge}
              </span>
            )}
          </a>
        ))}
      </nav>

      <div className="mx-4 space-y-3 border-t border-orange-100 pt-4 text-sm text-stone-700">
        <div className="flex items-center gap-3">
          <ShieldCheck size={16} />
          System Diagnostics
        </div>

        <div className="flex items-center gap-3">
          <LogOut size={16} />
          Log Out
        </div>
      </div>

      <div className="m-4 flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-100/50 p-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
        <div className="text-xs leading-tight">
          <b>Dr. Rajesh Sharma</b>
          <div className="text-stone-600">
            Chief Dining Officer (CDO)
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ---------------- Desktop Topbar ---------------- */

function DesktopTopbar({ onRefresh, loading }) {
  return (
    <div className="hidden items-center gap-3 border-b border-orange-100 bg-[#FFF6EF] px-8 py-3 lg:flex">
      <div className="flex items-center gap-2 rounded-full border border-orange-100 bg-orange-100/60 px-4 py-2 text-xs">
        <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
        Kitchen Sync: Active
      </div>

      <div className="text-xs font-medium" style={{ color: BRAND }}>
        Campus Sync: Connected
      </div>

      <div className="mx-2 flex min-w-0 flex-1 items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2.5 text-sm text-stone-500">
        <Search size={16} />
        <span className="truncate">
          Search categories, dishes or tags...
        </span>
      </div>

      <button
        type="button"
        className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-xs"
      >
        <Store size={15} style={{ color: BRAND }} />
        All Counters (North & South)
        <ChevronDown size={14} />
      </button>

      <button
        type="button"
        onClick={onRefresh}
        disabled={loading}
      >
        <RefreshCw
          size={19}
          className={loading ? "animate-spin" : ""}
          style={{ color: BRAND }}
        />
      </button>

      <span className="relative">
        <Bell size={19} />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-orange-500" />
      </span>
    </div>
  );
}

/* ---------------- Category Table ---------------- */

function CategoryTable({
  cats,
  selected,
  setSelected,
  view,
  setView,
}) {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-orange-100 p-4">
        <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-lg border border-orange-200 px-3 py-2.5 text-sm text-stone-400">
          <Search size={15} />
          Filter categories by name
        </div>

        <button
          type="button"
          className="flex items-center gap-4 rounded-lg border border-orange-200 px-3 py-2.5 text-sm"
        >
          Status: All
          <ChevronDown size={14} />
        </button>

        <button
          type="button"
          className="flex items-center gap-4 rounded-lg border border-orange-200 px-3 py-2.5 text-sm"
        >
          Sort: Newest
          <ChevronDown size={14} />
        </button>

        <div className="flex rounded-lg border border-orange-200 bg-orange-50 p-1">
          {[["list", List], ["grid", LayoutGrid]].map(
            ([key, Icon]) => (
              <button
                type="button"
                key={key}
                onClick={() => setView(key)}
                className={`rounded-md p-2 ${view === key ? "bg-white shadow-sm" : ""
                  }`}
                style={
                  view === key ? { color: BRAND } : undefined
                }
              >
                <Icon size={16} />
              </button>
            )
          )}
        </div>
      </div>

      {cats.length === 0 ? (
        <div className="py-16 text-center text-sm text-stone-500">
          No categories found. Add your first category.
        </div>
      ) : view === "list" ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-orange-50/60 text-xs font-semibold text-stone-700">
              <tr>
                <th className="w-12 p-4">#</th>
                <th className="p-3">Category</th>
                <th className="p-3">Description</th>
                <th className="p-3">Linked Counter</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-orange-100">
              {cats.map((category) => (
                <tr
                  key={category.id}
                  onClick={() => setSelected(category.id)}
                  className={`cursor-pointer ${selected === category.id
                    ? "bg-orange-50/60 shadow-[inset_4px_0_0_#A8350A]"
                    : ""
                    }`}
                >
                  <td className="p-4">
                    <input
                      type="radio"
                      checked={selected === category.id}
                      onChange={() => setSelected(category.id)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Select ${category.name}`}
                    />
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="h-14 w-14 shrink-0 rounded-lg object-cover"
                        />
                      ) : (
                        <div
                          className={`h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br ${category.g}`}
                        />
                      )}

                      <div className="min-w-0 max-w-[170px]">
                        <div className="font-semibold leading-tight">
                          {category.name}
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-stone-500">
                          {category.slug}
                        </div>
                      </div>

                      <i className="h-2 w-1 rounded bg-green-600" />
                    </div>
                  </td>

                  <td className="max-w-[260px] p-3 text-stone-700">
                    <div className="truncate">
                      Description not configured
                    </div>
                  </td>

                  <td className="p-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-orange-100/70 px-2.5 py-1.5 text-xs">
                      <Store size={12} style={{ color: BRAND }} />
                      Not assigned
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3">
          {cats.map((category) => (
            <button
              type="button"
              key={category.id}
              onClick={() => setSelected(category.id)}
              className={`rounded-xl border p-3 text-left ${selected === category.id
                ? "border-[#A8350A] bg-orange-50"
                : "border-orange-100"
                }`}
            >
              {category.image ? (
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-24 w-full rounded-lg object-cover"
                />
              ) : (
                <div
                  className={`h-24 rounded-lg bg-gradient-to-br ${category.g}`}
                />
              )}

              <div className="mt-2 font-semibold leading-tight">
                {category.name}
              </div>

              <div className="text-xs text-stone-500">
                Food item count unavailable
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between border-t border-orange-100 px-5 py-4 text-sm text-stone-700">
        <span>
          Showing {cats.length} categories
        </span>

        <span className="rounded-lg px-3.5 py-2 font-semibold text-white" style={{ background: BRAND }}>
          {cats.length}
        </span>
      </div>
    </Card>
  );
}

/* ---------------- Desktop Edit Panel ---------------- */

function EditPanel({
  cat,
  onChange,
  onDelete,
  onSave,
  saving,
}) {
  if (!cat) return null;

  return (
    <Card className="overflow-hidden shadow-md xl:sticky xl:top-4">
      <div className="flex items-start justify-between border-b border-orange-100 bg-orange-50/50 p-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">Edit Category</h2>
            <span
              className="rounded bg-orange-100 px-1.5 py-0.5 font-mono text-[10px]"
              style={{ color: BRAND }}
            >
              CATEGORY
            </span>
          </div>

          <div className="text-xs text-stone-600">
            {cat.name}
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5">
        <Field label="Category Name *" hint="Displayed to diners">
          <input
            className={inputCls}
            value={cat.name}
            onChange={(e) =>
              onChange({ name: e.target.value })
            }
            placeholder="Enter category name"
          />
        </Field>

        <Field label="Category ID">
          <div className="break-all rounded-xl border border-orange-200 bg-orange-50/50 px-4 py-3 font-mono text-xs text-stone-600">
            {cat.id}
          </div>
        </Field>

        <Field label="Category Image URL *">
          <input
            className={inputCls}
            value={cat.image || ""}
            onChange={(e) =>
              onChange({ image: e.target.value })
            }
            placeholder="https://example.com/image.jpg"
          />

          {cat.image && (
            <img
              src={cat.image}
              alt={cat.name}
              className="mt-3 h-28 w-28 rounded-xl border border-orange-100 object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}

          <p className="mt-1 text-[11px] text-stone-500">
            Enter a publicly accessible image URL.
          </p>
        </Field>

        <Field label="Category Slug">
          <div className="rounded-xl border border-orange-200 bg-orange-50/50 px-4 py-3 font-mono text-xs text-stone-600">
            tap2eat.in/menu/{cat.slug.replace("/cat-", "")}
          </div>
        </Field>

        <Field label="Description">
          <textarea
            rows={3}
            className={`${inputCls} resize-y`}
            value={cat.desc}
            onChange={(e) =>
              onChange({ desc: e.target.value })
            }
            placeholder="Description is not currently saved by the backend."
          />
          <p className="mt-1 text-[11px] text-stone-500">
            UI preview only. Backend schema does not support descriptions yet.
          </p>
        </Field>

        <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-3 text-xs text-stone-600">
          <div className="flex items-center gap-2 font-semibold text-stone-800">
            <Store size={15} style={{ color: BRAND }} />
            Linked Kitchen Counters
          </div>
          <p className="mt-2">
            Counter assignments are not configured in the current backend.
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-orange-100 pt-4">
          <div className="text-xs">
            <div className="text-sm font-semibold">
              Active on Student Menu
            </div>
            <div className="text-stone-600">
              UI-only setting
            </div>
          </div>

          <Toggle
            on={cat.active}
            onChange={() =>
              onChange({ active: !cat.active })
            }
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-orange-100 bg-orange-50/40 p-4 text-sm">
        <button
          type="button"
          onClick={onDelete}
          className="flex items-center gap-1.5 font-medium text-red-700"
        >
          <Trash2 size={15} />
          Delete
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="rounded-xl px-5 py-3 font-semibold text-white disabled:opacity-50"
          style={{ background: BRAND }}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </Card>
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
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[9px] text-white">
              5
            </span>
          </span>

          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
        </div>
      </div>

      <div className="flex items-center justify-between bg-orange-50 px-4 py-3 text-sm lg:hidden">
        <span className="text-stone-600">
          Catalog <span className="mx-1">›</span>
          <b style={{ color: BRAND }}>Categories</b>
        </span>

        <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
          <span className="h-2 w-2 rounded-full bg-green-600" />
          Sync Active
        </span>
      </div>
    </>
  );
}

/* ---------------- Mobile Category Card ---------------- */

function MobileCard({ c, onEdit, onDelete }) {
  return (
    <Card className="p-3">
      <div className="flex gap-3">
        {c.image ? (
          <img
            src={c.image}
            alt={c.name}
            className="h-[84px] w-[84px] shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div
            className={`relative h-[84px] w-[84px] shrink-0 rounded-xl bg-gradient-to-br ${c.g}`}
          >
            <span className="absolute bottom-1 right-1 rounded bg-white/90 px-1.5 text-[10px] font-bold">
              CAT
            </span>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <b className="text-[15px]">
              {c.name}
            </b>

            <span className="shrink-0 rounded-md bg-green-50 px-1.5 py-0.5 text-[10px] font-semibold text-green-700">
              ● Active
            </span>
          </div>

          <div
            className="mt-1 text-xs font-semibold"
            style={{ color: BRAND }}
          >
            Category
          </div>

          <div className="mt-1 break-all text-[10px] text-stone-500">
            ID: {c.id}
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <span className="flex flex-1 items-center gap-1.5 rounded-lg bg-orange-50 px-2.5 py-1.5 text-xs">
          <Store size={12} style={{ color: BRAND }} />
          Not assigned
        </span>

        <GripHorizontal size={16} className="text-stone-400" />

        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100"
          style={{ color: BRAND }}
        >
          <Pencil size={14} />
        </button>

        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-700"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </Card>
  );
}

/* ---------------- Mobile Edit Sheet ---------------- */

function MobileSheet({
  cat,
  onChange,
  onSave,
  saving,
}) {
  if (!cat) return null;

  return (
    <Card className="mt-6 border-orange-200 p-5 shadow-lg">
      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-orange-200" />

      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <i
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: BRAND }}
          />
          Edit Category
        </h2>

        <span
          className="rounded bg-orange-100 px-2 py-1 text-[11px] font-medium"
          style={{ color: BRAND }}
        >
          Fast Config
        </span>
      </div>

      <div className="mt-4 space-y-4">
        <Field label="Category Name *">
          <input
            className={inputCls}
            value={cat.name}
            onChange={(e) =>
              onChange({ name: e.target.value })
            }
            placeholder="Category name"
          />
        </Field>

        <Field label="Category Image URL *">
          <input
            className={inputCls}
            value={cat.image || ""}
            onChange={(e) =>
              onChange({ image: e.target.value })
            }
            placeholder="Enter image URL"
          />
        </Field>

        {cat.image && (
          <img
            src={cat.image}
            alt={cat.name}
            className="h-24 w-24 rounded-xl object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}

        <Field label="Description">
          <textarea
            rows={2}
            className={`${inputCls} resize-y`}
            value={cat.desc}
            onChange={(e) =>
              onChange({ desc: e.target.value })
            }
            placeholder="Description (UI only)"
          />
        </Field>

        <div className="flex items-center justify-between border-t border-orange-100 pt-4">
          <div className="text-xs">
            <div className="text-sm font-semibold">
              Publish Immediately
            </div>
            <div className="text-stone-600">
              UI-only setting
            </div>
          </div>

          <Toggle
            on={cat.active}
            onChange={() =>
              onChange({ active: !cat.active })
            }
          />
        </div>

        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-white disabled:opacity-50"
          style={{ background: BRAND }}
        >
          <Check size={16} />
          {saving ? "Saving..." : "Save Category"}
        </button>
      </div>
    </Card>
  );
}

/* ---------------- Mobile Bottom Navigation ---------------- */

function MobileBottomNav() {
  const nav = [
    [LayoutDashboard, "Dashboard"],
    [ClipboardList, "Orders", false, "12"],
    [Soup, "Menu"],
    [Shapes, "Categories", true],
    [Settings, "Settings"],
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-orange-100 bg-white px-1 py-2 text-[11px] lg:hidden">
      {nav.map(([Icon, label, active, badge]) => (
        <div
          key={label}
          className={`relative flex flex-col items-center gap-0.5 rounded-xl py-1.5 ${active
            ? "bg-orange-100 font-semibold"
            : "text-stone-700"
            }`}
          style={active ? { color: BRAND } : undefined}
        >
          <Icon size={20} />
          {label}

          {badge && (
            <span className="absolute right-3 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[9px] text-white">
              {badge}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}

/* ---------------- Main Page ---------------- */

export default function ManageCategories() {
  const navigate = useNavigate();

  const [cats, setCats] = useState([]);
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("list");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const current =
    cats.find((c) => c.id === selected) || cats[0] || null;

  // Fetch all categories
  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/categories");

      const categories = (response.data.data || []).map(
        (category, index) => normalizeCategory(category, index)
      );

      setCats(categories);

      setSelected((previous) =>
        categories.some((category) => category.id === previous)
          ? previous
          : categories[0]?.id || null
      );
    } catch (err) {
      console.error("Fetch categories error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to fetch categories."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch on page load
  useEffect(() => {
    fetchCategories();
  }, []);

  // Update local category form
  const patch = (updatedFields) => {
    if (!current) return;

    setCats((previous) =>
      previous.map((category) =>
        category.id === current.id
          ? { ...category, ...updatedFields }
          : category
      )
    );
  };

  // Add new category
  const handleAddCategory = async () => {
    const name = window.prompt("Enter category name:");

    if (!name || !name.trim()) return;

    const image = window.prompt(
      "Enter a publicly accessible category image URL:"
    );

    if (!image || !image.trim()) {
      alert("Category image is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await api.post("/categories/add", {
        name: name.trim(),
        image: image.trim(),
      });

      const newCategory = normalizeCategory(
        response.data.data,
        0
      );

      setCats((previous) => [newCategory, ...previous]);
      setSelected(newCategory.id);

      setSuccess("Category added successfully!");
    } catch (err) {
      console.error("Add category error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to add category."
      );
    } finally {
      setSaving(false);
    }
  };

  // Update category
  const handleSaveCategory = async () => {
    if (!current) return;

    if (!current.name.trim()) {
      alert("Category name is required.");
      return;
    }

    if (!current.image?.trim()) {
      alert("Category image URL is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await api.patch(
        `/categories/${current.id}`,
        {
          name: current.name.trim(),
          image: current.image.trim(),
        }
      );

      const updatedCategory = normalizeCategory(
        response.data.data,
        0
      );

      setCats((previous) =>
        previous.map((category) =>
          category.id === current.id
            ? {
              ...category,
              ...updatedCategory,
            }
            : category
        )
      );

      setSuccess("Category updated successfully!");
    } catch (err) {
      console.error("Update category error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to update category."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete category
  const remove = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await api.delete(`/categories/${id}`);

      const updated = cats.filter(
        (category) => category.id !== id
      );

      setCats(updated);

      if (selected === id) {
        setSelected(updated[0]?.id || null);
      }

      setSuccess("Category deleted successfully!");
    } catch (err) {
      console.error("Delete category error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to delete category."
      );
    }
  };

  const stats = [
    [
      "Total Categories",
      cats.length,
      "Fetched from database",
      Shapes,
      "bg-orange-100",
    ],
    [
      "Total Food Items",
      "—",
      "Food API aggregation required",
      Layers,
      "bg-stone-100",
    ],
    [
      "Top Category",
      "—",
      "Food statistics unavailable",
      TrendingUp,
      "bg-orange-100",
      true,
    ],
    [
      "Uncategorized Items",
      "—",
      "Not available",
      ListChecks,
      "bg-stone-100",
    ],
  ];

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] text-stone-900 lg:pb-0">
      {/* <Sidebar /> */}

      <div className="min-w-0 flex-1">
        {/* <DesktopTopbar
          onRefresh={fetchCategories}
          loading={loading}
        /> */}

        {/* <MobileHeader /> */}

        <main className="w-full">

          {/* Alerts */}

          {error && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              <span>{error}</span>

              <button
                type="button"
                onClick={fetchCategories}
                className="font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          {success && (
            <div className="mb-4 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
              <span>{success}</span>

              <button
                type="button"
                onClick={() => setSuccess("")}
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* Desktop heading */}

          <div className="hidden items-end justify-between gap-4 lg:flex">
            <div>
              <div className="text-xs text-stone-500">
                Admin <span className="mx-1">/</span>
                Categories <span className="mx-1"></span>
                {/* <span
                  className="font-semibold"
                  style={{ color: BRAND }}
                >
                  Categories
                </span> */}
              </div>

              <h1 className="mt-2 text-4xl font-bold">
                Manage Categories
              </h1>

              <p className="mt-1 text-stone-600">
                Organize menu taxonomy, counter routing, and dining hall catalog grouping
              </p>
            </div>

            <div className="flex shrink-0 gap-3 text-sm font-semibold">
              <button
                type="button"
                onClick={() => {
                  const csv = [
                    ["Category ID", "Name", "Image"],
                    ...cats.map((c) => [c.id, c.name, c.image]),
                  ]
                    .map((row) =>
                      row
                        .map((value) =>
                          `"${String(value ?? "").replace(/"/g, '""')}"`
                        )
                        .join(",")
                    )
                    .join("\n");

                  const blob = new Blob([csv], {
                    type: "text/csv;charset=utf-8;",
                  });

                  const url = URL.createObjectURL(blob);
                  const link = document.createElement("a");

                  link.href = url;
                  link.download = "tap2eat-categories.csv";
                  link.click();

                  URL.revokeObjectURL(url);
                }}
                className="flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-5 py-3"
              >
                <Download size={15} />
                Export Taxonomy
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/categories/add")}
                disabled={saving}
                className="flex items-center gap-2 rounded-xl px-5 py-3 text-white disabled:opacity-50"
                style={{ background: BRAND }}
              >
                <Plus size={16} />
                Add New Category
              </button>
            </div>
          </div>

          {/* Mobile heading */}

          <div className="flex items-center justify-between lg:hidden">
            <h1 className="text-2xl font-bold">
              Manage Categories
            </h1>

            <button
              type="button"
              onClick={fetchCategories}
              disabled={loading}
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
                style={{ color: BRAND }}
              />
            </button>
          </div>

          {/* Mobile stats */}

          <div className="mt-3 grid grid-cols-3 gap-2 lg:hidden">
            {[
              ["Total", cats.length, "Cats"],
              ["Inventory", "—", "Dishes"],
              ["Live Status", "—", "Active"],
            ].map(([label, value, unit]) => (
              <div
                key={label}
                className="rounded-xl border border-orange-100 bg-white p-3"
              >
                <div className="text-[11px] text-stone-600">
                  {label}
                </div>

                <div
                  className="text-xl font-bold"
                  style={{ color: BRAND }}
                >
                  {value}
                  <span className="text-xs font-normal text-stone-600">
                    {" "}{unit}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop stats */}

          <section className="mt-6 hidden grid-cols-4 gap-5 lg:grid">
            {stats.map(
              ([label, value, sub, Icon, iconBg, top]) => (
                <Card key={label} className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm text-stone-700">
                        {label}
                      </div>

                      <div
                        className={`mt-2 font-bold ${top ? "text-2xl" : "text-4xl"
                          }`}
                      >
                        {value}
                      </div>
                    </div>

                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}
                      style={{ color: BRAND }}
                    >
                      <Icon size={20} />
                    </span>
                  </div>

                  <div
                    className={`mt-3 inline-block rounded-lg px-3 py-1.5 text-xs ${top
                      ? "bg-orange-100"
                      : "bg-stone-100 text-stone-600"
                      }`}
                    style={top ? { color: BRAND } : undefined}
                  >
                    {sub}
                  </div>
                </Card>
              )
            )}
          </section>

          {/* Loading */}

          {loading && (
            <div className="flex items-center justify-center gap-3 py-24 text-stone-600">
              <RefreshCw
                size={22}
                className="animate-spin"
                style={{ color: BRAND }}
              />
              Loading categories...
            </div>
          )}

          {/* Desktop main */}

          {!loading && (
            <div className="mt-6 hidden items-start gap-5 lg:grid xl:grid-cols-[1fr_380px]">
              <CategoryTable
                cats={cats}
                selected={current?.id}
                setSelected={setSelected}
                view={view}
                setView={setView}
              />

              {current && (
                <EditPanel
                  cat={current}
                  onChange={patch}
                  onDelete={() => remove(current.id)}
                  onSave={handleSaveCategory}
                  saving={saving}
                />
              )}
            </div>
          )}

          {/* Mobile main */}

          {!loading && (
            <div className="mt-4 space-y-3 lg:hidden">
              <div className="flex gap-2">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-orange-100 bg-white px-3 py-3 text-sm text-stone-400">
                  <Search size={16} />
                  Categories loaded from database
                </div>

                <button
                  type="button"
                  className="rounded-xl border border-orange-100 bg-white p-3"
                >
                  <SlidersHorizontal size={18} />
                </button>
              </div>

              {cats.length === 0 ? (
                <Card className="p-8 text-center">
                  <Shapes
                    size={35}
                    className="mx-auto mb-3 text-stone-400"
                  />
                  <h3 className="font-semibold">
                    No categories yet
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">
                    Add your first food category.
                  </p>
                </Card>
              ) : (
                cats.map((category) => (
                  <div
                    key={category.id}
                    onClick={() => setSelected(category.id)}
                    className={
                      selected === category.id
                        ? "rounded-2xl ring-2 ring-orange-300"
                        : ""
                    }
                  >
                    <MobileCard
                      c={category}
                      onEdit={() => setSelected(category.id)}
                      onDelete={() => remove(category.id)}
                    />
                  </div>
                ))
              )}

              {current && (
                <MobileSheet
                  cat={current}
                  onChange={patch}
                  onSave={handleSaveCategory}
                  saving={saving}
                />
              )}
            </div>
          )}
        </main>

        {/* Mobile Add Button */}

        <button
          type="button"
          onClick={() => navigate("/admin/categories/add")}
          disabled={saving}
          className="fixed bottom-10 right-4 z-30 flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-white shadow-lg disabled:opacity-50 lg:hidden"
          style={{ background: BRAND }}
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* <MobileBottomNav /> */}
    </div>
  );
}
