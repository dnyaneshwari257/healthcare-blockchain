import { useNavigate } from "react-router-dom";

export default function RoleCard({ title, desc, path }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className="bg-white text-gray-800 p-6 rounded-2xl shadow-xl cursor-pointer hover:scale-105 transition-all duration-300"
    >
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600">{desc}</p>

      <button className="mt-4 bg-gradient-to-r from-blue-500 to-teal-400 text-white px-4 py-2 rounded-lg">
        Enter →
      </button>
    </div>
  );
}