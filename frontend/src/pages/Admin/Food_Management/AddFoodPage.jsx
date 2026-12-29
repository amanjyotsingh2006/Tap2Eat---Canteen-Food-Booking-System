
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UtensilsCrossed,
  Search,
  Bell,
  Plus,
  LayoutDashboard,
  ClipboardList,
  Shapes,
  Users,
  Star,
  Store,
  Settings,
  HelpCircle,
  LogOut,
  SlidersHorizontal,
  ChevronDown,
  ChevronLeft,
  Menu,
  Soup,
  ArrowLeftRight,
  RefreshCw,
  AlertCircle,
  Image as ImageIcon,
  Link2,
  X,
  Save,
  Clock,
  IndianRupee,
  Tag,
  FileText,
  CheckCircle2,
} from "lucide-react";

import api from "../../../services/api.js";

const BRAND = "#A8350A";
const FOOD_LIST_PATH = "/admin/foods";

/* ---------------- Helpers ---------------- */

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || fallback;

const getCategoriesFromResponse = (response) => {
  const result = response?.data?.data;

  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.categories)) return result.categories;

  return [];
};

/* ---------------- Reusable Components ---------------- */

const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl border border-orange-100 bg-white ${className}`}>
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
    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${on ? "bg-emerald-600" : "bg-stone-200"
      }`}
  >
    <span
      className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"
        }`}
    />
  </button>
);

const Field = ({
  label,
  icon: Icon,
  required,
  error,
  hint,
  children,
}) => (
  <label className="block">
    <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-stone-600">
      {Icon && <Icon size={13} style={{ color: BRAND }} />}
      {label}
      {required && <span className="text-red-600">*</span>}
    </span>

    <div className="mt-1.5">{children}</div>

    {error ? (
      <span className="mt-1 block text-[11px] text-red-600">
        {error}
      </span>
    ) : (
      hint && (
        <span className="mt-1 block text-[11px] text-stone-500">
          {hint}
        </span>
      )
    )}
  </label>
);

const inputCls = (error) =>
  `w-full rounded-xl border bg-orange-50/30 px-3 py-3 text-sm outline-none focus:border-orange-400 ${error ? "border-red-400" : "border-stone-200"
  }`;

/* ---------------- Desktop Sidebar ---------------- */

function Sidebar({ onAddClick }) {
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
          onClick={onAddClick}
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
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] ${active
                ? "bg-orange-100 font-semibold"
                : "text-stone-700"
              }`}
            style={active ? { color: BRAND } : undefined}
          >
            <Icon size={19} />
            <span className="flex-1">{label}</span>

            {badge && (
              <span
                className={`text-xs ${badge === "12"
                    ? "rounded-full bg-stone-100 px-2 py-0.5 text-stone-600"
                    : "font-semibold"
                  }`}
                style={
                  badge.includes("★")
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

/* ---------------- Desktop Topbar ---------------- */

function DesktopTopbar() {
  return (
    <div className="hidden items-center gap-3 border-b border-orange-100 bg-white px-8 py-3 lg:flex">
      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-stone-200 bg-orange-50/30 px-3 py-2.5 text-sm text-stone-500">
        <Search size={16} />

        <input
          placeholder="Search dishes..."
          className="min-w-0 flex-1 bg-transparent outline-none"
        />
      </div>

      <div className="flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50/50 px-4 py-2 text-xs">
        <span className="h-2 w-2 rounded-full bg-green-600" />
        <b>Kitchen Sync: Active</b>
      </div>

      <button
        type="button"
        className="flex items-center gap-2 rounded-xl border border-orange-100 px-3 py-2.5 text-sm"
      >
        <Store size={15} style={{ color: BRAND }} />
        All Counters
        <ChevronDown size={14} />
      </button>

      <span className="relative">
        <Bell size={19} />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-orange-500" />
      </span>

      <SlidersHorizontal size={18} />

      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-stone-400 to-stone-700" />
    </div>
  );
}

/* ---------------- Mobile Header ---------------- */

function MobileHeader({ onBack }) {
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
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-stone-600"
        >
          <ChevronLeft size={16} />
          Food Items
          <span className="mx-1">›</span>
          <b className="text-stone-900">Add New</b>
        </button>

        <span className="flex items-center gap-1.5 rounded-full border border-green-200 bg-white px-3 py-1 text-xs">
          <span className="h-2 w-2 rounded-full bg-green-600" />
          Sync Active
        </span>
      </div>
    </>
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
          className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 ${active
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

/* ---------------- Live Preview ---------------- */

function PreviewCard({ form, categoryName, previewSrc }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [previewSrc]);

  return (
    <Card className="overflow-hidden">
      <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-amber-100 to-orange-200">
        {previewSrc && !imgError ? (
          <img
            src={previewSrc}
            alt="Food preview"
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <ImageIcon size={36} className="text-orange-400" />
        )}

        {!form.available && (
          <span className="absolute inset-x-0 bottom-0 bg-black/60 py-1 text-center text-[10px] font-semibold text-white">
            UNAVAILABLE
          </span>
        )}
      </div>

      <div className="p-4">
        <span
          className="rounded-md bg-orange-100 px-2 py-0.5 text-xs font-medium"
          style={{ color: BRAND }}
        >
          {categoryName || "Uncategorized"}
        </span>

        <div className="mt-2 text-lg font-bold leading-snug">
          {form.name || "Dish name"}
        </div>

        <p className="mt-1 line-clamp-2 text-xs text-stone-500">
          {form.description || "Dish description will appear here."}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-2xl font-bold" style={{ color: BRAND }}>
            ₹{form.price || 0}
          </span>

          <span className="flex items-center gap-1 text-xs text-stone-500">
            <Clock size={12} />
            {form.prep ? `${form.prep} min prep` : "Prep time —"}
          </span>
        </div>

        <div className="mt-3 border-t border-orange-100 pt-3 text-xs font-semibold">
          <span className={form.available ? "text-emerald-700" : "text-red-700"}>
            {form.available ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>
    </Card>
  );
}

/* ---------------- Initial Form ---------------- */

const initialForm = {
  name: "",
  category: "",
  price: "",
  prep: "",
  description: "",
  imageUrl: "",
  available: true,
};

/* ---------------- Main Page ---------------- */

export default function AddFoodItem() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);

  const [categories, setCategories] = useState([]);
  const [catLoading, setCatLoading] = useState(true);
  const [catError, setCatError] = useState("");

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);

  const goBack = () => navigate(FOOD_LIST_PATH);

  const setField = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [key]: "",
    }));
  };

  /* ---------------- Fetch Categories ---------------- */

  const fetchCategories = async () => {
    try {
      setCatLoading(true);
      setCatError("");

      const response = await api.get("/categories/");

      setCategories(getCategoriesFromResponse(response));
    } catch (err) {
      console.error("Fetch categories error:", err);

      setCatError(
        getErrorMessage(err, "Failed to load categories.")
      );
    } finally {
      setCatLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ---------------- Preview ---------------- */

  const categoryName = useMemo(
    () =>
      categories.find((c) => c._id === form.category)?.name || "",
    [categories, form.category]
  );

  const previewSrc = form.imageUrl.trim();

  /* ---------------- Validation ---------------- */

  const validate = () => {
    const next = {};

    if (!form.name.trim()) {
      next.name = "Food name is required.";
    }

    if (!form.category) {
      next.category = "Select a category.";
    }

    if (
      form.price === "" ||
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) <= 0
    ) {
      next.price = "Enter a valid price.";
    }

    if (
      form.prep !== "" &&
      (!Number.isFinite(Number(form.prep)) ||
        Number(form.prep) < 0)
    ) {
      next.prep = "Enter a valid preparation time.";
    }

    if (
      form.imageUrl.trim() &&
      !/^https?:\/\/.+/i.test(form.imageUrl.trim())
    ) {
      next.image = "Enter a valid image URL starting with http:// or https://.";
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  /* ---------------- Submit Food ---------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving || success) return;

    setSubmitError("");

    if (!validate()) return;

    try {
      setSaving(true);

      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        category: form.category,
        image: form.imageUrl.trim(),
        available: form.available ? "Yes" : "No",
      };

      if (form.prep !== "") {
        payload.preparationTime = Number(form.prep);
      }

      // Backend route: POST /api/v1/foods/add
      await api.post("/foods/add", payload);

      setSuccess(true);

      setTimeout(() => {
        navigate(FOOD_LIST_PATH);
      }, 900);
    } catch (err) {
      console.error("Add food error:", err);

      setSubmitError(
        getErrorMessage(
          err,
          "Unable to add food item. Please try again."
        )
      );
    } finally {
      setSaving(false);
    }
  };

  /* ---------------- Reset Form ---------------- */

  const reset = () => {
    setForm(initialForm);
    setErrors({});
    setSubmitError("");
    setSuccess(false);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] text-stone-900 lg:pb-0">
      {/* <Sidebar
        onAddClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      /> */}

      <div className="min-w-0 flex-1">
        {/* <DesktopTopbar /> */}

        {/* <MobileHeader onBack={goBack} /> */}

        <main className="w-full">
          {/* Desktop Heading */}

          <div className="hidden lg:block">
            <div className="text-xs text-stone-500">
              Admin
              <span className="mx-1">/</span>
              Food Items
              <span className="mx-1">/</span>
              Add New
            </div>

            <div className="mt-2 flex items-end justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold">
                  Add New Food
                </h1>

                <p className="mt-2 text-stone-600">
                  Create a new dish for the campus dining catalog with pricing,
                  category and availability.
                </p>
              </div>

              <button
                type="button"
                onClick={goBack}
                className="flex shrink-0 items-center gap-2 rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-semibold"
              >
                <ChevronLeft size={16} />
                Back to Food Items
              </button>
            </div>
          </div>

          <h1 className="text-2xl font-bold lg:hidden">
            Add New Food
          </h1>

          <p className="mt-1 text-xs text-stone-600 lg:hidden">
            Fill in the dish details below.
          </p>

          {/* Success Banner */}

          {success && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              <CheckCircle2 size={17} />
              Food item added successfully. Redirecting...
            </div>
          )}

          {/* Error Banner */}

          {submitError && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle size={17} />
              {submitError}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-4 grid gap-4 lg:mt-6 lg:grid-cols-[1.6fr_1fr] lg:gap-6"
          >
            {/* Left Column */}

            <div className="space-y-4 lg:space-y-6">
              {/* Basic Details */}

              <Card className="p-5 lg:p-7">
                <h2 className="flex items-center gap-2 text-base font-bold lg:text-lg">
                  <Soup size={18} style={{ color: BRAND }} />
                  Basic Details
                </h2>

                <div className="mt-5 grid gap-4 lg:grid-cols-2">
                  <div className="lg:col-span-2">
                    <Field
                      label="FOOD NAME"
                      icon={Tag}
                      required
                      error={errors.name}
                    >
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setField("name", e.target.value)
                        }
                        placeholder="e.g. Crispy Masala Dosa"
                        className={inputCls(errors.name)}
                      />
                    </Field>
                  </div>

                  <Field
                    label="CATEGORY"
                    icon={Shapes}
                    required
                    error={errors.category}
                  >
                    <div className="relative">
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setField("category", e.target.value)
                        }
                        disabled={catLoading}
                        className={`${inputCls(errors.category)} appearance-none pr-9 disabled:opacity-60`}
                      >
                        <option value="">
                          {catLoading
                            ? "Loading categories..."
                            : "Select category"}
                        </option>

                        {categories.map((c) => (
                          <option key={c._id} value={c._id}>
                            {c.name}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        size={15}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone-500"
                      />
                    </div>

                    {catError && (
                      <button
                        type="button"
                        onClick={fetchCategories}
                        className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-red-600"
                      >
                        <RefreshCw size={11} />
                        {catError} Retry
                      </button>
                    )}
                  </Field>

                  <Field
                    label="PRICE (₹)"
                    icon={IndianRupee}
                    required
                    error={errors.price}
                  >
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.price}
                      onChange={(e) =>
                        setField("price", e.target.value)
                      }
                      placeholder="0.00"
                      className={inputCls(errors.price)}
                    />
                  </Field>

                  <Field
                    label="PREPARATION TIME (MIN)"
                    icon={Clock}
                    error={errors.prep}
                    hint="Optional. Average kitchen prep time."
                  >
                    <input
                      type="number"
                      min="0"
                      value={form.prep}
                      onChange={(e) =>
                        setField("prep", e.target.value)
                      }
                      placeholder="e.g. 15"
                      className={inputCls(errors.prep)}
                    />
                  </Field>

                  <div className="lg:col-span-2">
                    <Field
                      label="DESCRIPTION"
                      icon={FileText}
                      hint={`${form.description.length}/300 characters`}
                    >
                      <textarea
                        rows={4}
                        maxLength={300}
                        value={form.description}
                        onChange={(e) =>
                          setField("description", e.target.value)
                        }
                        placeholder="Describe ingredients, taste and serving size..."
                        className={`${inputCls(false)} resize-none`}
                      />
                    </Field>
                  </div>
                </div>
              </Card>

              {/* Food Image */}

              <Card className="p-5 lg:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="flex items-center gap-2 text-base font-bold lg:text-lg">
                    <ImageIcon size={18} style={{ color: BRAND }} />
                    Food Image
                  </h2>

                  <div className="inline-flex rounded-xl border border-orange-100 bg-orange-50/40 p-1 text-xs">
                    <button
                      type="button"
                      onClick={() => setField("imageUrl", "")}
                      className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-semibold shadow-sm"
                      style={{ color: BRAND }}
                    >
                      <Link2 size={13} />
                      Image URL
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <Field
                    label="IMAGE URL"
                    icon={Link2}
                    error={errors.image}
                    hint="Paste a publicly accessible image URL."
                  >
                    <input
                      type="url"
                      value={form.imageUrl}
                      onChange={(e) =>
                        setField("imageUrl", e.target.value)
                      }
                      placeholder="https://example.com/dish.jpg"
                      className={inputCls(errors.image)}
                    />
                  </Field>
                </div>
              </Card>

              {/* Availability */}

              <Card className="p-5 lg:p-7">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <h2 className="text-base font-bold lg:text-lg">
                      Availability
                    </h2>

                    <p className="mt-1 text-xs text-stone-500">
                      Turn off to list the dish as out of stock for students.
                    </p>
                  </div>

                  <span
                    className={`text-sm font-semibold ${form.available
                        ? "text-emerald-700"
                        : "text-red-700"
                      }`}
                  >
                    {form.available ? "In Stock" : "Out of Stock"}
                  </span>

                  <Toggle
                    on={form.available}
                    onChange={() =>
                      setField("available", !form.available)
                    }
                  />
                </div>
              </Card>
            </div>

            {/* Right Column */}

            <div className="space-y-4 lg:sticky lg:top-6 lg:space-y-6 lg:self-start">
              <div>
                <div className="mb-2 text-xs font-semibold tracking-wider text-stone-500">
                  LIVE PREVIEW
                </div>

                <PreviewCard
                  form={form}
                  categoryName={categoryName}
                  previewSrc={previewSrc}
                />
              </div>

              {/* Desktop Actions */}

              <Card className="hidden p-5 lg:block">
                <button
                  type="submit"
                  disabled={saving || success}
                  className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white disabled:opacity-60"
                  style={{ background: BRAND }}
                >
                  {saving ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <Save size={16} />
                  )}

                  {saving ? "Saving..." : "Add Food Item"}
                </button>

                <button
                  type="button"
                  onClick={reset}
                  disabled={saving}
                  className="mt-2 w-full rounded-xl border border-orange-200 bg-orange-50 py-3 text-sm font-medium disabled:opacity-60"
                >
                  Reset Form
                </button>

                <button
                  type="button"
                  onClick={goBack}
                  disabled={saving}
                  className="mt-2 w-full rounded-xl py-2.5 text-sm text-stone-600"
                >
                  Cancel
                </button>
              </Card>
            </div>

            {/* Mobile Action Bar */}

            <div className="flex items-center gap-3 border-t border-orange-100 bg-white px-4 py-3 lg:hidden">
              <button
                type="button"
                onClick={goBack}
                disabled={saving}
                className="px-3 text-sm font-medium text-stone-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving || success}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white disabled:opacity-60"
                style={{ background: BRAND }}
              >
                {saving ? (
                  <RefreshCw size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}

                {saving ? "Saving..." : "Add Food Item"}
              </button>
            </div>
          </form>
        </main>
      </div>

      {/* <MobileBottomNav /> */}
    </div>
  );
}
