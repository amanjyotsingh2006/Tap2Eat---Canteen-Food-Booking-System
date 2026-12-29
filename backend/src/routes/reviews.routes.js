import express from "express";

import {
    addReview,
    deleteReview,
    getReview,
    updateReview,
    getAllReviewsForAdmin,
    deleteReviewByAdmin
} from "../controllers/reviews.controller.js";

import {
    protectRoute,
    adminOnly
} from "../middleware/auth.middleware.js";

const router = express.Router();

// Admin routes
router.get(
    "/admin/all",
    protectRoute,
    adminOnly,
    getAllReviewsForAdmin
);

router.delete(
    "/admin/:reviewId",
    protectRoute,
    adminOnly,
    deleteReviewByAdmin
);

// Existing user routes
router.post("/add/:foodId", protectRoute, addReview);
router.get("/getReview/:foodId", protectRoute, getReview);
router.patch("/update/:foodId", protectRoute, updateReview);
router.delete("/remove/:foodId", protectRoute, deleteReview);

export default router;