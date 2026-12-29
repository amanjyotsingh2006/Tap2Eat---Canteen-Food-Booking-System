import express from "express";

import { protectRoute } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

import {
    createPayment,
    getPayment,
    refundPayment,
    verifyPayment,
    collectPayment,
    getAllPaymentsForAdmin
} from "../controllers/payments.controller.js";

const router = express.Router();

// Admin: Fetch all payments
router.get("/admin/all", protectRoute, isAdmin, getAllPaymentsForAdmin);

// Customer payment routes
router.post("/create", protectRoute, createPayment);
router.post("/verify", protectRoute, verifyPayment);
router.get("/:orderId", protectRoute, getPayment);

// Admin payment actions
router.patch("/collect/:id", protectRoute, isAdmin, collectPayment);
router.patch("/refund/:id", protectRoute, isAdmin, refundPayment);

export default router;