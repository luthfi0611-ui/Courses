import { useNavigate } from "react-router"

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="text-center">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
        Belajar Skill Bersama Abang-Abangan 🗿
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Platform kursus online untuk meningkatkan skill programming kamu.
      </p>

      <button
        onClick={() => navigate("/courses")}
        className="bg-indigo-600 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-indigo-700 hover:scale-105 transition transform"
      >
        Gassss!
      </button>
    </div>
  )
}