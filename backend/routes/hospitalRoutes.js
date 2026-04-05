import express from "express";
import { db } from "../db.js";

const router = express.Router();

// 🟢 ADD HOSPITAL
router.post("/add", async (req, res) => {
  try {
    const { name, license_number, email } = req.body;

    await db.query(
      "INSERT INTO hospitals (name, license_number, email) VALUES (?, ?, ?)",
      [name, license_number, email]
    );

    res.json({ success: true, message: "Hospital added" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
});

// 🟢 GET ALL HOSPITALS
router.get("/all", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM hospitals");
    res.json(rows);

  } catch (err) {
    console.log(err);
    res.status(500).json([]);
  }
});

export default router;