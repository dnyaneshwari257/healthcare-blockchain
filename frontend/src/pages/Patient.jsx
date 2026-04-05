import { useState } from "react";
import axios from "axios";

export default function Patient() {
  const [patientId, setPatientId] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [certificates, setCertificates] = useState([]);

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/patient/login",
        { patientId, password }
      );

      if (res.data.success) {
        setLoggedIn(true);

        const data = await axios.get(
          `http://localhost:5000/api/certificate/patient/${patientId}`
        );

        setCertificates(data.data);
      } else {
        alert("Invalid credentials");
      }
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-teal-400 p-6">

      {!loggedIn ? (
        <div className="bg-white p-6 rounded-xl max-w-md mx-auto">
          <h2 className="text-xl font-bold mb-4 text-black">Patient Login</h2>

          <input
            placeholder="Patient ID"
            className="border p-2 w-full mb-3 text-black"
            onChange={(e)=>setPatientId(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full mb-3 text-black"
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button onClick={login} className="bg-blue-600 text-white px-4 py-2 w-full">
            Login
          </button>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl">

          <h2 className="text-xl font-bold mb-4 text-black">
            Your Certificates
          </h2>

          <table className="w-full border text-black">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-2">Patient</th>
                <th className="p-2">Hospital</th>
                <th className="p-2">Type</th>
                <th className="p-2">Download</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>

            <tbody>
              {certificates.map((c, i) => (
                <tr key={i} className="text-center border-t">
                  <td>{c.patient_name}</td>
                  <td>{c.hospital_name}</td>
                  <td>{c.certificate_type}</td>

                  <td>
                    <a
                      href={`http://localhost:5000/${c.file_path}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline"
                    >
                      Download
                    </a>
                  </td>

                  <td>
                    {c.status === "VERIFIED" ? (
                      <span className="text-green-600">✔ VERIFIED</span>
                    ) : c.status === "FAKE" ? (
                      <span className="text-red-600">❌ FAKE</span>
                    ) : (
                      <span className="text-gray-500">NOT VERIFIED</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}