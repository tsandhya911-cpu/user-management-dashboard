import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.route.js"
import dotenv from "dotenv";



dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// database connect
connectDB();

app.use("/api/users", userRoutes)

app.listen(process.env.PORT, () => {
    console.log("Server running");
});




