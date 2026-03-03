import { useState } from "react"
import { Link } from "react-router"
import courses from "../data/courses.json"

export default function Courses() {
  const [search, setSearch] = useState("")
  const [level, setLevel] = useState("Semua")

  const filteredCourses = courses.filter((course) => {
    const matchSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.instructor.toLowerCase().includes(search.toLowerCase())

    const matchLevel =
      level === "Semua" || course.level === level

    return matchSearch && matchLevel
  })

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Daftar Belajar 😎
      </h2>

      {/* 🔎 SEARCH + FILTER */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">

        {/* SEARCH INPUT */}
        <div className="relative w-full md:w-1/2">
          <span className="absolute left-3 top-2.5 text-gray-400">
            🔍
          </span>
          <input
            type="text"
            placeholder="Cari berdasarkan judul atau instructor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* FILTER LEVEL */}
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="Semua">Semua Level</option>
          <option value="Pemula">Pemula</option>
          <option value="Menengah">Menengah</option>
          <option value="Lanjutan">Lanjutan</option>
        </select>
      </div>

      {/* COURSE GRID */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div 
            key={course.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition"
          >
            <h3 className="text-xl font-bold text-indigo-600 mb-2">
              {course.title}
            </h3>

            <p className="text-gray-600 mb-2">
              {course.description}
            </p>

            <p className="text-sm text-gray-500 mb-1">
              👨‍🏫 {course.instructor}
            </p>

            <p className="text-sm text-gray-500 mb-4">
              📘 Level: {course.level}
            </p>

            <Link
              to={`/courses/${course.id}`}
              className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Lihat Detail
            </Link>
          </div>
        ))}
      </div>

      {/* NO RESULT */}
      {filteredCourses.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          Course tidak ditemukan 😢
        </p>
      )}
    </div>
  )
}