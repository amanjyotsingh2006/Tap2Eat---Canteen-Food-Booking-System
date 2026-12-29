
import { useEffect, useState } from "react";
import api from "../../../services/api.js";

import {
  UtensilsCrossed,
  Search,
  Bell,
  Calendar,
  ChevronDown,
  ChevronRight,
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
  User,
  Mail,
  Phone,
  CalendarDays,
  Save,
  Pencil,
  ShieldCheck,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

const BRAND = "#B93A0B";
const ORANGE = "#EA6A12";

/* ---------- Helpers ---------- */

const getErrorMessage = (error) =>
  error?.response?.data?.message ||
  error?.message ||
  "Something went wrong. Please try again.";

const getInitials = (name = "Admin") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* ---------- UI Components ---------- */

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl border border-orange-100 bg-white ${className}`}
  >
    {children}
  </div>
);

const Badge = ({ children, tone = "orange" }) => {
  const tones = {
    orange: "bg-orange-100 text-orange-800",
    green: "bg-green-100 text-green-800",
    blue: "bg-blue-100 text-blue-800",
    stone: "bg-stone-100 text-stone-600",
    red: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-1 text-[10px] font-semibold tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

const Label = ({ children }) => (
  <span className="text-[11px] font-semibold tracking-wider text-stone-500">
    {children}
  </span>
);

function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div
      className={`fixed right-4 top-20 z-[100] flex max-w-sm items-center gap-3 rounded-xl border bg-white p-4 shadow-lg ${
        toast.type === "success"
          ? "border-green-200"
          : "border-red-200"
      }`}
    >
      {toast.type === "success" ? (
        <CheckCircle2 className="shrink-0 text-green-600" size={20} />
      ) : (
        <AlertCircle className="shrink-0 text-red-600" size={20} />
      )}

      <p className="flex-1 text-sm text-stone-700">{toast.message}</p>

      <button onClick={onClose}>
        <span className="text-lg text-stone-400">×</span>
      </button>
    </div>
  );
}

/* ---------- Sidebar ---------- */

function Sidebar({ active = "Settings" }) {
  const main = [
    [LayoutDashboard, "Dashboard"],
    [ClipboardList, "Orders", "12 New"],
    [Soup, "Food Items"],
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
        href="#"
        key={label}
        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] ${
          isActive
            ? "border-l-4 bg-orange-50 font-semibold"
            : "text-stone-700 hover:bg-stone-50"
        }`}
        style={
          isActive
            ? { color: BRAND, borderColor: BRAND }
            : undefined
        }
      >
        <Icon size={19} />
        <span className="flex-1">{label}</span>

        {badge && (
          <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-800">
            {badge}
          </span>
        )}

        {isActive && (
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: BRAND }}
          />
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
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-800">
          <User size={18} />
        </div>

        <div className="min-w-0 flex-1 text-sm leading-tight">
          <div className="font-semibold">Administrator</div>
          <div className="text-xs text-stone-500">Admin Account</div>
        </div>

        <LogOut size={17} className="text-stone-600" />
      </div>
    </aside>
  );
}

/* ---------- Topbar ---------- */

function DesktopTopbar() {
  return (
    <div className="sticky top-0 z-10 hidden items-center gap-3 border-b border-orange-100 bg-[#FFFAF6]/95 px-8 py-3 backdrop-blur lg:flex">
      <div className="flex w-56 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-400">
        <Search size={16} />
        Search
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700">
          <span className="h-2 w-2 rounded-full bg-green-600" />
          Account Connected
        </div>

        <Bell size={20} />

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 font-semibold text-orange-800">
          <User size={18} />
        </div>

        <ChevronDown size={14} />
      </div>
    </div>
  );
}

function MobileHeader() {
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
        <Bell size={20} />
      </div>
    </div>
  );
}

/* ---------- Avatar ---------- */

