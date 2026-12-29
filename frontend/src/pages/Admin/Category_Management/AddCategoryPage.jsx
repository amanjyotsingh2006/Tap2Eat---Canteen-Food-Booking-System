
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../../services/api.js";

import {
  UtensilsCrossed,
  LayoutDashboard,
  ClipboardList,
  Soup,
  Shapes,
  Users,
  Star,
  Store,
  Settings,
  LogOut,
  ShieldCheck,
  Bell,
  Search,
  ChevronRight,
  ArrowLeft,
  Image as ImageIcon,
  UploadCloud,
  X,
  Check,
  Plus,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

const BRAND = "#A8350A";

const inputCls =
  "w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#A8350A] focus:ring-2 focus:ring-orange-200";

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-orange-100 bg-white ${className}`}
    >
      {children}
    </div>
  );
}

function Field({ label, hint, required, children }) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between text-sm font-semibold text-stone-800">
        <span>
          {label}
          {required && <span className="ml-1 text-red-600">*</span>}
        </span>

        {hint && (
          <span className="text-xs font-normal text-stone-500">
            {hint}
          </span>
        )}
      </div>

      {children}
    </label>
  );
}

/* ---------------- Sidebar ---------------- */

function Sidebar() {
  const nav = [
    [LayoutDashboard, "Dashboard", "/admin/dashboard"],
    [ClipboardList, "Orders", "/admin/orders", "12"],
    [Soup, "Food Items", "/admin/foods"],
    [Shapes, "Categories", "/admin/categories", null, true],
    [Users, "Customers", "/admin/customers"],
    [Star, "Reviews", "/admin/reviews"],
    [Store, "Canteen Hub", "/admin/canteen-hub"],
    [Settings, "Settings", "/admin/settings"],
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

      <nav className="mt-5 flex-1 space-y-1 px-4">
        {nav.map(([Icon, label, path, badge, active]) => (
          <Link
            key={label}
            to={path}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] ${
              active
                ? "bg-orange-200/70 font-semibold"
                : "text-stone-800 hover:bg-orange-100"
            }`}
            style={active ? { color: BRAND } : undefined}
          >
            <Icon size={19} />
            <span className="flex-1">{label}</span>

            {badge && (
              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs">
                {badge}
              </span>
            )}
          </Link>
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

/* ---------------- Header ---------------- */

function DesktopTopbar() {
  return (
    <div className="hidden items-center gap-3 border-b border-orange-100 bg-[#FFF6EF] px-8 py-3 lg:flex">
      <div className="flex items-center gap-2 rounded-full border border-orange-100 bg-orange-100/60 px-4 py-2 text-xs">
        <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
        Kitchen Sync: Active
      </div>

      <div
        className="text-xs font-medium"
        style={{ color: BRAND }}
      >
        Campus Sync: Connected
      </div>

      <div className="mx-2 flex min-w-0 flex-1 items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2.5 text-sm text-stone-500">
        <Search size={16} />
        Search categories, dishes or tags...
      </div>

      <Bell size={19} />
    </div>
  );
}

/* ---------------- Mobile Header ---------------- */

function MobileHeader() {
  return (
    <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:hidden">
      <Link to="/admin/categories">
        <ArrowLeft size={21} />
      </Link>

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

      <div className="ml-auto">
        <Bell size={19} />
      </div>
    </div>
  );
}

/* ---------------- Main Component ---------------- */

