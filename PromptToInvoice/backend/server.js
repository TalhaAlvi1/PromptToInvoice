import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import path from "path";
import fs from "fs";
import authRouter from "./routes/authRouter.js";
import invoiceRouter from "./routes/invoiceRouter.js";
import businessProfileRouter from "./routes/businessProfileRouter.js";
import aiInvoiceRouter from "./routes/aiInvoiceRouter.js";

const app = express();
const port = 4000;

// MIDDLEAWARE
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// DB
connectDB();

// ROUTE
fs.mkdirSync(path.join(process.cwd(), "uploads"), { recursive: true });
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/api/auth", authRouter);
app.use("/api/invoices", invoiceRouter); // plural
app.use("/api/businessProfile", businessProfileRouter);
app.use("/api/ai", aiInvoiceRouter);

app.get("/", (req, res) => {
  res.send("API WORKING");
});

// Clear JSON errors (e.g. bad file upload) instead of an HTML error page
app.use((err, req, res, next) => {
  console.error("Request error:", err);
  res.status(err.status || 400).json({
    success: false,
    message: err.message || "Request failed",
  });
});

app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`);
});