function Avatar({ user }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative h-24 w-24 shrink-0">
      {user?.profilePic && !imageError ? (
        <img
          src={user.profilePic}
          alt="Admin profile"
          onError={() => setImageError(true)}
          className="h-full w-full rounded-full object-cover ring-4 ring-orange-50"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-orange-300 to-orange-700 text-2xl font-bold text-white ring-4 ring-orange-50">
          {getInitials(user?.fullName)}
        </div>
      )}

      <span
        className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-white"
        style={{ background: ORANGE }}
      >
        <User size={13} />
      </span>
    </div>
  );
}

/* ---------- Profile Hero ---------- */

function ProfileHero({ user }) {
  return (
    <Card className="p-5 lg:p-7">
      <div className="hidden items-center gap-6 lg:flex">
        <Avatar user={user} />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">
              {user?.fullName || "Administrator"}
            </h2>

            <Badge tone="orange">
              {(user?.role || "admin").toUpperCase()}
            </Badge>
          </div>

          <div className="mt-2 flex items-center gap-2 text-xs text-stone-600">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            Active Account
          </div>

          <div className="mt-3 space-y-1.5 text-xs text-stone-600">
            <div className="flex items-center gap-2">
              <Mail size={13} style={{ color: BRAND }} />
              {user?.email || "No email available"}
            </div>

            <div className="flex items-center gap-2">
              <Phone size={13} style={{ color: BRAND }} />
              {user?.phone || "Phone number not added"}
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays size={13} style={{ color: BRAND }} />
              Member since {formatDate(user?.createdAt)}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-orange-100 bg-orange-50/50 px-5 py-4 text-center">
          <ShieldCheck
            size={26}
            className="mx-auto"
            style={{ color: BRAND }}
          />

          <div className="mt-2 text-sm font-bold">
            {user?.role === "admin" ? "Admin Access" : "User Account"}
          </div>

          <div className="mt-1 text-[11px] text-stone-500">
            Account Role
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center text-center lg:hidden">
        <Avatar user={user} />

        <h2 className="mt-3 text-xl font-bold">
          {user?.fullName || "Administrator"}
        </h2>

        <div className="mt-1 text-xs text-stone-600">
          {user?.email}
        </div>

        <div className="mt-2">
          <Badge tone="orange">
            {(user?.role || "admin").toUpperCase()}
          </Badge>
        </div>

        <div className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-green-50 py-2 text-xs text-green-700">
          <span className="h-2 w-2 rounded-full bg-green-600" />
          Account Active
        </div>
      </div>
    </Card>
  );
}

/* ---------- Personal Details ---------- */

function PersonalDetails({ user, onSaved, showToast }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFullName(user?.fullName || "");
    setPhone(user?.phone || "");
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();

    if (!fullName.trim()) {
      showToast("Full name is required.", "error");
      return;
    }

    if (phone && !/^\d{10}$/.test(phone)) {
      showToast("Phone number must contain exactly 10 digits.", "error");
      return;
    }

    try {
      setSaving(true);

      const response = await api.patch("/profile/profile", {
        fullName: fullName.trim(),
        phone: phone.trim(),
      });

      const updatedUser = response?.data?.data;

      if (updatedUser) {
        onSaved(updatedUser);
      }

      showToast(
        response?.data?.message || "Profile updated successfully.",
        "success"
      );
    } catch (error) {
      showToast(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="p-5 lg:p-7">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-bold lg:text-lg">
          <User size={19} style={{ color: ORANGE }} />
          Personal Information
        </h2>

        <Badge tone="green">Backend Connected</Badge>
      </div>

      <form onSubmit={handleSave}>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <label className="block">
            <Label>FULL NAME</Label>
            <div className="relative mt-1.5">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 pr-9 text-sm outline-none focus:border-orange-400"
              />
              <Pencil
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400"
              />
            </div>
          </label>

          <label className="block">
            <Label>EMAIL ADDRESS</Label>
            <div className="relative mt-1.5">
              <input
                type="email"
                value={user?.email || ""}
                readOnly
                className="w-full rounded-lg border border-stone-200 bg-stone-100 px-3 py-2.5 pr-9 text-sm text-stone-500 outline-none"
              />
              <Check
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600"
              />
            </div>
          </label>

          <label className="block">
            <Label>CONTACT PHONE</Label>
            <div className="relative mt-1.5">
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, ""))
                }
                placeholder="Enter 10 digit phone number"
                className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 pr-9 text-sm outline-none focus:border-orange-400"
              />
              <Phone
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400"
              />
            </div>
          </label>

          <label className="block">
            <Label>ACCOUNT ROLE</Label>
            <input
              type="text"
              value={(user?.role || "user").toUpperCase()}
              readOnly
              className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-100 px-3 py-2.5 text-sm text-stone-500 outline-none"
            />
          </label>

          <label className="block lg:col-span-2">
            <Label>ACCOUNT CREATED</Label>
            <input
              type="text"
              value={formatDate(user?.createdAt)}
              readOnly
              className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-100 px-3 py-2.5 text-sm text-stone-500 outline-none"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:justify-end">
          <button
            type="button"
            onClick={() => {
              setFullName(user?.fullName || "");
              setPhone(user?.phone || "");
            }}
            className="rounded-xl bg-stone-100 px-5 py-3 text-sm font-medium text-stone-700 hover:bg-stone-200 lg:order-1 lg:py-2.5"
          >
            Discard Changes
          </button>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 lg:order-2 lg:py-2.5"
            style={{ background: ORANGE }}
          >
            {saving ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}

            {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </form>
    </Card>
  );
}

