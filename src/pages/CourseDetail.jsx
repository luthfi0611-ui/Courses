import { useParams, Link } from "react-router"
import courses from "../data/courses.json"

function CourseDetail() {
  const { id } = useParams()

  const course = courses.find((c) => c.id === id)

  if (!course) {
    return <h2>Kursus tidak ditemukan</h2>
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{course.title}</h2>

<p className="mb-2"><strong>Instruktur:</strong> {course.instructor}</p>
<p className="mb-2"><strong>Durasi:</strong> {course.duration}</p>
<p className="mb-2"><strong>Level:</strong> {course.level}</p>

<p className="mt-4 text-gray-600">{course.description}</p>

<h3 className="mt-6 font-semibold">Materi:</h3>

<ul className="list-disc pl-6 mt-2 space-y-1">
  {course.lessons.map((lesson, index) => (
    <li key={index}>{lesson}</li>
  ))}
</ul>

      <br />
      <Link className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition" to="/courses">Kembali ke Courses</Link>
    </div>
  )
}

export default CourseDetail