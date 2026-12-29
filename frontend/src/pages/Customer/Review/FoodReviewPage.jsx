
import { useState, useMemo, useEffect, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  Star, ArrowLeft, Share2, Home, Compass, Heart, Receipt, User,
  Search, Bell, ShoppingBag, ThumbsUp, ChevronDown, BadgeCheck,
  PenLine, Award, ShoppingCart, Phone, UtensilsCrossed, Trash2,
  Edit, LoaderCircle, AlertCircle, RefreshCw,
} from "lucide-react";

import api from "../../../services/api.js";

/* ---------- Helpers ---------- */

const LABELS = [
  "",
  "Needs work",
  "Could be better",
  "Good",
  "Really good",
  "Loved it!",
];

const FIRST_PAGE = 4;

const initials = (name = "User") =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Date unavailable";
  }

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback;

/* ---------- Stars ---------- */

function Stars({ value, size = 14, className = "" }) {
  return (
    <span
      className={`inline-flex gap-0.5 ${className}`}
      aria-label={`${value} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(value)
              ? "fill-orange-500 text-orange-500"
              : "text-orange-300"
          }
        />
      ))}
    </span>
  );
}

/* ---------- Main Component ---------- */

const RatingsReviews = () => {
  const { foodId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Food details can be passed through navigate state.
  // The backend review routes require foodId in the URL.
  const food = location.state?.food || {};

  const foodName = food.name || "Crispy Masala Dosa";
  const foodPrice = food.price ?? 90;
  const foodImage = food.image || "";

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [shown, setShown] = useState(FIRST_PAGE);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("Most Recent");

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  const [editingReview, setEditingReview] = useState(null);

  const [error, setError] = useState("");
  const [pageError, setPageError] = useState("");
  const [toast, setToast] = useState("");

  const [currentUserId, setCurrentUserId] = useState("");

  const formRef = useRef(null);
  const toastTimer = useRef(null);

  /* ---------- Current user ---------- */

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const user = JSON.parse(storedUser);
        setCurrentUserId(user._id || user.id || "");
      }
    } catch (error) {
      console.error("Unable to read user:", error);
    }
  }, []);

  /* ---------- Toast ---------- */

  const say = (message) => {
    setToast(message);

    clearTimeout(toastTimer.current);

    toastTimer.current = setTimeout(() => {
      setToast("");
    }, 2500);
  };

  useEffect(() => {
    return () => clearTimeout(toastTimer.current);
  }, []);

  /* ---------- Fetch reviews ---------- */

  const fetchReviews = async () => {
    if (!foodId) {
      setPageError("Food ID is missing. Please open reviews from a food item.");
      setLoading(false);
      return;
    }

    try {
      setPageError("");

      const response = await api.get(
        `/reviews/getReview/${foodId}`
      );

      const reviewData = response.data?.data;

      setReviews(Array.isArray(reviewData) ? reviewData : []);
    } catch (error) {
      console.error("Fetch reviews error:", error);

      setPageError(
        getErrorMessage(
          error,
          "Unable to load reviews. Please try again."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [foodId]);

  /* ---------- Normalize review data ---------- */

  const normalizedReviews = useMemo(() => {
    return reviews.map((review) => {
      const reviewUser =
        review.user && typeof review.user === "object"
          ? review.user
          : {};

      const reviewUserId =
        reviewUser._id || review.user || "";

      const isOwn =
        currentUserId &&
        String(reviewUserId) === String(currentUserId);

      return {
        id: review._id,
        userId: reviewUserId,
        name: reviewUser.fullName || "Tap2Eat User",
        profilePic: reviewUser.profilePic || "",
        rating: Number(review.rating || 0),
        body: review.comment || "",
        date: review.createdAt,
        when: formatDate(review.createdAt),
        own: Boolean(isOwn),
      };
    });
  }, [reviews, currentUserId]);

  /* ---------- Statistics ---------- */

  const stats = useMemo(() => {
    const total = normalizedReviews.length;

    const sum = normalizedReviews.reduce(
      (value, review) => value + review.rating,
      0
    );

    const avg = total ? sum / total : 0;

    const dist = {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0,
    };

    normalizedReviews.forEach((review) => {
      if (dist[review.rating] !== undefined) {
        dist[review.rating] += 1;
      }
    });

    return {
      total,
      avg,
      dist,
    };
  }, [normalizedReviews]);

  /* ---------- Filters and sorting ---------- */

  const filteredReviews = useMemo(() => {
    let result = [...normalizedReviews];

    if (filter === "5") {
      result = result.filter((review) => review.rating === 5);
    } else if (filter === "4") {
      result = result.filter((review) => review.rating === 4);
    } else if (filter === "critical") {
      result = result.filter((review) => review.rating <= 2);
    }

    if (sort === "Most Recent") {
      result.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
    }

    if (sort === "Highest Rated") {
      result.sort(
        (a, b) =>
          b.rating - a.rating ||
          new Date(b.date) - new Date(a.date)
      );
    }

    if (sort === "Lowest Rated") {
      result.sort(
        (a, b) =>
          a.rating - b.rating ||
          new Date(b.date) - new Date(a.date)
      );
    }

    return result;
  }, [normalizedReviews, filter, sort]);

  const visibleReviews = filteredReviews.slice(0, shown);

  const counts = useMemo(
    () => ({
      5: normalizedReviews.filter((r) => r.rating === 5).length,
      4: normalizedReviews.filter((r) => r.rating === 4).length,
      critical: normalizedReviews.filter((r) => r.rating <= 2).length,
    }),
    [normalizedReviews]
  );

  const filters = [
    ["all", `All Reviews (${stats.total})`],
    ["5", `5 Stars (${counts[5]})`],
    ["4", `4 Stars (${counts[4]})`],
    ["critical", `Critical (${counts.critical})`],
  ];

  /* ---------- Submit or update review ---------- */

  const submitReview = async () => {
    if (!foodId) {
      setError("Food ID is missing.");
      return;
    }

    if (!rating || rating < 1 || rating > 5) {
      setError("Please select a rating first.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write your review.");
      return;
    }

    if (comment.trim().length < 10) {
      setError("Write at least 10 characters about your experience.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const reviewData = {
        rating,
        comment: comment.trim(),
      };

      let response;

      if (editingReview) {
        response = await api.patch(
          `/reviews/update/${foodId}`,
          reviewData
        );
      } else {
        response = await api.post(
          `/reviews/add/${foodId}`,
          reviewData
        );
      }

      say(
        response.data?.message ||
          (editingReview
            ? "Review updated successfully."
            : "Review submitted successfully.")
      );

      setRating(0);
      setComment("");
      setEditingReview(null);
      setShown(FIRST_PAGE);
      setFilter("all");
      setSort("Most Recent");

      await fetchReviews();
    } catch (error) {
      console.error("Submit review error:", error);

      setError(
        getErrorMessage(
          error,
          "Unable to submit your review. Please try again."
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------- Edit review ---------- */

  const handleEdit = (review) => {
    setEditingReview(review);
    setRating(review.rating);
    setComment(review.body);
    setError("");

    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const cancelEdit = () => {
    setEditingReview(null);
    setRating(0);
    setComment("");
    setError("");
  };

  /* ---------- Delete review ---------- */

  const handleDelete = async (reviewId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(reviewId);

      const response = await api.delete(
        `/reviews/remove/${foodId}`
      );

      say(
        response.data?.message || "Review deleted successfully."
      );

      if (editingReview?.id === reviewId) {
        cancelEdit();
      }

      await fetchReviews();
    } catch (error) {
      console.error("Delete review error:", error);

      say(
        getErrorMessage(error, "Unable to delete your review.")
      );
    } finally {
      setDeletingId(null);
    }
  };

  /* ---------- Other actions ---------- */

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      say("Link copied.");
    } catch {
      say("Unable to copy link.");
    }
  };

  const goForm = () => {
    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const activeRating = hover || rating;

  /* ---------- Review Card ---------- */

  const ReviewCard = ({ review }) => (
    <li className="bg-white border border-orange-100 rounded-2xl p-4 lg:p-5">
      <div className="flex items-start gap-3">
        {review.profilePic ? (
          <img
            src={review.profilePic}
            alt={review.name}
            className="w-10 h-10 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span className="w-10 h-10 shrink-0 rounded-full bg-orange-100 text-orange-900 grid place-items-center text-sm font-semibold">
            {initials(review.name)}
          </span>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2">
            <b className="text-base">{review.name}</b>

            <span className="text-[11px] flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
              <BadgeCheck size={11} />
              Verified Review
            </span>
          </div>

          <p className="text-xs text-stone-500 mt-1">
            {review.when}
          </p>

          <div className="mt-1">
            <Stars value={review.rating} size={12} />
          </div>
        </div>

        {review.own && (
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleEdit(review)}
              title="Edit review"
              className="p-2 rounded-lg text-orange-700 hover:bg-orange-50"
            >
              <Edit size={15} />
            </button>

            <button
              onClick={() => handleDelete(review.id)}
              disabled={deletingId === review.id}
              title="Delete review"
              className="p-2 rounded-lg text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              {deletingId === review.id ? (
                <LoaderCircle size={15} className="animate-spin" />
              ) : (
                <Trash2 size={15} />
              )}
            </button>
          </div>
        )}
      </div>

      <p className="text-[15px] lg:text-sm text-stone-700 mt-4 leading-relaxed whitespace-pre-wrap">
        {review.body}
      </p>
    </li>
  );

  /* ---------- Page ---------- */

  return (
    <div className="min-h-screen bg-orange-50/60 text-stone-800 pb-24 lg:pb-0">

      {/* Desktop header */}

      <header className="hidden lg:flex items-center gap-8 bg-orange-50 border-b border-orange-100 px-9 py-3">
        <span className="font-bold text-xl text-orange-800 flex items-center gap-2">
          <span className="w-9 h-9 rounded-lg bg-orange-800 text-white grid place-items-center">
            <UtensilsCrossed size={18} />
          </span>
          Tap2Eat
        </span>

        <nav className="flex gap-6 text-sm">
          <button onClick={() => navigate("/menu")}>Menu</button>
          <button onClick={() => navigate("/orders")}>Orders</button>
          <button onClick={() => navigate("/canteens")}>Canteens</button>
          <button onClick={() => navigate("/favourites")}>Favourites</button>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/menu")}
            className="flex items-center gap-2 w-60 border border-orange-100 rounded-full bg-white px-3 py-1.5 text-sm text-stone-400"
          >
            <Search size={14} />
            Search items, counters…
          </button>

          <button onClick={() => navigate("/notifications")}>
            <Bell size={18} />
          </button>

          <button
            onClick={() => navigate("/cart")}
            className="flex items-center gap-2 rounded-full border border-orange-200 px-3 py-1.5 text-sm bg-white"
          >
            <ShoppingBag size={14} />
            Cart
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="w-8 h-8 rounded-full bg-orange-200 text-orange-900 grid place-items-center text-xs font-bold"
          >
            <User size={16} />
          </button>
        </div>
      </header>

      {/* Mobile header */}

      <header className="lg:hidden sticky top-0 z-20 bg-white border-b border-orange-100 flex items-center gap-3 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <ArrowLeft size={22} />
        </button>

        <div className="flex-1">
          <h1 className="font-bold text-lg leading-tight">
            Ratings & Reviews
          </h1>
          <p className="text-xs text-stone-500">
            Tap2Eat
          </p>
        </div>

        <button onClick={share} aria-label="Share">
          <Share2 size={20} />
        </button>
      </header>

      <main className="mx-auto px-4 lg:px-6 pt-4 lg:pt-5">

        {/* Breadcrumb */}

        <div className="hidden lg:flex justify-between text-xs text-stone-500 mb-4">
          <p>
            Home › Menu › {foodName} ›{" "}
            <span className="text-orange-800 font-medium">
              Reviews & Ratings
            </span>
          </p>

          <button
            onClick={() => navigate(-1)}
            className="text-orange-800 flex items-center gap-1"
          >
            <ArrowLeft size={12} />
            Back to Food Item
          </button>
        </div>

        {/* Food card */}

        <section className="bg-white border border-orange-100 rounded-2xl p-4 lg:p-5 flex items-center gap-4 mb-5">
          {foodImage ? (
            <img
              src={foodImage}
              alt={foodName}
              className="w-14 h-14 lg:w-24 lg:h-24 rounded-lg object-cover shrink-0"
            />
          ) : (
            <span className="w-14 h-14 lg:w-24 lg:h-24 rounded-lg bg-orange-100 grid place-items-center text-3xl lg:text-5xl shrink-0">
              🥞
            </span>
          )}

          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-lg lg:text-2xl">
              {foodName}
            </h2>

            <p className="text-sm text-stone-600 lg:hidden">
              ₹{foodPrice}
            </p>

            <p className="text-sm flex items-center gap-1 mt-1">
              <Star size={13} className="fill-orange-500 text-orange-500" />
              <b>{stats.avg.toFixed(1)}</b>
              <span className="text-stone-500">
                ({stats.total} reviews)
              </span>
            </p>

            <p className="hidden lg:block text-sm mt-2">
              <b className="text-orange-800 text-base">
                ₹{foodPrice}
              </b>
            </p>
          </div>

          <button
            onClick={goForm}
            className="flex items-center gap-1.5 bg-orange-100 text-orange-900 rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            <PenLine size={15} />
            Rate
          </button>
        </section>

        <div className="lg:grid lg:grid-cols-[1fr_1.9fr] lg:gap-6 lg:items-start">

          {/* LEFT SIDE */}

          <div className="space-y-5">

            {/* Rating summary */}

            <section className="bg-white border border-orange-100 rounded-2xl p-5">
              <div className="hidden lg:flex justify-between items-start border-b border-orange-100 pb-3 mb-4">
                <div>
                  <h3 className="font-semibold">Overall Rating</h3>
                  <p className="text-xs text-stone-500">
                    Based on customer reviews
                  </p>
                </div>

                <span className="text-xs bg-orange-100 text-orange-900 rounded-full px-3 py-1 flex items-center gap-1">
                  <Award size={12} />
                  Customer Rating
                </span>
              </div>

              <div className="grid grid-cols-[auto_1fr] gap-5 items-center">
                <div className="lg:bg-orange-50 lg:border lg:border-orange-100 lg:rounded-xl lg:p-4 lg:text-center">
                  <p className="text-5xl font-bold text-orange-800 leading-none">
                    {stats.avg.toFixed(1)}
                    <span className="lg:hidden text-base text-stone-500 font-normal">
                      {" "} / 5
                    </span>
                  </p>

                  <Stars
                    value={stats.avg}
                    size={16}
                    className="mt-2"
                  />

                  <p className="text-[11px] text-stone-500 mt-2 hidden lg:block">
                    out of 5
                  </p>
                </div>

                <ul className="space-y-1.5">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const percentage = stats.total
                      ? (stats.dist[star] / stats.total) * 100
                      : 0;

                    return (
                      <li
                        key={star}
                        className="flex items-center gap-2 text-xs"
                      >
                        <span className="w-6">{star}★</span>

                        <span className="flex-1 h-2 bg-orange-100 rounded-full overflow-hidden">
                          <span
                            className="block h-full bg-orange-500 transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </span>

                        <span className="w-9 text-right text-stone-600">
                          {Math.round(percentage)}%
                        </span>

                        <span className="hidden lg:block w-9 text-right text-stone-400">
                          ({stats.dist[star]})
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="text-xs text-stone-600 mt-3">
                {stats.total} customer reviews
              </p>
            </section>

            {/* Write review */}

            <section
              ref={formRef}
              className="bg-white border border-orange-100 border-t-4 border-t-orange-700 rounded-2xl p-5"
            >
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold flex items-center gap-2">
                  <PenLine size={16} className="text-orange-800" />
                  {editingReview ? "Edit Your Review" : "Write a Review"}
                </h3>

                {editingReview && (
                  <button
                    onClick={cancelEdit}
                    className="text-xs text-red-600 font-semibold"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <p className="text-sm text-stone-600 mb-4">
                Share your experience with other Tap2Eat customers.
              </p>

              <div className="rounded-xl bg-orange-50 border border-orange-100 text-center p-4 mb-4">
                <p className="text-xs text-stone-500 mb-2">
                  Tap to rate your experience
                </p>

                <div
                  className="flex justify-center gap-2"
                  onMouseLeave={() => setHover(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={`${star} stars`}
                      onMouseEnter={() => setHover(star)}
                      onClick={() => {
                        setRating(star);
                        setError("");
                      }}
                    >
                      <Star
                        size={32}
                        className={`transition-colors ${
                          star <= activeRating
                            ? "fill-orange-500 text-orange-500"
                            : "text-orange-400"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <p className="text-sm font-semibold text-orange-800 mt-2 min-h-5">
                  {activeRating
                    ? `${LABELS[activeRating]} (${activeRating}.0)`
                    : ""}
                </p>
              </div>

              <label
                className="text-sm font-medium block mb-2"
                htmlFor="review-comment"
              >
                Your Detailed Experience
              </label>

              <div className="relative">
                <textarea
                  id="review-comment"
                  value={comment}
                  maxLength={250}
                  onChange={(e) => {
                    setComment(e.target.value);
                    setError("");
                  }}
                  placeholder="Write your review about the food taste, quality, portion size..."
                  className="w-full h-28 resize-none rounded-lg border border-orange-200 p-3 text-sm outline-none focus:border-orange-500"
                />

                <span className="absolute bottom-2 right-3 text-[11px] text-stone-500">
                  {comment.length} / 250
                </span>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs text-red-700 mt-3 flex items-center gap-1"
                >
                  <AlertCircle size={14} />
                  {error}
                </p>
              )}

              <button
                onClick={submitReview}
                disabled={submitting}
                className="w-full mt-3 bg-orange-800 hover:bg-orange-900 disabled:opacity-60 text-white font-semibold rounded-lg py-3 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <LoaderCircle size={15} className="animate-spin" />
                    {editingReview ? "Updating..." : "Submitting..."}
                  </>
                ) : (
                  <>
                    {editingReview ? "Update Review" : "Submit Review"}
                    <PenLine size={14} />
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-stone-500 mt-3">
                You can review a food item only after completing an order.
              </p>
            </section>
          </div>

          {/* RIGHT SIDE: Reviews */}

          <section className="mt-6 lg:mt-0">
            <div className="lg:bg-white lg:border lg:border-orange-100 lg:rounded-2xl lg:p-5 lg:mb-4">
              <div className="flex items-end justify-between mb-3">
                <div>
                  <h3 className="text-xl lg:text-lg font-bold lg:font-semibold">
                    Customer Reviews
                  </h3>

                  <p className="hidden lg:block text-xs text-stone-500">
                    Feedback from Tap2Eat customers
                  </p>
                </div>

                <span className="lg:hidden text-xs text-stone-500">
                  {stats.total} reviews
                </span>

                <label className="hidden lg:flex items-center gap-2 text-xs text-stone-600">
                  Sort by:

                  <select
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setShown(FIRST_PAGE);
                    }}
                    className="border border-orange-200 rounded-md px-2 py-1.5 bg-white"
                  >
                    <option>Most Recent</option>
                    <option>Highest Rated</option>
                    <option>Lowest Rated</option>
                  </select>
                </label>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {filters.map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => {
                      setFilter(id);
                      setShown(FIRST_PAGE);
                    }}
                    className={`shrink-0 text-xs rounded-full px-4 py-1.5 border ${
                      filter === id
                        ? "bg-orange-800 text-white border-orange-800"
                        : "bg-white border-orange-200 hover:bg-orange-50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <label className="lg:hidden flex items-center gap-2 text-xs text-stone-600 mt-3">
                Sort by:

                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setShown(FIRST_PAGE);
                  }}
                  className="border border-orange-200 rounded-md px-2 py-1 bg-white"
                >
                  <option>Most Recent</option>
                  <option>Highest Rated</option>
                  <option>Lowest Rated</option>
                </select>
              </label>
            </div>

            {/* Loading */}

            {loading && (
              <div className="bg-white border border-orange-100 rounded-2xl p-10 flex flex-col items-center gap-3 text-stone-500">
                <LoaderCircle
                  size={28}
                  className="animate-spin text-orange-700"
                />
                <p className="text-sm">Loading reviews...</p>
              </div>
            )}

            {/* Error */}

            {!loading && pageError && (
              <div className="bg-white border border-red-200 rounded-2xl p-8 text-center">
                <AlertCircle
                  size={28}
                  className="mx-auto text-red-500"
                />

                <p className="text-sm text-red-700 mt-3">
                  {pageError}
                </p>

                <button
                  onClick={() => {
                    setLoading(true);
                    fetchReviews();
                  }}
                  className="mt-4 inline-flex items-center gap-2 bg-orange-800 text-white rounded-lg px-4 py-2 text-sm"
                >
                  <RefreshCw size={14} />
                  Try Again
                </button>
              </div>
            )}

            {/* Review list */}

            {!loading && !pageError && (
              <>
                {visibleReviews.length === 0 ? (
                  <div className="bg-white border border-orange-100 rounded-2xl p-10 text-center text-stone-500">
                    No reviews found. Be the first to share your experience!
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {visibleReviews.map((review) => (
                      <ReviewCard
                        key={review.id}
                        review={review}
                      />
                    ))}
                  </ul>
                )}

                <div className="flex items-center justify-between mt-5 text-xs text-stone-500">
                  <span>
                    Showing {visibleReviews.length} of {filteredReviews.length} reviews
                  </span>

                  {shown < filteredReviews.length && (
                    <button
                      onClick={() => setShown((value) => value + 3)}
                      className="flex items-center gap-2 border border-orange-200 bg-white rounded-lg px-5 py-2.5 text-sm font-medium text-orange-900 hover:bg-orange-50"
                    >
                      Load More Reviews
                      <ChevronDown size={14} />
                    </button>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      {/* Desktop footer */}

      <footer className="hidden lg:block bg-white border-t border-orange-100 mt-12">
        <div className="mx-auto px-6 py-10 grid grid-cols-4 gap-8 text-sm text-stone-600">
          <div>
            <p className="font-bold text-lg text-orange-800 mb-2">
              Tap2Eat
            </p>
            Official high-speed campus dining and smart canteen ordering.
          </div>

          <div>
            <p className="font-semibold text-stone-800 mb-2">
              Campus Dining
            </p>
            <button
              onClick={() => navigate("/menu")}
              className="block underline py-0.5"
            >
              Explore Menu
            </button>
          </div>

          <div>
            <p className="font-semibold text-stone-800 mb-2">
              My Account
            </p>
            <button
              onClick={() => navigate("/profile")}
              className="block underline py-0.5"
            >
              My Profile
            </button>
          </div>

          <div className="border border-orange-200 rounded-xl p-4 text-xs">
            <p className="font-semibold text-orange-800 mb-1">
              Need Help?
            </p>
            Contact Tap2Eat support for order and account assistance.
          </div>
        </div>

        <div className="mx-auto px-6 py-4 border-t border-orange-100 flex justify-between text-xs text-stone-500">
          <span>© 2026 Tap2Eat. All rights reserved.</span>
          <span>Campus Dining</span>
        </div>
      </footer>

      {/* Mobile bottom nav */}

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-orange-100 flex justify-around items-end py-2 text-[11px]">
        {[
          [Home, "Home", "/"],
          [Compass, "Explore", "/menu"],
          [Heart, "Favourites", "/favourites"],
          [Receipt, "Orders", "/orders"],
          [User, "Profile", "/profile"],
        ].map(([Icon, label, path]) => (
          <button
            key={label}
            onClick={() => navigate(path)}
            className="flex flex-col items-center gap-0.5 text-stone-700"
          >
            <Icon size={20} />
            {label}
          </button>
        ))}
      </nav>

      {/* Toast */}

      {toast && (
        <div
          role="status"
          className="fixed z-50 left-1/2 -translate-x-1/2 bottom-24 lg:bottom-8 bg-stone-900 text-white text-sm px-4 py-2.5 rounded-full shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default RatingsReviews;
