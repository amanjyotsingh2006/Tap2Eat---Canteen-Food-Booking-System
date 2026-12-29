import mongoose from "mongoose";

let connectionPromise = null;

export const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!process.env.MONGO_DB_URI) {
        throw new Error("MONGO_DB_URI is not defined");
    }

    try {
        if (!connectionPromise) {
            connectionPromise = mongoose.connect(
                process.env.MONGO_DB_URI,
                {
                    serverSelectionTimeoutMS: 10000,
                    maxPoolSize: 10
                }
            );
        }

        const conn = await connectionPromise;

        console.log(`MongoDB Connected: ${conn.connection.host}`);

        return conn.connection;

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);

        throw error;

    } finally {
        connectionPromise = null;
    }
};