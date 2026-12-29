
import { useEffect, useState } from "react";
import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import api from "../../../frontend/src/services/api.js";

import {
  UtensilsCrossed,
  Bell,
  Plus,
  Calendar,
  ChevronDown,
  LayoutDashboard,
  ClipboardList,
  Soup,
  Shapes,
  Users,
  Star,
  Wallet,
  LogOut,
  Menu,
  Search,
  X,
} from "lucide-react";

const BRAND = "#B93A0B";

// Reusable Admin Avatar
function AdminAvatar({ user, size = "h-10 w-10" }) {
  const [imageError, setImageError] = useState(false);

  const initials = (user?.fullName || "Admin")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  return (
    <div
      className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-orange-300 to-orange-700 font-bold text-white`}
    >
      {user?.profilePic && !imageError ? (
        <img
          src={user.profilePic}
          alt="Admin profile"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

// Sidebar
function Sidebar({ mobile = false, onClose, user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    if (onClose) onClose();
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

  const Item = ([Icon, label, path]) => (
    <NavLink
      key={label}
      to={path}
      onClick={onClose}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] transition ${isActive
          ? "border-l-4 bg-orange-50 font-semibold"
          : "text-stone-700 hover:bg-orange-50"
        }`
      }
      style={({ isActive }) =>
        isActive ? { color: BRAND, borderColor: BRAND } : undefined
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
        </>
      )}
    </NavLink>
  );

  return (
    <aside
      className={`flex h-full w-[260px] shrink-0 flex-col border-r border-orange-100 bg-white ${mobile
          ? "shadow-2xl"
          : "sticky top-0 hidden h-screen lg:flex"
        }`}
    >
      <div className="flex items-center justify-between border-b border-orange-100 px-6 py-5">
        <Link
          to="/admin/dashboard"
          onClick={onClose}
          className="flex items-center gap-3"
        >
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
            style={{ background: BRAND }}
          >
            <UtensilsCrossed size={22} />
          </div>

          <div>
            <div className="text-xl font-bold leading-none" style={{ color: BRAND }}>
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

        {mobile && (
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-stone-600 hover:bg-orange-50"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-stone-500">
          OPERATION CENTER
        </div>

        {main.map((item) => Item(item))}
      </nav>

      {/* Admin Profile in Sidebar */}
      <div className="flex items-center justify-between gap-3 border-t border-orange-100 p-4">
        <Link
          to="/admin/profile"
          onClick={onClose}
          className="flex min-w-0 flex-1 items-center gap-3"
        >
          <AdminAvatar user={user} size="h-10 w-10" />

          <div className="min-w-0 text-sm leading-tight">
            <div className="truncate font-semibold">
              {user?.fullName || "Administrator"}
            </div>
            <div className="text-xs text-stone-500">
              {user?.role
                ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                : "Administrator"}
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg p-2 text-stone-600 transition hover:bg-red-50 hover:text-red-600"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}

// Desktop Navbar
function DesktopTopbar({ user }) {
  return (
    <header className="sticky top-0 z-20 hidden items-center gap-3 border-b border-orange-100 bg-[#FFFAF6]/95 px-8 py-2.5 backdrop-blur lg:flex">
      <div className="flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm">
        <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
        Kitchens Active:
        <b className="font-medium">North Canteen & South Court</b>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm">
          <Calendar size={15} style={{ color: BRAND }} />
          Today,{" "}
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          })}
        </div>

        <Link
          to="/admin/add-food"
          className="flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white"
          style={{ background: BRAND }}
        >
          <Plus size={18} />
          Add Food Item
        </Link>

        <Link to="/admin/notifications" className="p-2">
          <Bell size={20} />
        </Link>

        {/* Admin Profile in Desktop Navbar */}
        <Link
          to="/admin/profile"
          className="flex items-center gap-2"
        >
          <AdminAvatar user={user} size="h-9 w-9" />

          <div className="hidden text-left xl:block">
            <div className="text-sm font-semibold">
              {user?.fullName || "Administrator"}
            </div>
            <div className="text-[11px] text-stone-500">
              {user?.role || "Admin"}
            </div>
          </div>

          <ChevronDown size={14} />
        </Link>
      </div>
    </header>
  );
}

// Mobile Navbar
function MobileHeader({ onMenuClick, user }) {
  return (
    <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:hidden">

      {/* Hamburger Menu */}
      <button
        type="button"
        onClick={onMenuClick}
        className="-ml-2 rounded-lg p-2 text-stone-700 transition hover:bg-orange-50"
        aria-label="Open admin sidebar"
      >
        <Menu size={24} />
      </button>

      {/* Logo */}
      <Link to="/admin/dashboard">
        <div
          className="flex items-center gap-1.5 text-xl font-bold"
          style={{ color: BRAND }}
        >
          Tap2Eat
          <span className="rounded border border-orange-200 bg-orange-50 px-1.5 text-[10px] font-semibold">
            ADMIN
          </span>
        </div>
      </Link>

      <div className="ml-auto flex items-center gap-4">

        {/* Notification */}
        <Link to="/admin/notifications" className="relative">
          <Bell size={20} />

          <span
            className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full text-[9px] text-white"
            style={{ background: BRAND }}
          >
            5
          </span>
        </Link>

        {/* Admin Profile */}
        <Link to="/admin/profile">
          <AdminAvatar user={user} size="h-9 w-9" />
        </Link>

      </div>
    </div>
  );
}

// Admin Layout
export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Fetch admin profile
  useEffect(() => {
    const fetchAdminProfile = async () => {
      try {
        const response = await api.get("/profile/profile");
        setUser(response?.data?.data || null);
      } catch (error) {
        console.error("Failed to fetch admin profile:", error);
      }
    };

    fetchAdminProfile();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] text-stone-900">

      {/* Desktop Sidebar */}
      <Sidebar user={user} />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="absolute inset-0 h-full w-full bg-black/50"
          />

          <div className="absolute inset-y-0 left-0 z-10 animate-in slide-in-from-left duration-200">
            <Sidebar
              mobile={true}
              user={user}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="min-w-0 flex-1">

        {/* Desktop Navbar */}
        <DesktopTopbar user={user} />

        {/* Mobile Navbar */}
        <MobileHeader
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Page Content */}
        <main className="mx-auto w-full max-w-[1240px] px-4 py-4 pb-8 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
