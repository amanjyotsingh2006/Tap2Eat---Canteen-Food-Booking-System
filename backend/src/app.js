import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { connectDB } from "./config/db.js";

// Routes
import authRoutes from "./routes/auth.routes.js";
import userRoute from "./routes/user.routes.js";
import categoryRoute from "./routes/category.routes.js";
import foodRoutes from "./routes/food.routes.js";
import favouriteRoutes from "./routes/favourites.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import orderRoutes from "./routes/order.routes.js";
import reviewRoutes from "./routes/reviews.routes.js";
import NotificationRoutes from "./routes/notification.routes.js";
import paymentRoutes from "./routes/payments.routes.js";
import adminDashboardRoute from "./routes/adminDashboard.routes.js";

// Utilities
import ApiError from "./utils/ApiError.js";

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    "http://localhost:5173",
    "https://tap2eat-ten.vercel.app",
    process.env.CLIENT_URL
].filter(Boolean);

// CORS configuration
app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

// Middlewares
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Root route
app.get("/", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Tap2Eat Backend API is running successfully!"
    });
});

// Database connection middleware
app.use("/api/v1", async (req, res, next) => {
    try {
        await connectDB();
        next();

    } catch (error) {
        console.error("Database Connection Error:", error.message);

        next(new ApiError(503, "Database connection unavailable"));
    }
});

// API Routes
app.use("/api/v1/users", authRoutes);
app.use("/api/v1/profile", userRoute);
app.use("/api/v1/categories", categoryRoute);
app.use("/api/v1/foods", foodRoutes);
app.use("/api/v1/favourites", favouriteRoutes);
app.use("/api/v1/cart", cartRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1/notification", NotificationRoutes);
app.use("/api/v1/payments", paymentRoutes);
app.use("/api/v1/adminDashboard", adminDashboardRoute);

// Unknown route handler
app.use((req, res, next) => {
    next(
        new ApiError(
            404,
            `Route not found: ${req.method} ${req.originalUrl}`
        )
    );
});

// Global error handler
app.use((err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID";
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = err.message;
    }

    // Duplicate record error
    if (err.code === 11000) {
        statusCode = 409;
        message = "A record with this value already exists";
    }

    // JWT errors
    if (
        err.name === "JsonWebTokenError" ||
        err.name === "TokenExpiredError"
    ) {
        statusCode = 401;
        message = "Invalid or expired authentication token";
    }

    // Log server errors
    if (statusCode >= 500) {
        console.error(err);
    }

    return res.status(statusCode).json({
        success: false,
        statusCode,
        message,
        errors: err.errors || []
    });
});

export default app;