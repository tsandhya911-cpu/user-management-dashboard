import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.route.js"
import dotenv from "dotenv";

const FRONTEND_URL = "https://user-management-dashboard-zeta-six.vercel.app"
dotenv.config();
const app = express();
app.use(cors({
    origin: [FRONTEND_URL, "http://localhost:5173"]
}));
app.use(express.json());

// database connect
connectDB();

app.use("/api/users", userRoutes)

app.listen(process.env.PORT, () => {
    console.log("Server running");
});




