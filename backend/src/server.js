import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contact.routes.js";
import blogRoutes from "./routes/blog.routes.js"; // <-- 1. IMPORT THE NEW BLOG ROUTES

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// --- ROUTES ---

app.get("/api/health", (req, res) => {
  res.json({ status: "UP", message: "Backend server is healthy and running!" });
});

// Use the contact routes
// This tells the app that any request starting with '/api/contact' should be handled by our contactRoutes.
app.use("/api/contact", contactRoutes);

// Use the blog routes
// This tells the app that any request starting with '/api/blog' should be handled by our blogRoutes.
app.use("/api/blog", blogRoutes); // <-- 2. TELL THE APP TO USE THE BLOG ROUTES

// --- SERVER INITIALIZATION ---

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
