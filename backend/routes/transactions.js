import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    { title: "Salary", amount: 5000, date: new Date() },
    { title: "Food", amount: -200, date: new Date() }
  ]);
});

export default router;