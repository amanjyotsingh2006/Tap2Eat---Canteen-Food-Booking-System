import "dotenv/config";
import { connectDB } from "./config/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 8000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server listening at ${PORT}`);
        });

    } catch (error) {
        console.error("Error in starting server:", error.message);
        process.exit(1);
    }
};
 
startServer();