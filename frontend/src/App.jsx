import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Admin from "./pages/Admin";
import Issuer from "./pages/Issuer";
import Verify from "./pages/Verify";
import CertificateList from "./pages/CertificateList";
import Patient from "./pages/Patient";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/admin" element={<Admin />} />
        {/* <Route path="/issuer" element={<Issuer />} /> */}
        <Route path="/verify" element={<Verify />} />
        <Route path="/certificates" element={<CertificateList />} />
        <Route path="/patient" element={<Patient />} />
      </Routes>
    </BrowserRouter>
  );
}