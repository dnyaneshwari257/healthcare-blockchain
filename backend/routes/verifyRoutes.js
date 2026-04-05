import express from "express";
import multer from "multer";
import crypto from "crypto";
import fs from "fs";
import { contract } from "../blockchain.js";
import { db } from "../db.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/verify", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send("File required");
    }

    const fileBuffer = fs.readFileSync(req.file.path);
    const hash = crypto.createHash("sha256").update(fileBuffer).digest("hex");

    const isReal = await contract.verifyHash(hash);

    // 🔥 UPDATE STATUS
    await db.query(
      "UPDATE certificates SET status = ? WHERE hash = ?",
      [isReal ? "VERIFIED" : "FAKE", hash]
    );

    res.json({
      hash,
      result: isReal ? "REAL CERTIFICATE ✅" : "FAKE CERTIFICATE ❌"
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Verification error");
  }
});

export default router;