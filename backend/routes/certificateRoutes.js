import express from "express";
import multer from "multer";
import crypto from "crypto";
import fs from "fs";
import { db } from "../db.js";
import { contract } from "../blockchain.js";


const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const { patientId, patientName, hospitalId, certificateType } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "File missing" });
    }

    const fileBuffer = fs.readFileSync(req.file.path);
    const hash = crypto.createHash("sha256").update(fileBuffer).digest("hex");

    await db.query(
      "INSERT INTO certificates (patient_id, patient_name, hospital_id, certificate_type, file_path, hash) VALUES (?, ?, ?, ?, ?, ?)",
      [patientId, patientName, hospitalId, certificateType, req.file.path, hash]
    );

    // 🔥 SAFE BLOCKCHAIN CALL
    try {
      await contract.storeCertificate(patientId, hash);
      console.log("Stored in Blockchain");
    } catch (bcErr) {
      console.log("Blockchain error:", bcErr.message);
    }

    res.json({ success: true, hash });

  } catch (err) {
    console.log("UPLOAD ERROR:", err);
    res.status(500).json({ success: false });
  }
});

// 🟢 Get all certificates of a patient (with hospital name)
router.get("/patient/:id", async (req, res) => {
  try {
    const patientId = req.params.id;

    const [rows] = await db.query(`
      SELECT 
        c.patient_name,
        c.certificate_type,
        c.file_path,
        c.hash,
        c.status,
        h.name AS hospital_name
      FROM certificates c
      LEFT JOIN hospitals h ON c.hospital_id = h.id
      WHERE c.patient_id = ?
      ORDER BY c.id DESC
    `, [patientId]);

    res.json(rows);

  } catch (err) {
    console.log(err);
    res.status(500).json([]);
  }
});

router.get("/all", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT certificates.*, hospitals.name AS hospital_name
      FROM certificates
      LEFT JOIN hospitals ON certificates.hospital_id = hospitals.id
      ORDER BY certificates.id DESC
    `);

    res.json(rows);

  } catch (err) {
    console.log("FETCH ERROR:", err);
    res.status(500).json([]);
  }
});

router.get("/test", (req, res) => {
  res.send("Certificate route working ✅");
});

export default router;