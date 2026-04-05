import { useState } from "react";
import axios from "axios";
import { ShieldCheck, UploadCloud } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Verify() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("No file chosen");
  const [result, setResult] = useState("");
 
  const navigate = useNavigate();

  const handleVerify = async () => {
    if (!file) return alert("Please choose a file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/verify/verify",
        formData
      );

      setResult(res.data.result);
      
    } catch {
      alert("Verification Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-teal-400">

      {/* NAVBAR */}
      <div className="bg-white shadow-md px-6 py-2 flex justify-between items-center">
        <h1 className="text-md md:text-lg font-semibold text-blue-600">
          Healthcare Certificate System
        </h1>
        <div className="flex gap-4 text-sm">
          <button onClick={()=>navigate("/")} className="text-gray-600 hover:text-blue-600">
            Home
          </button>
          <button onClick={()=>navigate("/admin")} className="text-gray-600 hover:text-blue-600">
            Admin
          </button>
        </div>
      </div>

      {/* MAIN CARD */}
      <div className="flex items-center justify-center p-6">

        <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl p-10 text-center">

          <div className="flex items-center justify-center gap-2 mb-4">
            <ShieldCheck className="text-blue-600" size={28}/>
            <h2 className="text-2xl font-bold text-blue-600">
              Verify Healthcare Certificate
            </h2>
          </div>

          <p className="text-gray-500 mb-6">
            Upload certificate to check authenticity using Blockchain
          </p>

          {/* FILE BOX */}
          <div className="border-2 border-dashed border-blue-400 rounded-xl p-8 mb-6 hover:bg-blue-50 transition">

            <UploadCloud className="mx-auto text-blue-500 mb-3" size={40}/>

            <label className="cursor-pointer bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Choose File
              <input
                type="file"
                className="hidden"
                onChange={(e)=>{
                  setFile(e.target.files[0]);
                  setFileName(e.target.files[0]?.name || "No file chosen");
                }}
              />
            </label>

            <p className="text-gray-700 text-sm mt-3">{fileName}</p>
          </div>

          {/* VERIFY BUTTON */}
          <button
            onClick={handleVerify}
            className="w-full bg-gradient-to-r from-blue-600 to-teal-400 text-white py-3 rounded-xl text-lg font-semibold hover:scale-105 transition"
          >
            Verify Certificate
          </button>

          {/* RESULT */}
          {result && (
            <div className={`mt-6 p-4 rounded-xl font-semibold text-lg
              ${result.includes("REAL")
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
              }`}>
              {result}
            </div>
          )}

          {/* {hash && (
            <div className="mt-4 text-xs text-gray-500 break-all">
              Hash: {hash}
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}