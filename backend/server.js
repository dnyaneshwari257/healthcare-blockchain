import express from "express";
import cors from "cors";
import hospitalRoutes from "./routes/hospitalRoutes.js";
import certificateRoutes from "./routes/certificateRoutes.js";
import verifyRoutes from "./routes/verifyRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/patient", patientRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/certificate", certificateRoutes);
app.use("/api/verify", verifyRoutes);

app.listen(5000, () =>
  console.log("Server running on http://localhost:5000")
);

app.get("/", (req, res) => {
  res.send("Healthcare Certificate Backend Running ✅");
});