/* ---------- Password Field ---------- */

function PasswordField({ label, value, onChange, placeholder }) {
  const [show, setShow] = useState(false);

  return (
    <label className="block">
      <Label>{label}</Label>

      <div className="relative mt-1.5">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 pr-12 text-sm outline-none focus:border-orange-400"
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </label>
  );
}

/* ---------- Change Password ---------- */

function PasswordCard({ showToast }) {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmPassword) {
      showToast("Please fill in all password fields.", "error");
      return;
    }

    if (newPassword.length < 8) {
      showToast("New password must be at least 8 characters.", "error");
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast("New password and confirm password do not match.", "error");
      return;
    }

    if (oldPassword === newPassword) {
      showToast("New password must be different from the old password.", "error");
      return;
    }

    try {
      setSaving(true);

      const response = await api.patch("/profile/change-password", {
        oldPassword,
        newPassword,
      });

      showToast(
        response?.data?.message || "Password changed successfully.",
        "success"
      );

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      showToast(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="p-5 lg:p-7">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold lg:text-lg">
          <KeyRound size={19} style={{ color: ORANGE }} />
          Change Password
        </h2>

        <Badge tone="green">Backend Connected</Badge>
      </div>

      <p className="mt-2 text-xs text-stone-500">
        Update your account password to keep your administrator account secure.
      </p>

      <form onSubmit={handlePasswordChange}>
        <div className="mt-5 space-y-4">
          <PasswordField
            label="CURRENT PASSWORD"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            placeholder="Enter current password"
          />

          <PasswordField
            label="NEW PASSWORD"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
          />

          <PasswordField
            label="CONFIRM NEW PASSWORD"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
          />
        </div>

        <div className="mt-4 rounded-xl bg-orange-50 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-orange-800">
            <ShieldCheck size={15} />
            Password Requirements
          </div>

          <p className="mt-1 text-[11px] text-stone-600">
            Your new password must contain at least 8 characters.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          style={{ background: "#475A7A" }}
        >
          {saving ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <RefreshCw size={15} />
          )}

          {saving ? "Updating..." : "Update Password"}
        </button>
      </form>
    </Card>
  );
}

/* ---------- Account Information ---------- */

