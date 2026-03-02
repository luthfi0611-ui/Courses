import { Link } from "react-router"
import courses from "../data/courses.json"

export default function Courses() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        Daftar Belajar😎
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div 
            key={course.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition"
          >
            <h3 className="text-xl font-bold text-indigo-600 mb-2">
              {course.title}
            </h3>
            <p className="text-gray-600 mb-3">{course.description}</p>
            <p className="text-sm text-gray-500 mb-4">
              Level: {course.level}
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
    </div>
  )
}