export default function AddCategory() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [touched, setTouched] = useState({
    name: false,
    image: false,
  });

  const nameError =
    touched.name && !name.trim()
      ? "Category name is required."
      : "";

  const imageError =
    touched.image && !image.trim()
      ? "Category image URL is required."
      : "";

  const isValidUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      name: true,
      image: true,
    });

    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Please enter a category name.");
      return;
    }

    if (!image.trim()) {
      setError("Please enter a category image URL.");
      return;
    }

    if (!isValidUrl(image.trim())) {
      setError("Please enter a valid HTTP or HTTPS image URL.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/categories/add", {
        name: name.trim(),
        image: image.trim(),
      });

      setSuccess(
        response.data.message || "Category added successfully!"
      );

      setName("");
      setImage("");

      setTimeout(() => {
        navigate("/admin/categories");
      }, 1000);

    } catch (err) {
      console.error("Add category error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to create category. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] text-stone-900">
      {/* <Sidebar /> */}

      <div className="min-w-0 flex-1">
        {/* <DesktopTopbar /> */}
        {/* <MobileHeader /> */}

        <main className="w-full">

          {/* Breadcrumb */}

          <div className="mb-5 hidden items-center gap-2 text-xs text-stone-500 lg:flex">
            <Link to="/admin/dashboard">Admin</Link>
            <ChevronRight size={13} />
            <Link to="/admin/categories">Catalog</Link>
            <ChevronRight size={13} />
            <span style={{ color: BRAND }} className="font-semibold">
              Add Category
            </span>
          </div>

          {/* Heading */}

          <div className="mb-7">
            <Link
              to="/admin/categories"
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-[#A8350A]"
            >
              <ArrowLeft size={16} />
              Back to Categories
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold lg:text-4xl">
                  Add New Category
                </h1>

                <p className="mt-2 text-sm text-stone-600 lg:text-base">
                  Create a new category to organize your food menu.
                </p>
              </div>

              <div className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 lg:flex">
                <Shapes size={27} style={{ color: BRAND }} />
              </div>
            </div>
          </div>

          {/* Alerts */}

          {error && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              <Check size={19} />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid items-start gap-6 xl:grid-cols-[1fr_360px]">

              {/* Form */}

              <Card className="overflow-hidden">
                <div className="border-b border-orange-100 bg-orange-50/50 px-5 py-5 lg:px-7">
                  <h2 className="text-lg font-bold">
                    Category Information
                  </h2>

                  <p className="mt-1 text-xs text-stone-500">
                    Enter the basic information for your category.
                  </p>
                </div>

                <div className="space-y-6 p-5 lg:p-7">

                  {/* Name */}

                  <Field
                    label="Category Name"
                    required
                    hint={`${name.length}/60`}
                  >
                    <input
                      type="text"
                      value={name}
                      maxLength={60}
                      onChange={(e) => {
                        setName(e.target.value);
                        setError("");
                      }}
                      onBlur={() =>
                        setTouched((p) => ({ ...p, name: true }))
                      }
                      placeholder="e.g. South Indian Breakfast"
                      className={`${inputCls} ${
                        nameError ? "border-red-400" : ""
                      }`}
                    />

                    {nameError && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {nameError}
                      </p>
                    )}

                    <p className="mt-1.5 text-xs text-stone-500">
                      Choose a clear name that students can easily recognize.
                    </p>
                  </Field>

                  {/* Image URL */}

                  <Field
                    label="Category Image URL"
                    required
                  >
                    <input
                      type="url"
                      value={image}
                      onChange={(e) => {
                        setImage(e.target.value);
                        setError("");
                      }}
                      onBlur={() =>
                        setTouched((p) => ({ ...p, image: true }))
                      }
                      placeholder="https://example.com/category-image.jpg"
                      className={`${inputCls} ${
                        imageError ? "border-red-400" : ""
                      }`}
                    />

                    {imageError && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {imageError}
                      </p>
                    )}

                    <p className="mt-1.5 text-xs text-stone-500">
                      Paste a publicly accessible image URL.
                    </p>
                  </Field>

                  {/* Preview */}

                  <div>
                    <div className="mb-2 text-sm font-semibold text-stone-800">
                      Image Preview
                    </div>

                    <div className="flex min-h-[180px] items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-orange-200 bg-orange-50/40 p-4">
                      {image && isValidUrl(image) ? (
                        <img
                          src={image}
                          alt="Category preview"
                          className="max-h-[220px] w-full rounded-xl object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            e.currentTarget.parentElement.dataset.error = "true";
                          }}
                          onLoad={(e) => {
                            e.currentTarget.style.display = "block";
                            e.currentTarget.parentElement.dataset.error = "false";
                          }}
                        />
                      ) : (
                        <div className="text-center">
                          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100">
                            <ImageIcon
                              size={26}
                              style={{ color: BRAND }}
                            />
                          </div>

                          <p className="mt-3 text-sm font-medium text-stone-700">
                            Category image preview
                          </p>

                          <p className="mt-1 text-xs text-stone-500">
                            Your image will appear here.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Information */}

                  <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        size={19}
                        className="mt-0.5 shrink-0"
                        style={{ color: BRAND }}
                      />

                      <div className="text-xs leading-relaxed text-stone-600">
                        <b className="text-stone-800">
                          Important
                        </b>

                        <p className="mt-1">
                          Category name and image are required by the
                          current Tap2Eat backend. Descriptions,
                          counters and display priorities are not
                          supported by the current category model.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}

                <div className="flex flex-col-reverse justify-between gap-3 border-t border-orange-100 bg-orange-50/40 p-5 sm:flex-row lg:px-7">
                  <button
                    type="button"
                    onClick={() => navigate("/admin/categories")}
                    disabled={loading}
                    className="rounded-xl border border-orange-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-orange-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
                    style={{ background: BRAND }}
                  >
                    {loading ? (
                      <>
                        <RefreshCw size={17} className="animate-spin" />
                        Creating Category...
                      </>
                    ) : (
                      <>
                        <Plus size={17} />
                        Create Category
                      </>
                    )}
                  </button>
                </div>
              </Card>

              {/* Right Preview Card */}

              <div className="space-y-5">
                <Card className="overflow-hidden">
                  <div className="border-b border-orange-100 bg-orange-50/50 p-5">
                    <h3 className="font-bold">
                      Student Menu Preview
                    </h3>

                    <p className="mt-1 text-xs text-stone-500">
                      How the category image and name may appear.
                    </p>
                  </div>

                  <div className="p-4">
                    <div className="overflow-hidden rounded-xl border border-orange-100">
                      {image && isValidUrl(image) ? (
                        <img
                          src={image}
                          alt={name || "Category"}
                          className="h-40 w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-40 items-center justify-center bg-gradient-to-br from-orange-100 to-amber-200">
                          <ImageIcon
                            size={42}
                            className="text-orange-500"
                          />
                        </div>
                      )}

                      <div className="p-4">
                        <div className="font-bold">
                          {name.trim() || "Category Name"}
                        </div>

                        <div className="mt-1 text-xs text-stone-500">
                          Food category
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-5">
                  <h3 className="font-bold">
                    Creation Guidelines
                  </h3>

                  <div className="mt-4 space-y-3 text-xs text-stone-600">
                    <div className="flex items-start gap-2">
                      <Check size={15} className="shrink-0 text-green-600" />
                      Use a recognizable category name.
                    </div>

                    <div className="flex items-start gap-2">
                      <Check size={15} className="shrink-0 text-green-600" />
                      Use a clear, high-quality food image.
                    </div>

                    <div className="flex items-start gap-2">
                      <Check size={15} className="shrink-0 text-green-600" />
                      Avoid creating duplicate categories.
                    </div>

                    <div className="flex items-start gap-2">
                      <Check size={15} className="shrink-0 text-green-600" />
                      Use an image URL accessible to students.
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