function AccountInformation({ user }) {
  return (
    <Card className="p-5 lg:p-7">
      <h2 className="flex items-center gap-2 text-base font-bold lg:text-lg">
        <ShieldCheck size={19} style={{ color: ORANGE }} />
        Account Information
      </h2>

      <div className="mt-5 space-y-4">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 p-3">
          <div>
            <div className="text-sm font-semibold">Account Status</div>
            <div className="mt-1 text-xs text-stone-500">
              Your account is authenticated
            </div>
          </div>

          <Badge tone="green">Active</Badge>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 p-3">
          <div>
            <div className="text-sm font-semibold">Account Role</div>
            <div className="mt-1 text-xs text-stone-500">
              Assigned access level
            </div>
          </div>

          <Badge tone="orange">
            {(user?.role || "user").toUpperCase()}
          </Badge>
        </div>

        <div className="rounded-xl bg-stone-50 p-3">
          <div className="text-sm font-semibold">Registered Email</div>
          <div className="mt-1 break-all text-xs text-stone-500">
            {user?.email || "Not available"}
          </div>
        </div>

        <div className="rounded-xl bg-stone-50 p-3">
          <div className="text-sm font-semibold">Account Created</div>
          <div className="mt-1 text-xs text-stone-500">
            {formatDate(user?.createdAt)}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-orange-100 bg-orange-50/50 p-3">
        <div className="flex items-start gap-2">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0"
            style={{ color: BRAND }}
          />

          <p className="text-xs leading-relaxed text-stone-600">
            Your account details are retrieved from the Tap2Eat backend.
            Email and account role are read-only in this profile page.
          </p>
        </div>
      </div>
    </Card>
  );
}

/* ---------- Main Page ---------- */

export default function AdminProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  /* Fetch logged-in user's profile */
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/profile/profile");

      setUser(response?.data?.data || null);

      if (!response?.data?.data) {
        setError("Profile data was not returned by the server.");
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleProfileSaved = (updatedUser) => {
    setUser((previous) => ({
      ...previous,
      ...updatedUser,
    }));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6]">
        <div className="text-center">
          <LoaderCircle
            size={36}
            className="mx-auto animate-spin"
            style={{ color: BRAND }}
          />
          <p className="mt-3 text-sm font-medium text-stone-600">
            Loading admin profile...
          </p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] p-4">
        <Card className="w-full max-w-md p-7 text-center">
          <AlertCircle
            size={38}
            className="mx-auto text-red-600"
          />

          <h2 className="mt-4 text-xl font-bold">
            Unable to Load Profile
          </h2>

          <p className="mt-2 text-sm text-stone-500">
            {error || "Profile information could not be retrieved."}
          </p>

          <button
            onClick={fetchProfile}
            className="mt-5 rounded-xl px-6 py-3 text-sm font-semibold text-white"
            style={{ background: BRAND }}
          >
            Try Again
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FFFAF6] pb-6 text-stone-900">
      {/* <Sidebar active="Settings" /> */}

      <div className="min-w-0 flex-1">
        {/* <DesktopTopbar />
        <MobileHeader /> */}

        <main className="w-full">
          {/* Page heading */}

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-stone-500 lg:text-xs">
                <span>Admin</span>/
                <span>Profile</span>
              </div>

              <h1 className="mt-2 text-2xl font-bold lg:text-4xl">
                Admin Profile & Credentials
              </h1>

              <p className="mt-2 hidden max-w-xl text-sm text-stone-600 lg:block">
                Manage your administrator profile, personal information,
                and account password.
              </p>
            </div>

            <div className="hidden items-center gap-2 lg:flex">
              <span className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs text-green-800">
                <span className="h-2 w-2 rounded-full bg-green-600" />
                Backend Connected
              </span>
            </div>
          </div>

          {/* Toast */}

          <Toast
            toast={toast}
            onClose={() => setToast(null)}
          />

          {/* Profile hero */}

          <ProfileHero user={user} />

          {/* Main content */}

          <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr] lg:gap-6">
            <div className="space-y-4 lg:space-y-6">
              <PersonalDetails
                user={user}
                onSaved={handleProfileSaved}
                showToast={showToast}
              />
            </div>

            <div className="space-y-4 lg:space-y-6">
              <PasswordCard showToast={showToast} />
              <AccountInformation user={user} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
