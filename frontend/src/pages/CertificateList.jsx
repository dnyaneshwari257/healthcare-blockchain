import { useEffect, useState } from "react";
import axios from "axios";

export default function CertificateList() {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/certificate/all")
      .then(res => setCerts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-teal-400 p-8">

      <div className="bg-white max-w-7xl mx-auto p-8 rounded-2xl shadow-xl">

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Uploaded Certificates
        </h1>

        {/* NO DATA */}
        {certs.length === 0 ? (
          <p className="text-gray-700 text-center text-lg">
            No certificates uploaded yet.
          </p>
        ) : (

          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300">

              {/* HEADER */}
              <thead className="bg-blue-600 text-white text-left">
                <tr>
                  <th className="p-3">Patient Name</th>
                  <th className="p-3">Hospital</th>
                  <th className="p-3">Certificate Type</th>
                  <th className="p-3">Hash</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody className="text-gray-800 bg-white">
                {certs.map(c => (
                  <tr key={c.id} className="border-b hover:bg-gray-100">

                    <td className="p-3">{c.patient_name}</td>
                    <td className="p-3">{c.hospital_name}</td>
                    <td className="p-3">{c.certificate_type}</td>

                    <td className="p-3 text-xs break-all">
                      {c.hash}
                    </td>

                    {/* ⭐ QR CODE COLUMN */}
                    {/* <td className="p-3">
                      {c.qr_code ? (
                        <img
                          src={`http://localhost:5000/${c.qr_code}`}
                          alt="QR Code"
                          className="w-24 border rounded shadow"
                        />
                      ) : (
                        <span className="text-gray-400 text-sm">
                          Not Generated
                        </span>
                      )}
                    </td> */}

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>
    </div>
  );
}