import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";

export const protectRoute = asyncHandler(async (req, res, next) => {
    const authHeader = req.header("Authorization");

    const token =
        req.cookies?.accessToken ||
        (authHeader?.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : null);

    if (!token) {
        throw new ApiError(401, "Authentication required");
    }

    const decodedToken = jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET
    );

    const user = await User.findById(decodedToken.id)
        .select("-password -refreshToken");

    if (!user) {
        throw new ApiError(401, "User not found");
    }

    req.user = user;
    next();
});

export const adminOnly = asyncHandler(async (req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        throw new ApiError(403, "Admin access only");
    }

    next();
});