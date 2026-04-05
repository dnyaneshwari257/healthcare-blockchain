import { useEffect, useState } from "react";
import axios from "axios";
import { UploadCloud } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Admin() {
const [hospitals, setHospitals] = useState([]);
const [fileName, setFileName] = useState("No file chosen");
const navigate = useNavigate();

const [form, setForm] = useState({
patient_id: "",
patient_name: "",
hospital_id: "",
certificate_type: "",
file: null,
});

const [errors, setErrors] = useState({});

// 🟢 Fetch hospitals
useEffect(() => {
axios
.get("http://localhost:5000/api/hospitals/all")
.then((res) => setHospitals(res.data))
.catch((err) => console.log(err));
}, []);

// 🟢 VALIDATION (RENAMED FIX)
const validateForm = () => {
  let newErrors = {};

  if (!form.patient_id || form.patient_id.trim() === "") {
    newErrors.patient_id = "Patient ID required";
  }

  if (!form.patient_name || form.patient_name.trim() === "") {
    newErrors.patient_name = "Patient name required";
  }

  if (!form.hospital_id) {
    newErrors.hospital_id = "Select hospital";
  }

  if (!form.certificate_type || form.certificate_type.trim() === "") {
    newErrors.certificate_type = "Certificate type required";
  }

  if (!form.file) {
    newErrors.file = "Please choose a file";
  }

  setErrors(newErrors);

  return Object.entries(newErrors).length === 0;
};

// 🟢 SUBMIT
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  try {
    const data = new window.FormData();

    data.append("patientId", form.patient_id);
    data.append("patientName", form.patient_name);
    data.append("hospitalId", form.hospital_id);
    data.append("certificateType", form.certificate_type);
    data.append("file", form.file);

    console.log("Sending request...");

    const res = await axios.post(
      "http://localhost:5000/api/certificate/upload",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log("Response:", res.data);

    alert("✅ Certificate Uploaded!");

  } catch (err) {
    console.log(err);
    alert("❌ Upload Failed");
  }
};

return ( <div className="min-h-screen bg-gradient-to-br from-blue-500 to-teal-400">

  {/* NAVBAR */}
  <div className="bg-white shadow-md px-6 py-2 flex justify-between items-center">
    <h1 className="text-md md:text-lg font-semibold text-blue-600">
      Healthcare Certificate System
    </h1>
    <p className="text-sm text-gray-600">Admin Portal</p>
  </div>

  {/* MAIN CARD */}
  <div className="flex items-center justify-center p-6">

    <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-10">

      <div className="flex items-center gap-3 mb-6 justify-center">
        <UploadCloud className="text-blue-600" size={28} />
        <h2 className="text-2xl font-bold text-blue-600">
          Upload Medical Certificate
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Patient ID */}
        <div>
          <label className="font-medium text-gray-700">Patient ID</label>
          <input
            type="text"
            placeholder="Enter Patient ID"
            value={form.patient_id}
            className="border-2 border-gray-300 p-3 w-full rounded-xl text-black"
            onChange={(e) =>
              setForm({ ...form, patient_id: e.target.value })
            }
          />
          {errors.patient_id && (
            <p className="text-red-500 text-sm">{errors.patient_id}</p>
          )}
        </div>

        {/* Patient Name */}
        <div>
          <label className="font-medium text-gray-700">Patient Name</label>
          <input
            type="text"
            placeholder="Enter Patient Name"
            value={form.patient_name}
            className="border-2 border-gray-300 p-3 w-full rounded-xl text-black"
            onChange={(e) =>
              setForm({ ...form, patient_name: e.target.value })
            }
          />
          {errors.patient_name && (
            <p className="text-red-500 text-sm">{errors.patient_name}</p>
          )}
        </div>

        {/* Hospital Dropdown */}
        <div>
          <label className="font-medium text-gray-700">Select Hospital</label>
          <select
            value={form.hospital_id}
            className="border-2 border-gray-300 p-3 w-full rounded-xl bg-white text-black"
            onChange={(e) =>
              setForm({ ...form, hospital_id: e.target.value })
            }
          >
            <option value="">-- Select Hospital --</option>
            {hospitals.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>
          {errors.hospital_id && (
            <p className="text-red-500 text-sm">{errors.hospital_id}</p>
          )}
        </div>

        {/* Certificate Type */}
        <div>
          <label className="font-medium text-gray-700">
            Certificate Type
          </label>
          <input
            type="text"
            placeholder="Enter Certificate Type"
            value={form.certificate_type}
            className="border-2 border-gray-300 p-3 w-full rounded-xl text-black"
            onChange={(e) =>
              setForm({ ...form, certificate_type: e.target.value })
            }
          />
          {errors.certificate_type && (
            <p className="text-red-500 text-sm">
              {errors.certificate_type}
            </p>
          )}
        </div>

        {/* File Upload */}
        <div>
          <label className="font-medium text-gray-700">
            Upload Certificate File
          </label>

          <div className="flex items-center gap-3 mt-2">
            <label className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer">
              Choose File
              <input
                type="file"
                className="hidden"
                onChange={(e) => {
                  setForm({ ...form, file: e.target.files[0] });
                  setFileName(
                    e.target.files[0]?.name || "No file chosen"
                  );
                }}
              />
            </label>

            <span className="text-gray-700 text-sm">{fileName}</span>
          </div>

          {errors.file && (
            <p className="text-red-500 text-sm">{errors.file}</p>
          )}
        </div>

        {/* Buttons */}
        <button className="w-full bg-gradient-to-r from-blue-600 to-teal-400 text-white py-3 rounded-xl text-lg font-semibold">
          Upload Certificate
        </button>

        <button
          type="button"
          onClick={() => navigate("/certificates")}
          className="w-full bg-gray-700 text-white py-3 rounded-xl text-lg font-semibold mt-3"
        >
          View Uploaded Certificates
        </button>

      </form>
    </div>
  </div>
</div>


);
}
