import { useEffect, useMemo, useState } from "react";
import {
    UtensilsCrossed,
    Search,
    Bell,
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
    SlidersHorizontal,
    Home,
    Eye,
    X,
    Trash2,
    MessageSquare,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    RefreshCw
} from "lucide-react";

import api from "../../../services/api.js";

const BRAND = "#B93A0B";
const ORANGE = "#EA6A12";

const statusTone = {
    Visible: "bg-green-100 text-green-700",
    "Pending Review": "bg-red-100 text-red-700"
};

const Card = ({ className = "", children }) => (
    <div className={`rounded-2xl border border-orange-100 bg-white ${className}`}>
        {children}
    </div>
);

const Stars = ({ rating = 0, size = 14 }) => (
    <span className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
            <Star
                key={i}
                size={size}
                fill={i <= rating ? ORANGE : "none"}
                stroke={i <= rating ? ORANGE : "#d6d3d1"}
            />
        ))}
    </span>
);

function Sidebar() {
    const main = [
        [LayoutDashboard, "Dashboard"],
        [ClipboardList, "Orders"],
        [Soup, "Food Items"],
        [Shapes, "Categories"],
        [Users, "Customers"],
        [Star, "Reviews"],
        [Wallet, "Payments"],
        [Bell, "Notifications"]
    ];

    const hub = [
        [Store, "Canteen Hub"],
        [Settings, "Settings"]
    ];

    const Item = ([Icon, label]) => {
        const active = label === "Reviews";

        return (
            <a
                key={label}
                href="#"
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] ${active
                    ? "border-l-4 bg-orange-50 font-semibold"
                    : "text-stone-700"
                    }`}
                style={
                    active
                        ? { color: BRAND, borderColor: BRAND }
                        : undefined
                }
            >
                <Icon size={19} />
                <span>{label}</span>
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

                {main.map(Item)}

                <div className="px-3 pb-2 pt-6 text-[11px] font-semibold tracking-wider text-stone-500">
                    HUB CONTROL
                </div>

                {hub.map(Item)}
            </nav>

            <div className="flex items-center gap-3 border-t border-orange-100 p-4">
                <div className="h-10 w-10 rounded-full bg-stone-300" />
                <div className="min-w-0 flex-1 text-sm leading-tight">
                    <div className="font-semibold">Admin</div>
                    <div className="text-xs text-stone-500">Administrator</div>
                </div>
                <LogOut size={17} className="text-stone-600" />
            </div>
        </aside>
    );
}

function Header() {
    return (
        <>
            <div className="sticky top-0 z-10 hidden items-center gap-3 border-b border-orange-100 bg-[#FFFAF6]/95 px-8 py-3 backdrop-blur lg:flex">
                <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-400">
                    <Search size={16} />
                    Admin Portal
                </div>

                <div className="ml-auto flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm">
                        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                        Canteen Management
                    </div>

                    <Bell size={20} />

                    <div className="h-9 w-9 rounded-full bg-stone-300" />

                    <ChevronDown size={14} />
                </div>
            </div>

            <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-orange-100 bg-white px-4 py-3 lg:hidden">
                <Menu size={22} />

                <div
                    className="text-xl font-bold"
                    style={{ color: BRAND }}
                >
                    Tap2Eat
                    <span className="ml-2 rounded border border-orange-200 bg-orange-50 px-1.5 text-[10px]">
                        ADMIN
                    </span>
                </div>

                <div className="ml-auto flex items-center gap-4">
                    <Bell size={20} />
                    <div className="h-9 w-9 rounded-full bg-stone-300" />
                </div>
            </div>
        </>
    );
}

function MobileBottomNav() {
    const tabs = [
        [Home, "Home"],
        [ClipboardList, "Orders"],
        [Star, "Reviews"],
        [Soup, "Food"],
        [Menu, "More"]
    ];

    return (
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-orange-100 bg-white px-2 py-2 text-[11px] lg:hidden">
            {tabs.map(([Icon, label]) => {
                const active = label === "Reviews";

                return (
                    <div
                        key={label}
                        className={`flex flex-col items-center gap-0.5 rounded-full py-1 ${active ? "text-white" : "text-stone-700"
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

function formatDate(date) {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function getInitials(name) {
    if (!name) return "U";

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("");
}

function ReviewDetails({ review, onClose, onDelete }) {
    if (!review) return null;

    const customerName = review.user?.fullName || "Unknown customer";
    const foodName = review.food?.name || "Food item";

    return (
        <Card className="overflow-hidden">
            <div className="flex items-center gap-2 border-b border-orange-100 px-4 py-3 lg:px-6">
                <h3 className="font-bold">Review Details</h3>

                <span className="ml-auto text-xs text-stone-500">
                    {formatDate(review.createdAt)}
                </span>

                <button
                    onClick={onClose}
                    className="ml-2 text-stone-500"
                    aria-label="Close review details"
                >
                    <X size={18} />
                </button>
            </div>

            <div className="space-y-4 p-4 lg:p-6">
                <div className="flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-50/50 p-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                        {getInitials(customerName)}
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="font-semibold">{customerName}</div>

                        <div className="truncate text-xs text-stone-500">
                            {review.user?.email || "Email unavailable"}
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-orange-100 p-3">
                    <div className="text-xs text-stone-500">Food item</div>
                    <div className="mt-1 font-semibold">{foodName}</div>
                </div>

                <div className="flex items-center gap-3">
                    <Stars rating={review.rating} size={17} />
                    <b>{review.rating} / 5</b>
                </div>

                <div>
                    <div className="mb-2 text-xs font-semibold tracking-wider text-stone-500">
                        CUSTOMER REVIEW
                    </div>

                    <p className="rounded-xl bg-orange-50/60 p-4 text-sm leading-6 text-stone-700">
                        {review.comment}
                    </p>
                </div>

                <div className="text-xs text-stone-500">
                    Submitted: {formatDate(review.createdAt)}
                </div>

                <button
                    onClick={() => onDelete(review._id)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 py-3 font-semibold text-red-700 hover:bg-red-100"
                >
                    <Trash2 size={16} />
                    Delete Review
                </button>
            </div>
        </Card>
    );
}

export default function ReviewsManagement() {
    const [reviews, setReviews] = useState([]);
    const [selectedReview, setSelectedReview] = useState(null);

    const [search, setSearch] = useState("");
    const [ratingFilter, setRatingFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const fetchReviews = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/reviews/admin/all");

            const result = response.data?.data;

            setReviews(Array.isArray(result) ? result : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load reviews. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const handleDelete = async (reviewId) => {
        const confirmed = window.confirm(
            "Are you sure you want to permanently delete this review?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(reviewId);

            await api.delete(`/reviews/admin/${reviewId}`);

            setReviews((previous) =>
                previous.filter((review) => review._id !== reviewId)
            );

            setSelectedReview((previous) =>
                previous?._id === reviewId ? null : previous
            );
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to delete this review."
            );
        } finally {
            setDeletingId(null);
        }
    };

    const filteredReviews = useMemo(() => {
        return reviews.filter((review) => {
            const customerName =
                review.user?.fullName?.toLowerCase() || "";

            const foodName =
                review.food?.name?.toLowerCase() || "";

            const comment =
                review.comment?.toLowerCase() || "";

            const searchValue = search.toLowerCase();

            const matchesSearch =
                customerName.includes(searchValue) ||
                foodName.includes(searchValue) ||
                comment.includes(searchValue);

            const matchesRating =
                ratingFilter === "all" ||
                String(review.rating) === ratingFilter;

            return matchesSearch && matchesRating;
        });
    }, [reviews, search, ratingFilter]);

    const totalReviews = reviews.length;

    const averageRating = totalReviews
        ? (
            reviews.reduce(
                (total, review) => total + Number(review.rating || 0),
                0
            ) / totalReviews
        ).toFixed(1)
        : "0.0";

    const positiveReviews = reviews.filter(
        (review) => Number(review.rating) >= 4
    ).length;

    const criticalReviews = reviews.filter(
        (review) => Number(review.rating) <= 2
    ).length;

    const positivePercentage = totalReviews
        ? Math.round((positiveReviews / totalReviews) * 100)
        : 0;

    const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
        rating,
        count: reviews.filter(
            (review) => Number(review.rating) === rating
        ).length
    }));

    const exportCSV = () => {
        if (!reviews.length) {
            alert("There are no reviews to export.");
            return;
        }

        const rows = [
            ["Customer", "Email", "Food", "Rating", "Comment", "Date"],
            ...reviews.map((review) => [
                review.user?.fullName || "",
                review.user?.email || "",
                review.food?.name || "",
                review.rating || "",
                review.comment || "",
                formatDate(review.createdAt)
            ])
        ];

        const csv = rows
            .map((row) =>
                row
                    .map((value) =>
                        `"${String(value).replace(/"/g, '""')}"`
                    )
                    .join(",")
            )
            .join("\n");

        const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "tap2eat-reviews.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex min-h-screen bg-[#FFFAF6] text-stone-900 lg:pb-0">
            {/* <Sidebar /> */}

            <div className="min-w-0 flex-1">
                {/* <Header /> */}

                <main className="w-full">
                    {/* Page title */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <span
                                className="hidden rounded bg-orange-100 px-2 py-1 text-[10px] font-semibold tracking-wider lg:inline-block"
                                style={{ color: BRAND }}
                            >
                                HOSPITALITY INSIGHTS
                            </span>

                            <h1 className="mt-1 text-3xl font-bold lg:mt-3 lg:text-4xl">
                                <span className="lg:hidden">
                                    Reviews & Voice
                                </span>

                                <div className="text-xs text-stone-500">
                                    Admin <span className="mx-1">/</span>
                                    Reviews <span className="mx-1"></span>
                                </div>

                                <span className="hidden lg:inline">
                                    Customer Reviews & Feedback
                                </span>
                            </h1>

                            <p className="mt-2 max-w-lg text-sm text-stone-600">
                                Monitor customer satisfaction and manage food
                                feedback across your canteen.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={fetchReviews}
                                disabled={loading}
                                className="flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-3 py-2.5 text-sm font-medium"
                            >
                                <RefreshCw
                                    size={15}
                                    className={loading ? "animate-spin" : ""}
                                />
                                Refresh
                            </button>

                            <button
                                onClick={exportCSV}
                                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                                style={{ background: ORANGE }}
                            >
                                <Download size={15} />
                                Export
                            </button>
                        </div>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            <span>{error}</span>

                            <button
                                onClick={fetchReviews}
                                className="font-semibold underline"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {/* Statistics */}
                    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
                        <Card className="p-4 lg:p-6">
                            <div className="text-xs text-stone-500 lg:text-[11px] lg:font-semibold lg:tracking-wider">
                                TOTAL REVIEWS
                            </div>

                            <div className="mt-2 text-2xl font-bold lg:text-4xl">
                                {totalReviews}
                            </div>

                            <p className="mt-2 text-xs text-stone-500">
                                Reviews received
                            </p>
                        </Card>

                        <Card className="p-4 lg:p-6">
                            <div className="text-xs text-stone-500 lg:text-[11px] lg:font-semibold lg:tracking-wider">
                                AVERAGE RATING
                            </div>

                            <div className="mt-2 text-2xl font-bold lg:text-4xl">
                                {averageRating}
                                <span className="text-sm text-stone-500">
                                    {" "}/ 5
                                </span>
                            </div>

                            <div className="mt-2">
                                <Stars
                                    rating={Math.round(Number(averageRating))}
                                />
                            </div>
                        </Card>

                        <Card className="p-4 lg:p-6">
                            <div className="text-xs text-stone-500 lg:text-[11px] lg:font-semibold lg:tracking-wider">
                                POSITIVE REVIEWS
                            </div>

                            <div className="mt-2 text-2xl font-bold lg:text-4xl">
                                {positiveReviews}
                            </div>

                            <p className="mt-2 text-xs text-green-700">
                                {positivePercentage}% rated 4 or 5 stars
                            </p>
                        </Card>

                        <Card className="p-4 lg:p-6">
                            <div className="text-xs text-stone-500 lg:text-[11px] lg:font-semibold lg:tracking-wider">
                                CRITICAL REVIEWS
                            </div>

                            <div className="mt-2 text-2xl font-bold text-red-600 lg:text-4xl">
                                {criticalReviews}
                            </div>

                            <p className="mt-2 text-xs text-red-600">
                                Rated 1 or 2 stars
                            </p>
                        </Card>
                    </section>

                    {/* Rating breakdown */}
                    <section className="grid gap-4 lg:grid-cols-2 lg:gap-6">
                        <Card className="p-4 lg:p-6">
                            <h2 className="text-base font-bold lg:text-xl">
                                Rating Breakdown
                            </h2>

                            <p className="mt-1 text-xs text-stone-500">
                                Ratings based on all submitted reviews
                            </p>

                            <div className="mt-5 space-y-3">
                                {ratingCounts.map(({ rating, count }) => {
                                    const percentage = totalReviews
                                        ? (count / totalReviews) * 100
                                        : 0;

                                    return (
                                        <div
                                            key={rating}
                                            className="flex items-center gap-3 text-xs"
                                        >
                                            <span className="flex w-8 items-center gap-1">
                                                {rating}
                                                <Star
                                                    size={12}
                                                    fill={ORANGE}
                                                    stroke={ORANGE}
                                                />
                                            </span>

                                            <div className="h-2 flex-1 rounded-full bg-stone-100">
                                                <div
                                                    className="h-full rounded-full"
                                                    style={{
                                                        width: `${percentage}%`,
                                                        background: ORANGE
                                                    }}
                                                />
                                            </div>

                                            <span className="w-8 text-right text-stone-500">
                                                {count}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>

                        <Card className="flex flex-col justify-center p-4 lg:p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100">
                                    <MessageSquare
                                        size={22}
                                        style={{ color: BRAND }}
                                    />
                                </div>

                                <div>
                                    <h2 className="font-bold">
                                        Customer Feedback
                                    </h2>
                                    <p className="text-xs text-stone-500">
                                        Live data from your database
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 rounded-xl border border-orange-100 bg-orange-50/60 p-4">
                                <div className="text-3xl font-bold">
                                    {totalReviews}
                                </div>
                                <p className="mt-1 text-sm text-stone-600">
                                    Total reviews currently available
                                </p>
                            </div>
                        </Card>
                    </section>

                    {/* Search and filters */}
                    <Card className="p-3 lg:p-4">
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="flex flex-1 items-center gap-2 rounded-xl border border-stone-200 px-3 py-2.5">
                                <Search
                                    size={17}
                                    className="text-stone-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search customer, food or comment..."
                                    className="w-full bg-transparent text-sm outline-none"
                                />
                            </div>

                            <div className="flex items-center gap-2 rounded-xl border border-stone-200 px-3 py-2.5">
                                <SlidersHorizontal
                                    size={16}
                                    className="text-stone-500"
                                />

                                <select
                                    value={ratingFilter}
                                    onChange={(e) =>
                                        setRatingFilter(e.target.value)
                                    }
                                    className="bg-transparent text-sm outline-none"
                                >
                                    <option value="all">All Ratings</option>
                                    <option value="5">5 Stars</option>
                                    <option value="4">4 Stars</option>
                                    <option value="3">3 Stars</option>
                                    <option value="2">2 Stars</option>
                                    <option value="1">1 Star</option>
                                </select>
                            </div>
                        </div>
                    </Card>

                    {/* Loading */}
                    {loading && (
                        <Card className="flex items-center justify-center gap-3 p-10 text-sm text-stone-500">
                            <RefreshCw
                                size={18}
                                className="animate-spin"
                            />
                            Loading reviews...
                        </Card>
                    )}

                    {/* Desktop table */}
                    {!loading && (
                        <Card className="hidden overflow-hidden lg:block">
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[850px] text-left text-sm">
                                    <thead className="border-b border-orange-100 bg-orange-50/40 text-[11px] tracking-wider text-stone-500">
                                        <tr>
                                            <th className="px-5 py-3">
                                                CUSTOMER
                                            </th>
                                            <th className="px-5 py-3">
                                                FOOD ITEM
                                            </th>
                                            <th className="px-5 py-3">
                                                RATING
                                            </th>
                                            <th className="px-5 py-3">
                                                CUSTOMER REVIEW
                                            </th>
                                            <th className="px-5 py-3">
                                                DATE
                                            </th>
                                            <th className="px-5 py-3">
                                                ACTION
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-orange-50">
                                        {filteredReviews.map((review) => {
                                            const customerName =
                                                review.user?.fullName ||
                                                "Unknown customer";

                                            return (
                                                <tr
                                                    key={review._id}
                                                    onClick={() =>
                                                        setSelectedReview(review)
                                                    }
                                                    className={`cursor-pointer align-top hover:bg-orange-50/40 ${selectedReview?._id ===
                                                        review._id
                                                        ? "bg-orange-50"
                                                        : ""
                                                        }`}
                                                >
                                                    <td className="px-5 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                                                                {getInitials(
                                                                    customerName
                                                                )}
                                                            </div>

                                                            <div>
                                                                <div className="font-semibold">
                                                                    {customerName}
                                                                </div>

                                                                <div className="text-xs text-stone-500">
                                                                    {review.user
                                                                        ?.email ||
                                                                        "No email"}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-5 py-4 font-medium">
                                                        {review.food?.name ||
                                                            "Food item"}
                                                    </td>

                                                    <td className="px-5 py-4">
                                                        <Stars
                                                            rating={review.rating}
                                                            size={13}
                                                        />

                                                        <div className="mt-1 text-xs text-stone-500">
                                                            {review.rating} / 5
                                                        </div>
                                                    </td>

                                                    <td className="max-w-[280px] px-5 py-4">
                                                        <p className="line-clamp-3 text-stone-700">
                                                            {review.comment}
                                                        </p>
                                                    </td>

                                                    <td className="px-5 py-4 text-xs text-stone-500">
                                                        {formatDate(
                                                            review.createdAt
                                                        )}
                                                    </td>

                                                    <td
                                                        className="px-5 py-4"
                                                        onClick={(e) =>
                                                            e.stopPropagation()
                                                        }
                                                    >
                                                        <button
                                                            disabled={
                                                                deletingId ===
                                                                review._id
                                                            }
                                                            onClick={() =>
                                                                handleDelete(
                                                                    review._id
                                                                )
                                                            }
                                                            className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                                                        >
                                                            <Trash2 size={14} />
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            <div className="border-t border-orange-100 bg-orange-50/40 px-5 py-3 text-xs text-stone-600">
                                Showing {filteredReviews.length} of{" "}
                                {totalReviews} reviews
                            </div>
                        </Card>
                    )}

                    {/* Mobile review cards */}
                    {!loading && (
                        <section className="space-y-3 lg:hidden">
                            {filteredReviews.map((review) => {
                                const customerName =
                                    review.user?.fullName ||
                                    "Unknown customer";

                                return (
                                    <Card
                                        key={review._id}
                                        className="p-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                                                {getInitials(customerName)}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="truncate font-semibold">
                                                    {customerName}
                                                </div>

                                                <div className="truncate text-xs text-stone-500">
                                                    {review.user?.email ||
                                                        "No email"}
                                                </div>
                                            </div>

                                            <span className="rounded-full bg-green-100 px-2 py-1 text-[11px] font-semibold text-green-700">
                                                {review.rating} / 5
                                            </span>
                                        </div>

                                        <div className="mt-3 rounded-xl bg-stone-50 p-3">
                                            <div className="font-semibold">
                                                {review.food?.name ||
                                                    "Food item"}
                                            </div>

                                            <div className="mt-2">
                                                <Stars
                                                    rating={review.rating}
                                                    size={14}
                                                />
                                            </div>

                                            <p className="mt-2 text-sm leading-6 text-stone-700">
                                                {review.comment}
                                            </p>
                                        </div>

                                        <div className="mt-3 flex items-center justify-between gap-2">
                                            <span className="text-[11px] text-stone-500">
                                                {formatDate(review.createdAt)}
                                            </span>

                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() =>
                                                        setSelectedReview(
                                                            review
                                                        )
                                                    }
                                                    className="flex items-center gap-1 rounded-lg bg-orange-50 px-3 py-2 text-sm font-medium"
                                                    style={{ color: BRAND }}
                                                >
                                                    <Eye size={14} />
                                                    View
                                                </button>

                                                <button
                                                    disabled={
                                                        deletingId ===
                                                        review._id
                                                    }
                                                    onClick={() =>
                                                        handleDelete(
                                                            review._id
                                                        )
                                                    }
                                                    className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 disabled:opacity-50"
                                                >
                                                    <Trash2 size={14} />
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </Card>
                                );
                            })}
                        </section>
                    )}

                    {/* Empty state */}
                    {!loading && filteredReviews.length === 0 && (
                        <Card className="p-10 text-center">
                            <AlertCircle
                                size={32}
                                className="mx-auto text-stone-400"
                            />

                            <h3 className="mt-3 font-semibold">
                                No reviews found
                            </h3>

                            <p className="mt-1 text-sm text-stone-500">
                                Try changing your search or rating filter.
                            </p>
                        </Card>
                    )}

                    {/* Review details */}
                    <ReviewDetails
                        review={selectedReview}
                        onClose={() => setSelectedReview(null)}
                        onDelete={handleDelete}
                    />
                </main>
            </div>

            {/* <MobileBottomNav /> */}
        </div>
    );
}