import express from "express";
import { db } from "../db.js";

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  const { patientId, password } = req.body;

  await db.query(
    "INSERT INTO patients (patient_id, password) VALUES (?, ?)",
    [patientId, password]
  );

  res.json({ success: true });
});

// Login
router.post("/login", async (req, res) => {
  const { patientId, password } = req.body;

  const [rows] = await db.query(
    "SELECT * FROM patients WHERE patient_id = ? AND password = ?",
    [patientId, password]
  );

  if (rows.length > 0) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

export default router;