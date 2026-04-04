import express from "express";
import cors from "cors";
import transactionRoutes from "./routes/transactions.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/transactions", transactionRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("API is working");
});

// IMPORTANT: start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});